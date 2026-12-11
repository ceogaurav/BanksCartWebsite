# BanksCart – Prioritized Technical SEO & Code-Fix Action Plan

**Plan Version:** 1.0.0  
**Target Platform:** `https://www.bankscart.com`  
**Execution Context:** `bankscart-loan-platform`  
**Governance:** Strict compliance with `AGENTS.md` and `design-system/bankscart/MASTER.md`

---

## 1. Action Matrix Overview

| Priority | Task ID | Action Title | Target Files | Impact | Effort | Confidence |
| :---: | :--- | :--- | :--- | :--- | :---: | :---: |
| **P0** | `ACT-01` | Optimize ATF Hero Rendering for Mobile LCP ($2.7\text{s} \to <1.8\text{s}$) | `src/components/loans/HomeLoanHero.jsx` | Critical CWV | Low | **High (99%)** |
| **P0** | `ACT-02` | Consolidate `/loans/home` $\to$ `/loans/home-loan` via 301 Redirect | `src/App.tsx`, `vercel.json` | High Indexing | Low | **High (100%)** |
| **P0** | `ACT-03` | Remap Internal Links to Canonical `/loans/home-loan` | `src/components/common/Header.tsx`, `SitemapPage.tsx`, `AuthorBioPage.tsx`, `PersonalLoanOverviewPage.tsx`, `public/404.html` | High SEO | Low | **High (100%)** |
| **P0** | `ACT-04` | Enforce Strict Canonical Normalization in `SEOManager` | `src/components/common/SEOManager.tsx` | High SEO | Low | **High (100%)** |
| **P1** | `ACT-05` | Prune 84+ Defunct Bank URLs & Duplicate Routes from Sitemaps | `public/sitemap-loans.xml`, `sitemap-cards.xml`, `sitemap-banking.xml` | Crawl Budget | Medium | **High (95%)** |
| **P1** | `ACT-06` | Eliminate Sitemap Redirect Warning in `robots.txt` | `public/robots.txt` | Search Hygiene | Low | **High (100%)** |
| **P2** | `ACT-07` | Enrich Top Programmatic Personal Loan Templates | `src/pages/cibil/DynamicPersonalLoanPage.tsx`, `loanPageData.ts` | Indexation | Medium | **Medium (85%)** |
| **P2** | `ACT-08` | Resolve 44 404s & 4 Soft 404s via Fallback Routing | `src/App.tsx`, `NotFoundPage.tsx` | User Experience | Medium | **High (90%)** |
| **P3** | `ACT-09` | LLM Knowledge Manifest (`llms.txt`) & GEO Schema Expansion | `public/llms.txt`, `src/data/seoRegistry.ts` | AI Visibility | Medium | **High (90%)** |

---

## 2. Phase 1: P0 Critical Remediation (Immediate / 24–48 Hours)

### Task `ACT-01`: Fix Mobile LCP Above-the-Fold Animation Bottleneck
- **Problem:** Framer Motion sets `initial={{ opacity: 0 }}` with a 200ms delay and 700ms duration on the `<h1>` element, causing mobile LCP to hit 2.7s in Google Search Console.
- **File:** `src/components/loans/HomeLoanHero.jsx`
- **Solution:** 
  1. Remove `initial={{ opacity: 0 }}` from the container `<section>` and critical `<h1>` heading.
  2. Render the `<h1>` with immediate full opacity and crisp native CSS typography.
  3. Ensure background ambient blobs are decorative (`pointer-events-none`) and non-render-blocking.
- **Verification:** Run `npm test` and verify that the heading mounts immediately without opacity latency.

### Task `ACT-02`: Consolidate `/loans/home` $\to$ `/loans/home-loan` Route & 301 Permanent Redirect
- **Problem:** `/loans/home` and `/loans/home-loan` both render `<HomeLoanPage />`, while `HomeLoanPage.jsx` sets canonical to `/loans/home-loan`. Google flags duplicate URL and alternative page with canonical.
- **Files:** `src/App.tsx`, `vercel.json`
- **Solution:**
  1. In `src/App.tsx`: Replace `<Route path="/loans/home" element={<HomeLoanPage ... />} />` with `<Route path="/loans/home" element={<Navigate to="/loans/home-loan" replace />} />`.
  2. In `vercel.json`: Add permanent 301 redirect rule:
     ```json
     {
       "source": "/loans/home",
       "destination": "/loans/home-loan",
       "permanent": true
     }
     ```
- **Verification:** Visiting `/loans/home` redirects cleanly to `/loans/home-loan` with HTTP 301 status on edge.

### Task `ACT-03`: Update Internal Links to Canonical `/loans/home-loan`
- **Problem:** Global header navigation, sitemap page, 404 page, and loan cross-links contain legacy links to `/loans/home`, creating unnecessary redirect hops.
- **Files:**
  - `src/components/common/Header.tsx` (Line 446)
  - `src/pages/SitemapPage.tsx` (Line 21)
  - `src/pages/PersonalLoanOverviewPage.tsx` (Line 1406)
  - `src/pages/AuthorBioPage.tsx` (Line 247)
  - `public/404.html` (Line 140)
- **Solution:** Update all link hrefs from `/loans/home` to `/loans/home-loan`.
- **Verification:** Global search for `"/loans/home"` returns zero outdated internal link anchors.

### Task `ACT-04`: Enforce Strict Canonical Normalization in `SEOManager`
- **Problem:** `SEOManager.tsx` handles canonical rewrites for `/blogs/` and `/about`, but lacks explicit alias mapping for `/loans/home`.
- **File:** `src/components/common/SEOManager.tsx`
- **Solution:** Add normalization rule:
  ```typescript
  if (canonicalPath === '/loans/home') {
    canonicalPath = '/loans/home-loan';
  }
  ```
- **Verification:** Inspect `<link rel="canonical">` output to confirm single source of truth.

---

## 3. Phase 2: P1 High Priority (3–7 Days)

### Task `ACT-05`: Prune 84+ Defunct Bank URLs & Duplicate Routes from Sitemaps
- **Problem:** Sitemaps contain 84+ URLs for banks merged in 2020 (Allahabad Bank, Andhra Bank, Corporation Bank), driving 226 "Discovered – currently not indexed" entries. Sitemaps also include duplicate `/loans/home`.
- **Files:**
  - `public/sitemap-loans.xml`
  - `public/sitemap-cards.xml`
  - `public/sitemap-banking.xml`
- **Solution:**
  1. Remove `<loc>https://www.bankscart.com/loans/home</loc>` from `sitemap-loans.xml`.
  2. Remove all `<loc>` blocks referencing `allahabad-bank`, `andhra-bank`, and `corporation-bank`.
  3. Validate XML structure with standard XML parser.
- **Verification:** Run XML validation script; confirm zero defunct bank tags remain.

### Task `ACT-06`: Eliminate Sitemap Redirect Warning in `robots.txt`
- **Problem:** `robots.txt` references `/sitemap_index.xml` which 301 redirects to `/sitemap.xml`.
- **File:** `public/robots.txt`
- **Solution:** Clean lines 70–72 so only the canonical index is declared:
  ```txt
  Sitemap: https://www.bankscart.com/sitemap.xml
  ```
- **Verification:** Request `robots.txt` and confirm clean, non-redirected sitemap reference.

---

## 4. Phase 3: P2 Medium Priority (7–14 Days)

### Task `ACT-07`: Enrich Programmatic Personal Loan Templates
- **Problem:** 202 URLs in `bankscart-7` are "Crawled – currently not indexed" due to repeating identical editorial text blocks across programmatic sub-types (`medical-loan`, `senior-citizens`, `short-term-loan`).
- **Files:** `src/pages/cibil/DynamicPersonalLoanPage.tsx`, `src/data/loanPageData.ts`
- **Solution:**
  1. Introduce unique editorial content hooks per loan sub-category (e.g., eligibility requirements specific to medical emergencies vs senior citizen pensions).
  2. Add tailored FAQ schemas per category.
  3. Add distinct borrower qualification matrices.
- **Verification:** GSC URL Inspection of remediated pages shows distinct rendered content and passes quality gates.

### Task `ACT-08`: Soft 404 & Dead URL Fallback Routing
- **Problem:** 44 404 errors and 4 soft 404 errors in GSC.
- **Files:** `src/App.tsx`, `src/pages/NotFoundPage.tsx`
- **Solution:**
  1. Ensure all missing or deprecated routes return standard 404 status.
  2. Add smart recommendation tiles on `NotFoundPage.tsx` pointing users to active loan categories.
- **Verification:** Test legacy URLs and confirm proper status codes.

---

## 5. Phase 4: P3 Strategic Optimization (14–30 Days)

### Task `ACT-09`: AI Engine Optimization (GEO/AEO) & Structured Data Graphs
- **Objective:** Maximize visibility across AI answer engines (Perplexity, ChatGPT, ClaudeBot, Google AI Overviews).
- **Files:** `public/llms.txt`, `public/llms-full.txt`, `src/components/common/SEOManager.tsx`
- **Actions:**
  1. Maintain updated APR interest rate benchmarks and regulatory compliance notes in `llms.txt`.
  2. Connect nested JSON-LD schema graphs (`FinancialProduct` $\to$ `provider: FinancialService` $\to$ `areaServed: IN`).
  3. Establish continuous CWV field data tracking via Google Chrome UX Report (CrUX) API.

---

## 6. Verification & Safety Protocol

Before and after applying any code change:
1. Run `npx tsc --noEmit` to ensure 100% TypeScript compilation without regressions.
2. Run `npm test` to verify Vitest test suites pass.
3. Verify responsive layout, touch targets ($\ge 48\text{px}$), and contrast ratios conform to `MASTER.md`.
