# AGENTS.md — RinBondhu (ঋণবন্ধু)

Instructions for AI coding agents (Claude Code, Copilot, Cursor, Codex, etc.) working in this repo.
Read this file first, then the doc for the area you are touching.

## Project
RinBondhu is a Bangla voice + text AI loan advisor for small business owners in Bangladesh.
It answers questions from verified loan policies (Bangladesh Bank, BRAC, ASA, SME Foundation)
using RAG, matches suitable loans, calculates EMI, generates a document checklist, and sends
consenting users as leads to an NGO/bank dashboard.

Hackathon: AETHERMIND 2026 (BUCC) · SDG 8 (Targets 8.3, 8.10) · 3 developers.

## Repo layout
```
/
├─ AGENTS.md            ← this file
├─ CLAUDE.md            ← Claude Code entry (imports this file)
├─ README.md            ← public README (must keep AI tool disclosure)
├─ LICENSE
├─ docs/
│  ├─ ARCHITECTURE.md   ← system design + data flow
│  ├─ RAG.md            ← RAG pipeline spec (ingestion + query)
│  └─ API.md            ← FastAPI endpoint contracts
├─ frontend/            ← Next.js (App Router) + TS + Tailwind + shadcn/ui (Radix)
│  └─ AGENTS.md         ← frontend-specific rules
└─ backend/             ← FastAPI + RAG (created on/after Dec 11, 12:00 PM)
   └─ AGENTS.md         ← backend/RAG-specific rules
```

## Hard hackathon rules (never break)
1. **No backend or AI/RAG code may be committed before Dec 11, 2026, 12:00 PM.**
   Before that: only static frontend, mockups and docs.
2. Every member commits from **their own GitHub account**; active commits on ≥ 8 of the 10 build days (Dec 11–20).
3. `README.md` must list every AI tool / external API used. Update it when you add one.
4. Code freeze: **Dec 21, 2:00 PM.**
5. Never commit secrets. Use `.env` / `.env.local` (git-ignored) and keep `.env.example` updated.

## Tech stack (fixed — do not swap without team agreement)
| Area | Choice |
|---|---|
| Frontend | Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui (Radix), Vercel |
| Backend | FastAPI (Python 3.11+), Pydantic v2, Render free tier |
| Relational DB | Supabase (PostgreSQL + Row Level Security) |
| Vector DB | Qdrant Cloud (free tier) |
| LLM | Fallback chain: **Groq (`openai/gpt-oss-120b`) → Gemini (`gemini-3.6-flash`)** — model IDs via `GROQ_MODEL` / `GEMINI_MODEL` env vars |
| Speech-to-text | Gemini (audio input) |
| Text-to-speech | Google TTS (Bangla) |
| Embeddings | `intfloat/multilingual-e5-base`, int8 ONNX via onnxruntime (768-dim) |

## Git workflow
- Never push to `main`. Work on your own feature branch; merge through a PR with one review.
- Branch names: `feat/<area>-<short>`, `fix/<area>-<short>`, `docs/<short>`.
- Commit messages: Conventional Commits — `feat(rag): add qdrant retriever`.
- Small, focused commits; one logical change each.

## Agent behaviour
- Make the smallest change that solves the task. Do not refactor unrelated code.
- Do not add new dependencies, services or paid APIs without saying so explicitly.
- All user-facing text is **Bangla** (Unicode). Code, comments, identifiers and commits are **English**.
- Money is in BDT (৳). Interest rates are annual percentages unless a policy says otherwise.
- EMI, eligibility and loan matching are **deterministic code**, never LLM output.
- Never invent loan policy facts. If data is missing, say so.
- Run lint/type checks (and tests where they exist) before declaring a task done.

## Commands
```bash
# frontend
cd frontend && npm install && npm run dev      # http://localhost:3000
npm run lint && npx tsc --noEmit

# backend (from Dec 11)
cd backend && python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000      # http://localhost:8000/docs
pytest
```