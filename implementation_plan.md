# E-commerce Architecture & Project Setup

This plan outlines the initialization and architectural setup for the new e-commerce project using **GitHub Spec Kit** and **Tessl** for spec-driven development, driven by **MedusaJS** (Commerce) and **Odoo** (ERP/Infrastructure).

## User Review Required

> [!IMPORTANT]
> Please review the proposed architecture and integration strategy below. Once approved, I will proceed to initialize the repositories and services. We need your confirmation on whether you prefer a monorepo setup and if Docker is available on your machine for Odoo.

## Proposed Changes

We will set up a monorepo structure in `/home/crisomg/work/ecommerce` to house all components, allowing GitHub Spec Kit to govern the entire project specification.

### Project Structure (Monorepo)

```text
/home/crisomg/work/ecommerce
├── .specify/                # GitHub Spec Kit configuration and specifications
├── apps/
│   ├── medusa-backend/      # MedusaJS commerce engine API
│   └── storefront/          # Frontend storefront (Next.js)
├── infrastructure/
│   └── odoo/                # Docker compose setup for Odoo and its PostgreSQL DB
└── specs/                   # Central repository of Tessl/Spec Kit markdown specs
```

### 1. Spec-Driven Development Setup (GitHub Spec Kit & Tessl)
- **Goal**: Establish the "AI-Native" workflow where specifications are the single source of truth.
- **Action**: 
  - Install `@github/specify` globally.
  - Run `specify init` to scaffold the spec-driven development configuration.
  - Configure `.specify` rules to align with Tessl's context management, ensuring any AI agent coding on this repo follows the specifications.

### 2. Commerce Engine (MedusaJS)
- **Goal**: Set up the headless commerce API.
- **Action**:
  - Run `npx create-medusa-app@latest` inside the `apps/` directory to bootstrap the Medusa backend.
  - Configure its database connection (Medusa requires PostgreSQL).

### 3. ERP & Infrastructure (Odoo)
- **Goal**: Run Odoo locally for inventory, CRM, and accounting infrastructure.
- **Action**:
  - Create a `docker-compose.yml` in `infrastructure/odoo` to spin up Odoo 17/18 and a dedicated PostgreSQL database.
  - Set up initial Odoo configuration files.

### 4. Medusa <-> Odoo Integration Strategy
- **Goal**: Synchronize data between commerce and ERP.
- **Strategy**: 
  - We will define clear specifications (via Spec Kit) for Medusa **Subscribers** and **Workflows**.
  - When an order is placed or a customer is created in Medusa, a Medusa subscriber will trigger and push the data to Odoo via Odoo's XML-RPC or External API.
  - Product sync will primarily use webhooks from Odoo to Medusa, but will include a fallback to traditional polling controlled via a feature flag to handle potential webhook instability.

## Verification Plan

### Automated Tests
- N/A for raw initialization, but we will ensure that `specify check` passes for the initial specs.

### Manual Verification
1. Verify the GitHub Spec Kit directory structure exists (`.specify/`).
2. Run `npm run dev` in the Medusa directory to ensure the commerce API starts successfully at port 9000.
3. Run `docker compose up -d` in the Odoo directory and verify Odoo's initial setup screen is accessible at port 8069.
