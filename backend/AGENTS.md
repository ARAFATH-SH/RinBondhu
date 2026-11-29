# Backend & RAG rules — RinBondhu

> ⚠️ No code in this folder may be committed before **Dec 11, 2026, 12:00 PM**.

## Stack
FastAPI · Python 3.11+ · Pydantic v2 · Qdrant Cloud · Supabase · Groq → Gemini · multilingual-e5-base (int8 ONNX) · Render free tier (512 MB RAM).

## Structure
```
backend/
  app/
    main.py            # FastAPI app, CORS, routers
    config.py          # pydantic-settings; reads .env
    routers/           # chat.py, voice.py, loans.py, checklist.py, leads.py
    schemas/           # Pydantic request/response models (match docs/API.md)
    services/          # emi.py, matching.py, tts.py, supabase.py
  rag/
    data/              # clean UTF-8 .md policies with YAML front matter
    ingest.py          # load → chunk → embed → upsert (runs locally, not on Render)
    embedder.py        # e5-base ONNX + "query: " / "passage: " prefixes
    retriever.py       # Qdrant search + metadata filters
    llm.py             # Groq → Gemini fallback chain
    prompts.py         # Bangla system prompt
    eval/questions.json
  tests/
  requirements.txt
  .env.example
```

## Rules
- Async endpoints; request/response bodies are Pydantic models from `app/schemas`.
- Settings only through `config.py`; never read `os.environ` elsewhere; never hard-code keys.
- CORS: allow `http://localhost:3000` and the Vercel domain only.
- Memory budget is 512 MB: load the ONNX embedder once at startup; no torch / sentence-transformers in `requirements.txt`.
- EMI formula (reducing balance): `EMI = P·r·(1+r)^n / ((1+r)^n − 1)`, `r` = annual rate / 12 / 100; if `r == 0`, `EMI = P / n`. Round to 2 decimals.
- Loan matching = rule-based filtering on structured policy fields; the LLM only explains results.
- Lead endpoints require `consent: true`; never log NID numbers or phone numbers.
- Every LLM call goes through `rag/llm.py` (fallback chain, timeout, retries). Do not call Groq/Gemini directly elsewhere. Create each SDK client once at module level and reuse it.
- Add a `pytest` test for every service function (EMI, matching, retriever filters).

## RAG
Full spec: `docs/RAG.md`. Key invariants:
- Prefix `passage: ` on documents and `query: ` on questions; normalize vectors; Qdrant collection `loan_policies`, 768-dim, Cosine.
- Answers come only from retrieved context, in simple Bangla, with source citations; refuse when context is missing.