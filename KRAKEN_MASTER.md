# 🐙 Yessy Kraken Digital Labs - Documento Maestro

> **ESTADO:** Activo | **VERSIÓN:** 1.3.0
> **REGLA DE ORO:** Este documento es la fuente de la verdad absoluta del proyecto. Cualquier agente, desarrollador o IA que trabaje en este ecosistema **DEBE** leer este archivo antes de modificar código y **DEBE** actualizarlo cada vez que se implemente una nueva funcionalidad o se definan nuevos planes de mejora.

---

## 1. Identidad y Propósito
**Yessy Kraken** es el "Oráculo de Automatización & Riqueza". Una plataforma premium que despliega Agentes de Inteligencia Artificial y sistemas SaaS para transformar la operación de negocios locales en ecosistemas altamente rentables 24/7.

**Diseño Premium (Fantasía Digital):**
- Fondo: Negro ultra profundo (`#050505`) y Oscuro (`#0A0A0A`)
- Acentos: Oro Metálico (`#D4AF37`) y Oro Claro (`#F3E5AB`)
- Detalles: Textos blancos (`#F8F9FA`), sombras doradas brillantes (`shadow-gold-glow`).

---

## 2. Stack Tecnológico
- **Core:** Next.js (App Router), React, TypeScript.
- **Estilos:** Tailwind CSS v4 (Configurado vía `@theme inline` en `globals.css`).
- **Backend & DB:** Firebase (Firestore, Authentication, Analytics, Firebase Admin SDK).
- **Motor IA:** Google Gemini API vía `src/lib/ai-router.ts` (con perfiles `fast`, `balanced` y `deep`).
- **Despliegue:** Vercel (Producción vía GitHub `main`).

---

## 3. Arquitectura Actual

### Módulos Principales (Landing)
1. **Turismo AI Broker:** Agente inteligente que cierra ventas de paquetes turísticos y procesa pagos.
2. **Dev-Factory SaaS:** Sistemas de gestión (PMS, Restaurantes) bajo modelo MRR.
3. **Wealth Oracle:** Auditoría tecnológica premium para detección de fugas operativas.

### Funcionalidades Implementadas
- **UI Base Premium:** Configuración de Tailwind v4 y variables CSS corporativas.
- **Landing Page Interactiva:** Tarjetas con efecto hover (brillo dorado) y diseño full responsive.
- **Integración Firebase:** SDK inicializado en `src/lib/firebase.ts` (Firestore, Auth, Analytics, GoogleAuthProvider).
- **Autenticación (Auth):** Sistema global con `zustand`, `AuthProvider`, y soporte para Correo/Contraseña y **Google Sign-In**.
- **Dashboard Interno:** Ruta protegida `/dashboard` exclusiva para administradores autenticados.
- **Captura de Leads (El Oráculo):** 
  - Modal dinámico (`"use client"`) activado por el botón "Iniciar Secuencia".
  - Captura: Nombre, Email, WhatsApp y Módulo de Interés.
  - Guardado en base de datos: Colección `leads` en Firestore con marca de tiempo y estado.
  - Reglas de Seguridad en BD: Buzón cerrado (Solo `create`).
- **Vista de Leads en Dashboard:** Tabla de datos en `/dashboard` que extrae los leads de Firestore en tiempo real, ordenados por fecha.

### Bloque 1: Cimientos de Datos y Autorización (Implementado v1.1.0)
- **Modelos de Datos Tipados:** `src/types/models.ts` — Interfaces TypeScript para `Ally`, `Lead`, `Plan`, `Order` con tipos estrictos (`UserRole`, `PlanTier`, `LeadStatus`, `OrderStatus`).
- **Capa CRUD Tipada:** `src/lib/firestore-helpers.ts` — Funciones helper para todas las colecciones. Se añadió soporte de "Fallback" (`getAllyByEmail`) para evitar fallos de UID al usar Google Sign-In.
- **Auth Store Extendido:** `src/store/authStore.ts` — Incluye perfil de aliado (`Ally`) con helpers `isAdmin()`, `isAlly()`, `hasProfile()`.
- **Plan Store:** `src/store/planStore.ts` — Estado global del plan activo con `canAccessFeature()` para gating de features.
- **AuthProvider Mejorado:** Carga perfil de Firestore y plan activo automáticamente. Evita race conditions de renderizado en Next.js gestionando el estado global de carga (`setLoading`). Incluye fallback por email para Google Sign-In.
- **Route Groups (Next.js):**
  - `src/app/(public)/` — Rutas públicas (`/login`, `/kraken`). Ambas incluyen integración con Google Sign-In.
  - `src/app/(protected)/` — Layout protegido con verificación de auth + perfil. Contiene `/dashboard` y `/gateway`.
  - **Pantalla de Diagnóstico:** Inyectada en `(protected)/layout.tsx` para detectar UIDs erróneos y guiar al administrador en la configuración de la base de datos.
- **Firestore Security Rules:** `firestore.rules` — RBAC completo. Soporte añadido para la validación por correo electrónico (`isOwnerByEmail()`).
- **Seed Script Planes:** `scripts/seed-plans.ts` — Script para poblar los 3 planes iniciales (Tentáculo $149K, Depredador $349K, Kraken $599K COP/mes).

### Bloque 1.2: Firebase Admin SDK & Seed de Admin (Implementado v1.1.2)
- **Firebase Admin SDK:** `src/lib/firebase-admin.ts` — Inicialización del SDK de servidor usando `FIREBASE_SERVICE_ACCOUNT_JSON`. Bypasea las Firestore Security Rules completamente para operaciones de administración.
- **API Route de Seed:** `src/app/api/admin/seed-admin-user/route.ts` — Endpoint `POST` protegido por `SEED_SECRET_TOKEN` para crear el documento admin en Firestore sin necesidad de abrir las reglas de seguridad.
- **Seed Script Admin:** `scripts/seed-admin.ts` — Script alternativo para crear el perfil admin (requiere abrir las rules temporalmente).
- **Variables de entorno añadidas:** `FIREBASE_SERVICE_ACCOUNT_JSON` (Service Account Key) y `SEED_SECRET_TOKEN` en `.env.local`.

### Bloque 2: Feature Broker — Indrive Turístico (Implementado v1.2.0)
- **Módulo Broker:** `src/features/broker/` — Motor de matchmaking entre leads turísticos y aliados activos.
- **Componentes:** `AssignLeadModal.tsx` (modal admin para asignación de leads), `LeadCard.tsx` (tarjeta operativa para el aliado) y `LeadStatusBadge.tsx` (badge de estado).
- **Hooks en tiempo real:** `useLeads.ts` (`useAllLeadsRealtime` para admin / consulta para aliado) y `useAllies.ts` (aliados activos para asignación).
- **Portal del Aliado:** `src/app/(protected)/portal/page.tsx` para gestión de leads asignados al aliado y `src/app/(protected)/gateway/page.tsx` como enrutador por rol (`admin` → `/dashboard`, `ally` → `/portal`).

### Bloque 2.1: Kraken OS — Sistema Multi-Agente y Control de Privilegios (Implementado v1.3.0)
- **Catálogo de Agentes (19 roles en 4 divisiones):** `src/features/agents/registry.ts` — Divisiones `command_capital`, `engineering_cyber`, `growth_media_ops` y `legal_human_core`, cada una con `minPlan`, `intelligence` (`fast`/`balanced`/`deep`), `requiresHumanApproval` y `systemPrompt`.
- **Skills y Capacidades:** `src/features/agents/skills.ts` (enriquecimiento de prompts con checklists) y `src/features/agents/capabilities.ts` (capacidades operativas, aprobación humana y utilidad `calculateFinancialSplit` 50/20/20/10).
- **Orquestador y Persistencia:** `src/features/agents/orchestrator.ts` — Persiste y consulta tareas en la colección `agent_tasks` de Firestore mediante Firebase Admin SDK (`persistAgentTask`, `listRecentAgentTasks`, `updateAgentTaskApproval`).
- **Router IA:** `src/lib/ai-router.ts` — Cliente server-side para Gemini API (`runAgentCompletion`) con timeout de 60s, reintentos y selección de modelo por tier (`GEMINI_API_KEY`, `GEMINI_MODEL*`).
- **Privilegios y Feature Gating:** `src/lib/privileges.ts` — Normalización de roles (`superadmin`, `admin`, `commerce`, `ally`, `user`), validación de acceso por plan (`canAccessAgentByPlan`) y resolución de ruta inicial (`resolveHomeRouteByRole`).
- **API Routes de Agentes:**
  - `src/app/api/agents/dispatch/route.ts` — Ejecuta un agente con verificación de privilegios/plan y aislamiento multi-tenant (`tenantId`).
  - `src/app/api/agents/tasks/route.ts` — `GET` para listar tareas recientes y `PATCH` para aprobar o rechazar tareas en estado `awaiting_approval`.
- **Consola de Agentes:** `src/app/(protected)/agents/page.tsx` — Interfaz protegida para filtrar las 4 divisiones, despachar objetivos y aprobar/rechazar tareas.
- **Modelos de Agentes:** `src/types/agents.ts` — Interfaces y tipos estrictos (`AgentDivision`, `AgentRole`, `AgentDefinition`, `AgentTask`, `TaskStatus`, `AgentSkill`, `AgentCapability`).

---

## 4. Planes de Mejora y Siguientes Pasos (Roadmap)

### Fase de Expansión — Bloque 2: Motores de Ejecución (Los Tentáculos)
- [x] **Feature Broker:** `src/features/broker/` — Motor de matchmaking "Indrive Turístico". Dashboard admin con asignación de leads, portal del aliado, listener en tiempo real.
- [ ] **Feature SaaS Factory:** `src/features/saas/` — Lógica de despliegue y gestión de suscripciones.
- [ ] **Feature Growth Engine:** `src/features/growth/` — Agente Ollama para generación de contenido (Copys, descripciones).
- [ ] **API Routes Ollama:** `src/app/api/ollama/` — Endpoint para inteligencia central.

### Fase de Expansión — Bloque 3: Capa Financiera y Dashboards
- [ ] **Integración Wompi:** Generación de links de pago dinámicos.
- [ ] **Webhooks de Pago:** Listener que cambia estado de la orden en Firestore.
- [ ] **Dashboard de Aliado:** Visualización de leads y métricas de impacto.
- [ ] **Testing E2E:** Flujo completo Lead → Asignación → Orden → Pago.

---

## 5. Estructura de Carpetas
```
src/
├── app/
│   ├── (public)/
│   │   ├── kraken/page.tsx               # Presentación pública Kraken + Google Sign-In
│   │   └── login/page.tsx                # Login público (Correo / Google Sign-In)
│   ├── (protected)/
│   │   ├── agents/page.tsx               # Consola Multi-Agente Kraken OS (19 agentes)
│   │   ├── dashboard/page.tsx            # Panel Admin (leads + métricas + asignación)
│   │   ├── gateway/page.tsx              # Router por rol (admin→dashboard, ally→portal)
│   │   ├── portal/page.tsx               # Portal del Aliado (leads propios)
│   │   └── layout.tsx                    # Guardia de auth + Pantalla de Diagnóstico
│   ├── api/
│   │   ├── admin/
│   │   │   └── seed-admin-user/route.ts  # Seed admin vía Admin SDK
│   │   └── agents/
│   │       ├── dispatch/route.ts         # Ejecución de agentes con gating y tenantId
│   │       └── tasks/route.ts            # Consulta y aprobación/rechazo de agent_tasks
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx                        # Root Layout
│   └── page.tsx                          # Landing pública
├── components/
│   └── AuthProvider.tsx                  # Sincroniza Auth + Perfil + Race Condition fix
├── features/
│   ├── agents/                           # Sistema Multi-Agente Kraken OS
│   │   ├── capabilities.ts               # Capacidades, aprobaciones y split 50/20/20/10
│   │   ├── orchestrator.ts               # Persistencia y aprobación en agent_tasks
│   │   ├── registry.ts                   # Catálogo de 19 agentes en 4 divisiones
│   │   └── skills.ts                     # Skills y enriquecimiento de systemPrompt
│   └── broker/                           # Feature Broker (Indrive Turístico)
│       ├── components/
│       │   ├── AssignLeadModal.tsx       # Modal admin para asignar leads
│       │   ├── LeadCard.tsx              # Tarjeta de lead para el aliado
│       │   └── LeadStatusBadge.tsx       # Badge de colores por estado
│       └── hooks/
│           ├── useAllies.ts              # Listener aliados activos (admin)
│           └── useLeads.ts               # Listener tiempo real (admin) / consulta (ally)
├── lib/
│   ├── ai-router.ts                      # Router Gemini API (tiers fast/balanced/deep)
│   ├── firebase-admin.ts                 # Admin SDK (bypasea security rules)
│   ├── firebase.ts                       # SDK Firebase (+ Google Auth)
│   ├── firestore-helpers.ts              # CRUD tipado (+ assignLeadToAlly, updateLeadStatus)
│   └── privileges.ts                     # Roles, normalización y gating por plan
├── store/
│   ├── authStore.ts                      # User + Profile + Roles
│   └── planStore.ts                      # Plan activo + Feature gating
└── types/
    ├── agents.ts                         # Tipos del sistema multi-agente Kraken OS
    └── models.ts                         # Interfaces centralizadas de Firestore
```

---

## 6. Historial de Cambios (Changelog)
- **v1.3.0 (Diciembre 2026):** Kraken OS Multi-Agente implementado — Catálogo de 19 agentes en 4 divisiones (`src/features/agents/`), router IA con Gemini (`src/lib/ai-router.ts`), control de privilegios y gating por plan (`src/lib/privileges.ts`), API routes `/api/agents/dispatch` y `/api/agents/tasks`, consola `/agents` y tipos `src/types/agents.ts`. Documento maestro y estructura de carpetas actualizados.
- **v1.2.0 (Julio 2026):** Bloque 2 implementado — Feature Broker completo: `AssignLeadModal`, `LeadCard`, `LeadStatusBadge`, hooks `useLeads`/`useAllies` con listeners en tiempo real. Portal del aliado `/portal`. Dashboard admin mejorado con 4 métricas, columna de asignación y actualización en vivo.
- **v1.1.2 (Julio 2026):** Firebase Admin SDK integrado. API Route de seed. Fallback email en AuthProvider. UID desincronizado resuelto.
- **v1.1.1 (Julio 2026):** Google Sign-In, Pantalla de diagnóstico, fallback email, Race Conditions.
- **v1.1.0 (Julio 2026):** Bloque 1 — Modelos de datos, RBAC, Route Groups, Firestore Rules, Stores.
- **v1.0.0 (Julio 2026):** Creación del proyecto. Landing, Firebase, captura de Leads.

