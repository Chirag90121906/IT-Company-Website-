# Auterix Cross-Agent Shared Memory
# Canonical architectural memory shared across all 21 AI assistants.
# Rules: Before proposing new libraries or patterns, verify against this document.

## 🏛️ Architecture & Stack Decisions
- Core Language: TypeScript (strict mode, zero untyped any)
- Runtime: Node.js (>=22 LTS) / Next.js 15 App Router

## 🛡️ Security & Invariants
- Database: PostgreSQL Row-Level Security (RLS) is mandatory on all user-facing tables.
- Secrets: No API keys, JWT secrets, or connection strings in code or git.

## 📐 Conventions & Patterns
- Server Actions: Must validate all input payloads with Zod schemas.
- Testing: Every PR must include unit or E2E tests before marking tasks complete.

## 🚫 Discarded Approaches (Anti-Patterns)
- Do not use client-side Supabase service role keys (causes credential leak).
- Do not write unescaped raw currency math without code fences.
