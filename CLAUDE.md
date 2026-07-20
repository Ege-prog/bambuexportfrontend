# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development (runs Express + Vite together on port 3000)
npm run dev

# Type-check only (no test suite exists)
npm run lint

# Production build
npm run build   # Vite builds frontend to dist/, esbuild bundles server.ts to dist/server.cjs
npm run start   # runs dist/server.cjs

# Database
npx prisma migrate dev --name <description>   # create and apply a migration
npx prisma migrate deploy                      # apply migrations in production
npx prisma db seed                             # seed sectors, categories, products, admin user
npx prisma generate                            # regenerate client after schema changes
npx prisma studio                              # GUI browser for the DB
```

## Environment

Requires a `.env` file at the project root:
```
DATABASE_URL=postgresql://postgres:ege12@localhost:5432/bambu_export
JWT_SECRET=<any strong secret>
SEED_ADMIN_EMAIL=admin@bambuexport.com.tr   # optional, defaults shown
SEED_ADMIN_PASSWORD=BambuAdmin2024!          # optional
```

## Architecture

This is a **monorepo-style single project** — one `package.json`, one `server.ts`, one Vite config. The Express server serves both the API and the React SPA.

### Request flow

```
browser → Express (server.ts, port 3000)
           ├── /api/public/*       → src/routes/public.ts       (no auth)
           ├── /api/contact        → src/routes/contact.ts      (no auth)
           ├── /api/admin/*        → src/routes/admin/**        (requireAdmin JWT middleware)
           ├── /uploads/*          → public/uploads/ (static, uploaded images)
           └── *                   → Vite dev middleware (dev) or dist/ (prod)
```

### Two separate React trees

`src/main.tsx` checks `window.location.pathname.startsWith('/admin')` and dynamically imports either `App` (public site) or `AdminApp` (admin panel). There is **no React Router** — navigation in the public site is section-based state in `App.tsx`.

### Database

- **Prisma 7** with `PrismaPg` adapter — `PrismaClient` **requires** the adapter; do not construct it without one (no `url` field in `schema.prisma`, the connection string goes through the adapter).
- Singleton client in `src/lib/db.ts`, imported as `db` everywhere.
- All schema changes must go through `prisma migrate dev` — never edit the DB directly.
- Products use **soft delete** (`isActive: false`), never hard delete.

### Admin authentication

- Login → issues a 15-min JWT access token + 30-day refresh token (SHA-256 hashed in DB).
- `requireAdmin` middleware in `src/middleware/requireAdmin.ts` verifies the JWT on every admin route.
- Frontend uses `adminFetch()` from `src/lib/adminApi.ts` for all admin API calls — it transparently retries with a refreshed token on 401 before redirecting to `/admin`.
- Tokens stored in `localStorage` under keys `bambu_admin_token`, `bambu_admin_refresh`, `bambu_admin_info`.

### Public site data flow

The public `Products.tsx` component is **primarily static** (hardcoded category metadata: images, descriptions, sector mappings). On mount it fetches `GET /api/public/products-by-category` and merges live data (product lists, category names, descriptions, imageUrl) from the DB over the static defaults. This means admin changes to products and categories appear on the public site on next page load without a redeploy.

### Image uploads

`POST /api/admin/upload` (multer, 8 MB limit, images only) saves files to `public/uploads/` and returns `{ url: "/uploads/filename.jpg" }`. The URL is then stored as `imageUrl` on the category. In production, swap this for cloud storage (Supabase Storage or Cloudinary) — local disk is lost on redeploy.

### Validation

All write routes use **Zod** schemas in `src/validation/`. The product schema uses `z.preprocess(v => v ?? '', ...)` to coerce `null`/`undefined` to empty string for non-nullable DB fields. `casNumber` and `formula` are `nullable().optional()` to match `String?` in the Prisma schema.

### Tailwind v4 custom colors

Colors are defined in `src/index.css` under `@theme` and are available as utility classes:
- `bg-navy-950` (#040814), `bg-navy-900` (#0a1128), `bg-navy-800` (#121e3a)
- `bg-brand-orange` (#f25a09), `hover:bg-brand-orange-hover` (#d14600)
- `emerald-primary` / `emerald-hover` / `emerald-light` are aliased to the orange palette

Use these throughout admin and public components to stay on-brand. Do not use raw Tailwind green/emerald or slate-900 for primary actions.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
