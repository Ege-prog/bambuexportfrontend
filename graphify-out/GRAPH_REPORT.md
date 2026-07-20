# Graph Report - frontend  (2026-07-20)

## Corpus Check
- 55 files · ~210,069 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 319 nodes · 487 edges · 17 communities (14 shown, 3 thin omitted)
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
- Products.tsx
- seed.ts
- contact.ts
- Run and deploy your AI Studio app
- main.tsx
- generate-seo.mjs

## God Nodes (most connected - your core abstractions)
1. `Language` - 29 edges
2. `t()` - 20 edges
3. `adminFetch()` - 15 edges
4. `compilerOptions` - 15 edges
5. `useToast()` - 12 edges
6. `Architecture` - 9 edges
7. `scripts` - 8 edges
8. `Product` - 8 edges
9. `SubmissionsTab()` - 7 edges
10. `useDebouncedValue()` - 7 edges

## Surprising Connections (you probably didn't know these)
- `AboutProps` --references--> `Language`  [EXTRACTED]
  frontend/src/components/About.tsx → frontend/src/types.ts
- `BackToTopProps` --references--> `Language`  [EXTRACTED]
  frontend/src/components/BackToTop.tsx → frontend/src/types.ts
- `AdminLogin()` --calls--> `t()`  [EXTRACTED]
  frontend/src/components/admin/AdminLogin.tsx → frontend/src/lib/adminTranslations.ts
- `ContactProps` --references--> `Language`  [EXTRACTED]
  frontend/src/components/Contact.tsx → frontend/src/types.ts
- `GlobalTradeNetworkProps` --references--> `Language`  [EXTRACTED]
  frontend/src/components/GlobalTradeNetwork.tsx → frontend/src/types.ts

## Import Cycles
- None detected.

## Communities (17 total, 3 thin omitted)

### Community 0 - "Language"
Cohesion: 0.06
Nodes (37): About, App(), Contact, getPageFromPath(), Products, BackToTop(), BackToTopProps, ContactProps (+29 more)

### Community 1 - "server.ts"
Cohesion: 0.06
Nodes (26): globalForPrisma, getClient(), sendContactNotification(), AdminPayload, Express, Request, requireAdmin(), router (+18 more)

### Community 2 - "SectorsTab.tsx"
Cohesion: 0.07
Nodes (45): CategoriesTab(), Category, CategoryModal(), CatsPage, FormState, ImageUploader(), ModalShell(), Props (+37 more)

### Community 3 - "dependencies"
Cohesion: 0.06
Nodes (35): bcryptjs, dotenv, express, @google/genai, jsonwebtoken, lucide-react, motion, multer (+27 more)

### Community 4 - "devDependencies"
Cohesion: 0.08
Nodes (24): autoprefixer, esbuild, vite, devDependencies, autoprefixer, esbuild, tailwindcss, tsx (+16 more)

### Community 5 - "SubmissionsTab.tsx"
Cohesion: 0.14
Nodes (16): AdminApp(), AdminInfo, AdminDashboard(), Props, Tab, TABS, AdminLogin(), Props (+8 more)

### Community 6 - "compilerOptions"
Cohesion: 0.11
Nodes (18): DOM, DOM.Iterable, ES2022, compilerOptions, allowImportingTsExtensions, allowJs, experimentalDecorators, isolatedModules (+10 more)

### Community 7 - "Architecture"
Cohesion: 0.14
Nodes (12): Admin authentication, Architecture, Commands, Database, Environment, graphify, Image uploads, Public site data flow (+4 more)

### Community 8 - "package.json"
Cohesion: 0.13
Nodes (14): name, prisma, seed, private, scripts, build, clean, dev (+6 more)

### Community 10 - "seed.ts"
Cohesion: 0.25
Nodes (6): adapter, CATEGORIES, db, P, PRODUCTS, SECTORS

### Community 11 - "contact.ts"
Cohesion: 0.18
Nodes (9): AboutProps, bentoLeftVariants, bentoRightVariants, coreValueCardVariants, coreValuesContainerVariants, trustCardVariants, trustContainerVariants, certificates (+1 more)

### Community 16 - "generate-seo.mjs"
Cohesion: 0.50
Nodes (3): publicDir, robotsLines, sitemapPath

## Knowledge Gaps
- **145 isolated node(s):** `name`, `private`, `version`, `type`, `predev` (+140 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Language` connect `SubmissionsTab.tsx` to `Language`, `SectorsTab.tsx`, `contact.ts`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `package.json`, `devDependencies`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `devDependencies` to `package.json`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _145 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Language` be split into smaller, more focused modules?**
  _Cohesion score 0.06352941176470588 - nodes in this community are weakly interconnected._
- **Should `server.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06377551020408163 - nodes in this community are weakly interconnected._
- **Should `SectorsTab.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07474747474747474 - nodes in this community are weakly interconnected._