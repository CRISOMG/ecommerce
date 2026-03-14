<!--
Sync Impact Report
- Version change: 0.0.0 → 1.0.0
- Modified principles:
  - Added "I. Bun-First (Package Manager)"
- Added sections:
  - Technical Stack Constraints
  - External Integrations (Medusa + Odoo)
- Removed sections: N/A
- Templates requiring updates: ✅ None pending
- Follow-up TODOs: 
  - TODO(RATIFICATION_DATE): Confirm initial date when the project was started.
-->
# E-commerce Monorepo Constitution

## Core Principles

### I. PNPM-First (Package Manager)
**Todo el ecosistema debe utilizar (y ser compatible con) PNPM.** 
PNPM es el único gestor de paquetes permitido a la hora de manipular dependencias, ejecutar scripts (`pnpm run`) y administrar monorepos. Si alguna sub-aplicación generada por terceros trae npm o bun, debe migrarse a pnpm.

### II. Spec-Driven Architecture (Tessl + Spec Kit)
**Las especificaciones son la única fuente de verdad.**
Ninguna característica importante (`feature`) debe codificarse directamente sin antes contar con un documento Markdown de especificación en la carpeta `specs/`. Antigravity, Tessl o cualquier otro agente de código debe siempre leer primero la documentación y `.specify/memory/constitution.md` antes de escribir una sola línea de código.

### III. Event-Driven Sync (Medusa <-> Odoo)
**Integración asíncrona, robusta y tolerante a fallos.**
Todo flujo de comunicación entre MedusaJS y Odoo DEBE ocurrir de forma asíncrona usando Webhooks o *Subscribers*. Si Odoo se cae o no responde en el momento, el cliente en la tienda NO DEBE enterarse; su orden se procesa en el front y se encola o notifica discretamente al backend. Nunca integrar de manera bloqueante (*synchronous polling*).

## Technical Stack Constraints

El monorepo está dictado por las siguientes capas:
- **Frontend / Storefront:** Next.js / Nuxt UI / TailwindCSS (diseño "premium", cristalizado, animaciones ricas, etc).
- **Commerce Engine:** MedusaJS (API Headless en `apps/medusa-backend`).
- **ERP / Infrastructure:** Odoo v17+ contenedorizado vía Docker y PostgreSQL (`infrastructure/odoo`).

## Governance
Las modificaciones a las capas técnicas base o a la adopción de nuevas librerías globales (como cambiar de Tailwind a otra cosa, o cambiar `bun` por `pnpm`) deben obligatoriamente ser propuestos como una enmienda a este archivo a través de `/speckit.constitution` antes de refactorizar.
Todo agente de IA interviniente MANTENDRÁ las credenciales críticas (como `ODOO_PASSWORD`) estrictamente en las variables de entorno `.env` de las respectivas aplicaciones. Cero *hardcoding*.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE) | **Last Amended**: 2026-03-13
