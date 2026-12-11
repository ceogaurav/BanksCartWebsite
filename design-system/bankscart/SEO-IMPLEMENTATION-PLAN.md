# BanksCart – Master SEO Implementation Plan
**Document Version:** 1.0.0  
**Phase:** Website-Wide SEO Execution  
**Project:** BanksCart Financial Services  

---

## 1. Implementation Philosophy & Safety Guardrails

All modifications adhere to the 16 core rules in `AGENTS.md`:
1. **Zero Route Deletion:** Preserve all 449 route declarations and 26 redirects in `src/App.tsx`.
2. **Zero Financial Calculation Alterations:** Preserve reducing-balance EMI and tax math.
3. **No Fabricated Content:** Accurate rates, RBI-compliant marketplace disclosures, and factual data.
4. **Local Execution Only:** Zero automated remote deployment or third-party submissions without explicit user authorization.

---

## 2. Priority Action Matrix (14 Controlled Phases)

```mermaid
flowchart TD
    P1["Phase 1: Critical Technical Fixes (robots.txt, llms.txt, query strings)"] --> P2["Phase 2: Sitemap & Canonical Normalization (lowercase slugs)"]
    P2 --> P3["Phase 3: Schema.org & JSON-LD Overhaul (SEOManager.tsx, FAQ, WebApp)"]
    P3 --> P4["Phase 4: High-Value Loan & Credit Verticals (Personal, Home, Business, Cards)"]
    P4 --> P5["Phase 5: Financial Calculator SEO & Internal Linking Architecture"]
    P5 --> P6["Phase 6: Blog & Editorial E-E-A-T Enhancement"]
    P6 --> P7["Phase 7: Programmatic SEO Safeguards & Final Verification"]
```

---

### Phase 1: Critical Technical SEO Fixes
- **Target Files:** `public/robots.txt`, `public/llms.txt`
- **Actions:**
  1. Replace blanket `Disallow: /*?*` in `robots.txt` with specific tracking parameter exclusions to prevent blocking paginated or tabbed routes.
  2. Implement affirmative AI crawler policy matrix (`GPTBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`).
  3. Create standard `public/llms.txt` and `public/llms-full.txt` defining BanksCart's entity architecture, product hubs, and editorial standards.

### Phase 2: Sitemap & Canonical Normalization
- **Target Files:** `public/sitemap-blogs.xml`, `public/sitemap-index.xml`, `src/App.tsx`
- **Actions:**
  1. Standardize all 37 uppercase blog URLs in `public/sitemap-blogs.xml` to clean lowercase URLs.
  2. Add case-insensitive route normalization in `src/App.tsx` so legacy uppercase requests redirect cleanly to lowercase canonical URLs.
  3. Verify XML syntax with `scripts/sitemap_checker.py`.

### Phase 3: Structured Data & Schema.org Overhaul
- **Target Files:** `src/components/common/SEOManager.tsx`, `src/components/blogs/BlogMeta.tsx`
- **Actions:**
  1. Replace placeholder `"telephone": "+91-11-XXXXXXXX"` with verified number `"+91-11-41008900"`.
  2. Re-architect `FinancialProduct` schema to clearly delineate BanksCart as an independent marketplace/broker rather than the direct lending bank.
  3. Inject `WebApplication` schema for all 44 financial calculators.
  4. Inject `FAQPage` schema on core loan and CIBIL landing pages.
  5. Fix `BlogMeta.tsx` to use `react-helmet-async` instead of legacy Next.js `Head`.

### Phase 4: High-Value Loan & Credit Card Verticals
- **Target Files:** `src/data/seoRegistry.ts`, `src/pages/loans/*`, `src/pages/cards/*`
- **Actions:**
  1. Optimize H1/H2 hierarchy and keyword-intent targeting for:
     - Personal Loans (`/loans/personal-loan`, `/loans/personal/*`)
     - Home Loans (`/loans/home-loan`)
     - Business Loans (`/loans/business-loan`, `/business-loan/*`)
     - Credit Cards (`/cards/credit-cards`, `/cards/credit/*`)
     - Free CIBIL Score Checker (`/credit-score/check`)
  2. Ensure each vertical features transparent interest rate comparison tables, APR ranges, RBI-mandated Key Fact Statement (KFS) notices, and clear eligibility benchmarks.

### Phase 5: Financial Calculator SEO & Internal Linking Mesh
- **Target Files:** `src/pages/calculators/*`, `src/components/common/Footer.tsx`
- **Actions:**
  1. Cross-link every calculator to its corresponding loan product page and vice-versa (e.g. Home Loan EMI Calculator -> Home Loan Comparison -> SBI/HDFC Rates).
  2. Include educational "How It Works" mathematical reduction explanations on calculator pages to satisfy E-E-A-T depth standards.

### Phase 6: Editorial E-E-A-T & Author Credibility
- **Target Files:** `src/pages/AuthorBioPage.tsx`, `src/pages/EditorialPolicyPage.tsx`, `src/data/seoRegistry.ts`
- **Actions:**
  1. Standardize verified author bio schemas and ensure all editorial guides feature author bylines, last-reviewed timestamps, and methodology citations.
  2. Explicitly note independent marketplace status and zero advance borrower fee policy.

### Phase 7: Verification & Quality Assurance
- **Target Checks:**
  1. Run `python3 scripts/validate_schema.py` on modified schemas.
  2. Run `npm test` and `npx tsc --noEmit` to ensure zero code regressions.
  3. Execute Playwright automated checks on key routes.
