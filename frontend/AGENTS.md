<!-- Keep the Next.js block that create-next-app generated at the top of this file, then add the content below. -->

# Frontend rules — RinBondhu

## Stack
Next.js App Router · TypeScript (strict) · Tailwind CSS · shadcn/ui (Radix) · deployed on Vercel (Root Directory = `frontend`).

## Structure
```
src/
  app/
    page.tsx               # landing: problem/solution hero + SDG 8 section
    chat/page.tsx          # Bangla chat + mic button + source badges
    loan-matcher/page.tsx  # form + loan comparison cards + EMI breakdown
    checklist/page.tsx     # interactive document checklist + progress + print
    dashboard/page.tsx     # B2B NGO/bank lead dashboard
  components/
    ui/                    # shadcn generated — do not hand-edit
    chat/ loan/ checklist/ dashboard/ layout/
  lib/
    api.ts                 # typed fetch wrapper to FastAPI (NEXT_PUBLIC_API_URL)
    emi.ts                 # client-side EMI math (static UI phase)
    types.ts               # shared types mirroring docs/API.md
    mock/                  # mock data for static UI phase
```

## Rules
- Server Components by default; add `"use client"` only for state, effects, mic/audio or event handlers.
- Add shadcn components with `npx shadcn@latest add <name>` (run inside `frontend/`). Do not edit `components/ui/*` by hand.
- Style with Tailwind utility classes and the theme tokens in `globals.css`; no inline styles, no extra CSS frameworks.
- Mobile-first: design at 360px width first, then `md:` / `lg:`.
- All visible text in Bangla; font is Hind Siliguri via `next/font` (`--font-bangla`). Keep `lang="bn"` on `<html>`.
- Format money with `Intl.NumberFormat("bn-BD", { style: "currency", currency: "BDT" })`.
- Until the backend exists (Dec 14–18), pages read from `lib/mock/*`. Switch to `lib/api.ts` without changing component props.
- Types in `lib/types.ts` must match `docs/API.md` exactly.
- Accessibility: every button/icon has a label; mic button has a clear recording state.
- Never put API keys in the frontend. Only `NEXT_PUBLIC_API_URL` is allowed.

## Checks before done
`npm run lint` and `npx tsc --noEmit` must pass; the page renders at 360px without horizontal scroll.
