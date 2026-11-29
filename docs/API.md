# API Contract — RinBondhu (FastAPI)

Base URL: `NEXT_PUBLIC_API_URL` (local `http://localhost:8000`). All JSON is UTF-8. Errors: `{ "detail": string }`.
Frontend types in `frontend/src/lib/types.ts` must mirror this file.

## POST /api/chat
Request
```json
{ "message": "ব্র্যাকের লোনের জন্য কী কাগজ লাগে?", "session_id": "uuid", "tts": false }
```
Response
```json
{
  "answer": "string (Bangla)",
  "sources": [{ "institution": "BRAC", "product": "Dabi", "section": "প্রয়োজনীয় কাগজপত্র", "source_url": "https://..." }],
  "provider": "gemini | groq",
  "audio_url": null
}
```

## POST /api/voice-query
`multipart/form-data`: `audio` (webm/ogg/wav, ≤ 60 s), `session_id`, `tts` (bool).
Response: same as `/api/chat` plus `"transcript": "string"`.

## POST /api/match-loans
Request
```json
{ "business_type": "grocery", "monthly_income": 30000, "loan_amount": 100000, "tenure_months": 12 }
```
Response
```json
{
  "matches": [{
    "loan_id": "brac-dabi",
    "institution": "BRAC",
    "product": "Dabi",
    "interest_rate": 24,
    "emi": 9456.0,
    "total_payable": 113472.0,
    "eligible": true,
    "reasons": ["আয় যোগ্যতার মধ্যে আছে"]
  }]
}
```

## GET /api/checklist/{loan_id}
```json
{ "loan_id": "brac-dabi", "documents": [{ "id": "nid", "label": "জাতীয় পরিচয়পত্র (NID)", "required": true }] }
```

## POST /api/leads
Request
```json
{ "name": "string", "phone": "01XXXXXXXXX", "district": "string", "loan_id": "brac-dabi",
  "loan_amount": 100000, "documents_ready": ["nid", "trade_license"], "consent": true }
```
Rejects with 422 if `consent` is not `true`. Response: `{ "id": "uuid", "status": "new" }`.

## GET /api/leads?institution=BRAC&status=new
Returns `{ "leads": [{ "id", "name", "district", "loan_id", "loan_amount", "eligibility_score", "document_readiness", "status", "created_at" }] }`.
Phone/NID are never returned in list views.

## GET /health
`{ "status": "ok" }` — used by the keep-alive ping.
