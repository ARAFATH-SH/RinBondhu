# Architecture — RinBondhu

## Components
```
[ Browser (Next.js on Vercel) ]
        │  HTTPS (JSON / multipart audio)
        ▼
[ FastAPI on Render (free, 512 MB) ] ── keep-alive ping every 10 min (UptimeRobot / cron-job.org)
   ├─ /api/chat ─────► RAG: embed (e5 ONNX) → Qdrant Cloud → prompt → Groq ⟶(fallback) Gemini
   ├─ /api/voice-query ► Gemini audio → Bangla text → same RAG path → optional Google TTS
   ├─ /api/match-loans ► rule-based matching + EMI (pure Python)
   ├─ /api/checklist/{loan_id} ► structured policy data
   └─ /api/leads ─────► Supabase (PostgreSQL + RLS)
```

## Data stores
| Store | Holds |
|---|---|
| Qdrant `loan_policies` | policy chunks + payload (institution, product, loan_type, source_url, last_updated) |
| Supabase `loan_schemes` | structured loan facts: min/max amount, rate, tenure, eligibility, required documents |
| Supabase `leads` | consenting user leads for the B2B dashboard |
| Supabase `chat_logs` | anonymised question/answer/sources for evaluation |

## Key decisions
- Qdrant for vectors (easy setup, free cloud tier); Supabase for relational data.
- Groq first (`openai/gpt-oss-120b`, fastest response); Gemini (`gemini-3.6-flash`, strong Bangla) as fallback on error, rate limit or timeout. Gemini also handles Bangla speech-to-text.
- multilingual-e5-base int8 ONNX so the embedder fits Render's free 512 MB.
- Ingestion runs locally; Render only embeds queries.
- EMI and eligibility are deterministic code; the LLM only explains.

## Environments
`.env.example` (backend):
```
GEMINI_API_KEY=
GROQ_API_KEY=
GROQ_MODEL=openai/gpt-oss-120b
GEMINI_MODEL=gemini-3.6-flash
QDRANT_URL=
QDRANT_API_KEY=
QDRANT_COLLECTION=loan_policies
SUPABASE_URL=
SUPABASE_SERVICE_KEY=
GOOGLE_TTS_KEY=
ALLOWED_ORIGINS=http://localhost:3000
```
`.env.local` (frontend): `NEXT_PUBLIC_API_URL=http://localhost:8000`