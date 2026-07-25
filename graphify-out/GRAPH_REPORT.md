# Graph Report - the_actual_website  (2026-07-25)

## Corpus Check
- 62 files · ~213,775 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 375 nodes · 600 edges · 26 communities (19 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.77)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `14150314`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Admin Panel Tabs & Utilities
- Express Backend & API Routes
- Public/Admin UI Shell Components
- Runtime Dependencies
- Public Site Sections & Static Data
- Dev Tooling & Build Dependencies
- Project Docs & Architecture Notes
- TypeScript Config
- Products & Sectors Display
- NPM Package Scripts
- SPA Entry & SEO Meta
- Database Seed Script
- Prisma & Soft-Delete Rationale
- SEO/Sitemap Generator Script
- Hero Banner Imagery
- Social Share OG Image
- Vite Env Types
- Build & Start Commands
- App Entry Router Split
- Graphify Workflow Doc
- Admin Upload Test Image
- Corrupt Upload Artifact
- Chemicals Sector Hero Image
- SubmissionsTab.tsx

## God Nodes (most connected - your core abstractions)
1. `Language` - 31 edges
2. `t()` - 27 edges
3. `adminFetch()` - 22 edges
4. `useToast()` - 17 edges
5. `compilerOptions` - 15 edges
6. `scripts` - 8 edges
7. `Product` - 8 edges
8. `DynamicIcon()` - 7 edges
9. `SubmissionsTab()` - 7 edges
10. `resolveIconId()` - 7 edges

## Surprising Connections (you probably didn't know these)
- `Disallow: /api/` --semantically_similar_to--> `src/routes/public.ts (/api/public/*, no auth)`  [INFERRED] [semantically similar]
  public/robots.txt → CLAUDE.md
- `Disallow: /admin` --semantically_similar_to--> `requireAdmin JWT middleware (src/middleware/requireAdmin.ts)`  [INFERRED] [semantically similar]
  public/robots.txt → CLAUDE.md
- `npm run dev (AI Studio template)` --conceptually_related_to--> `npm run dev`  [AMBIGUOUS]
  README.md → CLAUDE.md
- `AI Studio app README` --conceptually_related_to--> `Express server (server.ts, port 3000)`  [AMBIGUOUS]
  README.md → CLAUDE.md
- `main()` --calls--> `resolveIconId()`  [EXTRACTED]
  scripts/migrate-icon-names.ts → src/lib/iconMap.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Express request routing across public/contact/admin/static/SPA fallback** — claude_md_express_server, claude_md_public_api_routes, claude_md_contact_route, claude_md_admin_routes, claude_md_uploads_static, claude_md_vite_dev_middleware [EXTRACTED 1.00]
- **Admin route access protected at crawler and application layers** — public_robots_txt_admin_disallow, claude_md_requireadmin_middleware, claude_md_admin_routes, claude_md_admin_auth_flow [INFERRED 0.75]

## Communities (26 total, 7 thin omitted)

### Community 0 - "Admin Panel Tabs & Utilities"
Cohesion: 0.08
Nodes (50): AdminApp(), AdminDashboard(), Tab, TABS, CategoriesTab(), CatsPage, DeleteCell(), Category (+42 more)

### Community 1 - "Express Backend & API Routes"
Cohesion: 0.06
Nodes (27): globalForPrisma, getClient(), sendContactNotification(), AdminPayload, Express, Request, requireAdmin(), router (+19 more)

### Community 2 - "Public/Admin UI Shell Components"
Cohesion: 0.13
Nodes (14): name, prisma, seed, private, scripts, build, clean, dev (+6 more)

### Community 3 - "Runtime Dependencies"
Cohesion: 0.06
Nodes (35): bcryptjs, dependencies, bcryptjs, dotenv, express, @google/genai, jsonwebtoken, lucide-react (+27 more)

### Community 4 - "Public Site Sections & Static Data"
Cohesion: 0.06
Nodes (43): About, App(), Contact, getPageFromPath(), Products, AboutProps, bentoLeftVariants, bentoRightVariants (+35 more)

### Community 5 - "Dev Tooling & Build Dependencies"
Cohesion: 0.08
Nodes (24): autoprefixer, vite, devDependencies, autoprefixer, esbuild, tailwindcss, tsx, @types/bcryptjs (+16 more)

### Community 6 - "Project Docs & Architecture Notes"
Cohesion: 0.11
Nodes (20): Admin JWT auth flow (15-min access + 30-day refresh), src/routes/admin/** (/api/admin/*), adminFetch() in src/lib/adminApi.ts, src/routes/contact.ts (/api/contact, no auth), Express server (server.ts, port 3000), npm run dev, GET /api/public/products-by-category, public Products.tsx (static + live merge) (+12 more)

### Community 7 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, allowJs, experimentalDecorators, isolatedModules, jsx, lib, module (+10 more)

### Community 8 - "Products & Sectors Display"
Cohesion: 0.15
Nodes (13): DynamicIcon(), DynamicIconProps, categories, categorySectorMap, ChemicalCategory, ProductsProps, cardVariants, containerVariants (+5 more)

### Community 9 - "NPM Package Scripts"
Cohesion: 0.26
Nodes (11): adapter, db, main(), IconPicker(), IconPickerProps, ICON_IDS, IconId, iconLabel() (+3 more)

### Community 10 - "SPA Entry & SEO Meta"
Cohesion: 0.29
Nodes (8): AdminApp (admin panel React tree), App (public site React tree), Tailwind v4 @theme custom colors (src/index.css), src/main.tsx entrypoint, index.html (Bambu Export SPA shell), SEO meta tags (OG/Twitter, canonical), src/lib/seo.ts (runtime SEO tag injection), VITE_SITE_URL env var

### Community 11 - "Database Seed Script"
Cohesion: 0.25
Nodes (6): adapter, CATEGORIES, db, P, PRODUCTS, SECTORS

### Community 12 - "Prisma & Soft-Delete Rationale"
Cohesion: 0.50
Nodes (4): src/lib/db.ts singleton Prisma client, Prisma migrate/seed workflow, PrismaPg adapter, Soft delete pattern (isActive: false)

### Community 13 - "SEO/Sitemap Generator Script"
Cohesion: 0.50
Nodes (3): publicDir, robotsLines, sitemapPath

### Community 14 - "Hero Banner Imagery"
Cohesion: 0.67
Nodes (3): Global Logistics / Container Shipping Export, Public Site Hero Banner (Homepage Visual), Bambu Hero Banner Image (Container Port at Dusk)

### Community 15 - "Social Share OG Image"
Cohesion: 1.00
Nodes (3): Aerial Night View of Container Port Terminal, Export/Logistics Industry Branding Theme, Open Graph Social Share Preview Image

### Community 25 - "SubmissionsTab.tsx"
Cohesion: 0.24
Nodes (10): ACTION_STATUSES, fmt(), fmtShort(), STATUS_STYLE, STATUS_TABS, statusLabel(), StatusValue, Submission (+2 more)

## Ambiguous Edges - Review These
- `npm run dev` → `npm run dev (AI Studio template)`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to
- `Express server (server.ts, port 3000)` → `AI Studio app README`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to

## Knowledge Gaps
- **155 isolated node(s):** `name`, `private`, `version`, `type`, `predev` (+150 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `npm run dev` and `npm run dev (AI Studio template)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Express server (server.ts, port 3000)` and `AI Studio app README`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `Language` connect `Public Site Sections & Static Data` to `Admin Panel Tabs & Utilities`, `SubmissionsTab.tsx`, `Products & Sectors Display`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Why does `dependencies` connect `Runtime Dependencies` to `Public/Admin UI Shell Components`, `Dev Tooling & Build Dependencies`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `Dev Tooling & Build Dependencies` to `Public/Admin UI Shell Components`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _155 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Admin Panel Tabs & Utilities` be split into smaller, more focused modules?**
  _Cohesion score 0.07738095238095238 - nodes in this community are weakly interconnected._