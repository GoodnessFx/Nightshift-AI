# NightShift AI™

Your Sales Team Never Sleeps. Your Revenue Shouldn't Either.

## Overview

NightShift AI is a production-ready, HIPAA-conscious, autonomous sales agent for med spas and aesthetic clinics that books consultations 24/7. It combines a conversational AI chatbot, smart booking, visual conversion tools, behavioral triggers, multi-channel follow-ups, CRM integrations, and a business intelligence dashboard.

## Architecture

- Frontend: Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui (planned), Framer Motion, Socket.io client
- Backend API: Node.js + Express (TypeScript), Socket.io, zod validation
- Data: PostgreSQL (relational core), Redis (caching/queues), MongoDB (conversation logs/analytics)
- Storage/CDN: AWS S3 for images, Cloudflare CDN
- AI Layer: OpenAI GPT-4 (chat), Claude API (objection handling), embeddings-based RAG KB
- Messaging: Twilio (SMS), SendGrid (email)
- Payments: Stripe
- Infra: Docker containers, Kubernetes-ready, GitHub Actions CI/CD, Datadog monitoring, Sentry error tracking
- Security: OAuth 2.0, JWT, encryption in transit/rest, audit trails, consent tracking

## Monorepo Structure

- apps/web: Next.js PWA with chat UI and real-time updates
- apps/api: Express API with Socket.io events and core endpoints
- packages/shared: Shared TypeScript types and interfaces

## Key Features (MVP Scope Implemented Here)

- Conversational AI Chatbot (EN/ES scaffold) with real-time streaming via websockets
- Basic Knowledge Base search endpoint (stub)
- Availability and Appointment endpoints (stubs) with event broadcasts
- White-label foundation: branding endpoint (stub) and shared tenant-aware types
- Tailwind styling, baseline UI with chat input and streaming messages

## Feature Roadmap (Planned)

- Multi-intent parsing, sentiment analysis, personality matching, voice notes
- Smart booking engine with Google/Calendly/Acuity/SimplePractice adapters and waitlist
- Visual tools: before/after gallery, outcome mockups, treatment comparison, testimonials
- Behavioral triggers: scarcity, urgency, social proof, exit-intent capture, progressive profiling
- Follow-up automation: SMS/email sequences with templates and timing
- BI dashboard: morning briefings, revenue forecasting, funnel analytics, utilization, ROI calculator
- CRM hub: Salesforce, HubSpot, Zoho, Boulevard, Vagaro, Mindbody adapters
- Reputation management: review requests, monitoring, negative alerting, consent photo workflows
- Social automation: Instagram DM, Messenger, TikTok comments, UTM booking links
- Financial tools: payments, invoices, financing partners, payment plans, dunning
- White-label: custom branding, domains, voice training interface, multi-location, franchise support
- Mobile PWA: offline-first, push notifications, Apple Pay/Google Pay
- Analytics/Optimization: A/B tests, heatmaps, predictive booking, seasonal trends, competitor benchmarking

## Getting Started

1. Prerequisites
   - Node.js 18+ and npm 9+
   - PostgreSQL, Redis, MongoDB (optional for local MVP demo; endpoints are stubbed)
2. Environment
   - Copy `.env.example` to `.env` and configure API base URL and providers
3. Install
   - `npm install` at the repo root (installs all workspaces)
4. Typecheck & Lint
   - `npm run typecheck`
   - `npm run lint`
5. Run (Dev)
   - `npm run dev` (runs API + Web)
   - If Next.js complains about `next.config.ts`, use `npm run dev:api` to run API only and rename `apps/web/next.config.ts` to `next.config.js`.
   - API: http://localhost:4000 (health: `/health`)
   - Web: http://localhost:3000

## API (MVP)

- GET `/health` → service status
- GET `/branding` → tenant branding (stub)
- GET `/kb/search?q=term` → KB results (stub)
- POST `/chat/message` → accepts message, emits `chat:user_message` and `chat:assistant_message`
- GET `/availability` → normalized availability (stub)
- POST `/appointments` → reserves slot and emits `booking:created`

## Development Notes

- Workspaces: root `package.json` manages `apps/*` and `packages/*`
- TypeScript: shared types consumed via path mapping `@nightshift/shared`
- Security: never commit real API keys; use secret managers and environment variables
- Next upgrade: the version here is pinned; update to latest to address security advisories
- shadcn/ui: planned integration will add component library and Radix primitives

## License

Private/Commercial. All rights reserved.
