# Graph Report - frontend  (2026-07-20)

## Corpus Check
- 53 files · ~209,585 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 307 nodes · 472 edges · 16 communities (14 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8f5bf127`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Language
- server.ts
- SectorsTab.tsx
- dependencies
- devDependencies
- SubmissionsTab.tsx
- compilerOptions
- Architecture
- package.json
- seed.ts
- contact.ts
- Run and deploy your AI Studio app
- main.tsx

## God Nodes (most connected - your core abstractions)
1. `Language` - 29 edges
2. `t()` - 20 edges
3. `adminFetch()` - 15 edges
4. `compilerOptions` - 15 edges
5. `useToast()` - 12 edges
6. `Architecture` - 9 edges
7. `Product` - 8 edges
8. `SubmissionsTab()` - 7 edges
9. `useDebouncedValue()` - 7 edges
10. `scripts` - 6 edges

## Surprising Connections (you probably didn't know these)
- `AdminLogin()` --calls--> `t()`  [EXTRACTED]
  frontend/src/components/admin/AdminLogin.tsx → frontend/src/lib/adminTranslations.ts
- `AboutProps` --references--> `Language`  [EXTRACTED]
  frontend/src/components/About.tsx → frontend/src/types.ts
- `BackToTopProps` --references--> `Language`  [EXTRACTED]
  frontend/src/components/BackToTop.tsx → frontend/src/types.ts
- `GlobalTradeNetworkProps` --references--> `Language`  [EXTRACTED]
  frontend/src/components/GlobalTradeNetwork.tsx → frontend/src/types.ts
- `HeaderProps` --references--> `Language`  [EXTRACTED]
  frontend/src/components/Header.tsx → frontend/src/types.ts

## Import Cycles
- None detected.

## Communities (16 total, 2 thin omitted)

### Community 0 - "Language"
Cohesion: 0.05
Nodes (49): About, App(), Contact, getPageFromPath(), Products, AboutProps, bentoLeftVariants, bentoRightVariants (+41 more)

### Community 1 - "server.ts"
Cohesion: 0.08
Nodes (21): globalForPrisma, AdminPayload, Express, Request, requireAdmin(), router, categoryUpdateSchema, router (+13 more)

### Community 2 - "SectorsTab.tsx"
Cohesion: 0.09
Nodes (39): CategoriesTab(), Category, CategoryModal(), CatsPage, FormState, ImageUploader(), ModalShell(), Props (+31 more)

### Community 3 - "dependencies"
Cohesion: 0.06
Nodes (35): bcryptjs, dotenv, express, @google/genai, jsonwebtoken, lucide-react, motion, multer (+27 more)

### Community 4 - "devDependencies"
Cohesion: 0.08
Nodes (24): autoprefixer, esbuild, vite, devDependencies, autoprefixer, esbuild, tailwindcss, tsx (+16 more)

### Community 5 - "SubmissionsTab.tsx"
Cohesion: 0.12
Nodes (16): AdminApp(), AdminInfo, AdminDashboard(), Props, Tab, TABS, AdminLogin(), Props (+8 more)

### Community 6 - "compilerOptions"
Cohesion: 0.11
Nodes (18): DOM, DOM.Iterable, ES2022, compilerOptions, allowImportingTsExtensions, allowJs, experimentalDecorators, isolatedModules (+10 more)

### Community 7 - "Architecture"
Cohesion: 0.14
Nodes (12): Admin authentication, Architecture, Commands, Database, Environment, graphify, Image uploads, Public site data flow (+4 more)

### Community 8 - "package.json"
Cohesion: 0.15
Nodes (12): name, prisma, seed, private, scripts, build, clean, dev (+4 more)

### Community 10 - "seed.ts"
Cohesion: 0.25
Nodes (6): adapter, CATEGORIES, db, P, PRODUCTS, SECTORS

### Community 11 - "contact.ts"
Cohesion: 0.36
Nodes (5): getClient(), sendContactNotification(), router, ContactInput, contactSchema

## Knowledge Gaps
- **138 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+133 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `Language` to `SectorsTab.tsx`, `SubmissionsTab.tsx`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `package.json`, `devDependencies`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `devDependencies` to `package.json`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _138 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Language` be split into smaller, more focused modules?**
  _Cohesion score 0.052464947987336044 - nodes in this community are weakly interconnected._
- **Should `server.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07560975609756097 - nodes in this community are weakly interconnected._
- **Should `SectorsTab.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09219858156028368 - nodes in this community are weakly interconnected._