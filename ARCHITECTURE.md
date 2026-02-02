# Architecture

## System Overview
- Frontend (apps/web): Next.js 14, TypeScript, Tailwind, Socket.io client
- Backend (apps/api): Express (TypeScript), Socket.io, zod validation
- Shared (packages/shared): TypeScript interfaces for entities and API contracts

## Modules
- Chatbot Engine: WS streaming, message handling, RAG KB integration (planned)
- Scheduling: Availability normalization and booking (adapters planned)
- Visual Layer: Gallery, outcome mockups, comparisons (planned)
- Pricing & Packages: Transparent pricing, promos, bundles (planned)
- Automation: SMS/Email sequences (Twilio/SendGrid)
- Analytics: Dashboards, KPI snapshots, attribution, forecasting (planned)
- CRM Hub: Salesforce/HubSpot/Zoho/Boulevard/Vagaro integrations (planned)
- Reputation: Review requests, monitoring, consent workflows (planned)
- Social: Instagram/Facebook/TikTok automation (planned)
- Financial: Stripe payments, financing partners, invoices (planned)
- Compliance: HIPAA/GDPR, consent, audit trails, age verification
- White-label: tenant theming, custom domains, brand voice training, multi-location

## Data Stores
- PostgreSQL: core relational entities
- Redis: caching and queues
- MongoDB: conversation logs and analytics
- S3 + CDN: images and media

## Security
- OAuth 2.0 + JWT
- Encryption at rest/in transit
- Role-based access control
- Consent tracking and audit trails

## Deployment
- Docker containers, Kubernetes-ready
- GitHub Actions CI/CD
- Datadog monitoring, Sentry error tracking

