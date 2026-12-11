# BanksCart Research Engine — Phase 3 Comprehensive Changelog

**Document Identifier:** `BC-RES-2026-CHG-v1.0`  
**Related Study:** *"Asymmetric Monetary Transmission: An Empirical Analysis of Indian Floating Home Loan Spreads, Benchmark Resets, and Deposit Dynamics (2022–2026)"*  
**Effective Audit Date:** November 9, 2026  
**Changelog Custodian:** BanksCart Research Integrity Desk  

---

## 1. Audit Trail Preservation Policy

In accordance with Phase 3 non-negotiable rules:
- **No historical documents or earlier audit files were deleted or destructively altered.**
- Historical files (`sample_report_q1_2026.md`, `FLAGSHIP-REPORT-AUDIT.md`, `RESEARCH-CLAIM-REGISTER.md`) are preserved intact as historical baseline artifacts.
- All Phase 3 forensic reconciliations, corrected models, and verified deliverables are recorded in dedicated `PHASE-3-*` documents and tracked herein.

---

## 2. Exhaustive Log of Technical Revisions and Mathematical Corrections

### Change 1: Correction of Fixed-Payment Tenure Extension (313 Months $\to$ 318 Months)
- **Previous Claim / Value:** 313 months (+73 months extension) on a ₹50L loan at 9.45% under fixed ₹42,917.65 payment.
- **Root Cause of Defect:** Previous draft employed an approximate linear interpolation heuristic that failed to compound monthly reducing balances accurately in the tail of the amortization curve.
- **Forensic Correction:** Recomputed using exact closed-form analytical formula $n = -\ln(1 - P\cdot r/E) / \ln(1+r)$ and discrete month-by-month cash flow simulation in `amortization_engine.py`.
- **Verified Value:** Exactly **318.00 months (+78 months / 6.50 years)**. Additional cumulative interest is **₹33,47,400.18** (total interest: ₹86,47,635.73; Month 240 unpaid principal balance: ₹24,94,033.65; final Month 318 partial payment: ₹42,741.27). Earlier preliminary draft figures of ₹28,45,677.29 and ₹81,45,913.09 were identified and eradicated.
- **Files Updated:** `PHASE-3-AMORTIZATION-RECONCILIATION.md`, `PHASE-3-FINAL-MONOGRAPH.md`, `pitch_01_et_bfsi.txt`, `pitch_05_moneycontrol.txt`.

---

### Change 2: Separation of One-Extra-EMI Paydown Strategies (A vs. B)
- **Previous Claim / Value:** Conflated annual lump sum (Month 12) and monthly 1/12th installment additions as yielding identical savings (41 months / ₹11,18,243).
- **Root Cause of Defect:** Failure to account for intra-year compound interest savings when principal is prepaid monthly versus annually.
- **Forensic Correction:** Built two distinct simulation algorithms in `amortization_engine.py`:
  - *Strategy A (Annual 13th EMI in Month 12):* Amortizes in **199 months** (saves 41 months, ₹11,18,242.64 interest).
  - *Strategy B (Monthly 1/12th addition = ₹3,576.47/mo):* Amortizes in **197 months** (saves 43 months, ₹11,83,952.18 interest).
  - Demonstrates that Strategy B provides an additional ₹65,709.54 and 2 months of tenure reduction due to continuous principal abatement.
- **Files Updated:** `PHASE-3-AMORTIZATION-RECONCILIATION.md`, `PHASE-3-FINAL-MONOGRAPH.md`, `pitch_02_mint_money.txt`.

---

### Change 3: Reconciliation of RBI March 2024 Banking Data (PR-57796 vs. Interim Drafts)
- **Previous Claim / Value:** Fresh term deposit rate was reported as 6.47% (+243 bps); Fresh loan WALR was reported as 9.36%.
- **Root Cause of Defect:** Previous drafts used preliminary December 2023 interim numbers instead of the finalized full-year RBI Press Release dated April 30, 2024 (`prid=57796`).
- **Forensic Correction:** Re-anchored to official RBI Press Release PR-57796:
  - Fresh Deposit WADTDR: **6.62%** (Change from April 2022: **+258 bps**, reflecting 103.2% transmission).
  - Outstanding Deposit WADTDR: **6.88%** (Change: **+185 bps**).
  - Fresh Loan WALR: **9.37%** (Change: **+186 bps**).
  - Outstanding Loan WALR: **9.85%** (Change: **+128 bps**).
- **Files Updated:** `PHASE-3-RBI-SOURCE-LEDGER.md`, `PHASE-3-FINAL-CLAIM-REGISTER.md`, `PHASE-3-FINAL-MONOGRAPH.md`, `pitch_01_et_bfsi.txt`, `pitch_03_financial_express.txt`.

---

### Change 4: Repo Rate Chronology & Transmission Clarification
- **Previous Claim / Value:** Implied that the 250 bps policy rate hikes were distributed continuously through March 2024.
- **Root Cause of Defect:** Unclear wording conflating the observation window (April 2022 to March 2024) with the monetary action window.
- **Forensic Correction:** Clarified that the **+250 bps repo hike was completed between May 4, 2022 and February 8, 2023** (a 10-month tightening phase). The subsequent 13 months through March 2024 constituted a policy rate plateau, during which transmission into deposit liabilities and bank margins matured.
- **Files Updated:** `PHASE-3-RBI-SOURCE-LEDGER.md`, `PHASE-3-FINAL-MONOGRAPH.md`.

---

### Change 5: Regulatory Boundary Correction (EBLR vs. HFC / NBFC)
- **Previous Claim / Value:** Implied that all floating home loans across banks, HFCs, and NBFCs were subject to the RBI's mandatory repo linkage.
- **Root Cause of Defect:** Overgeneralization of RBI Circular `DBR.DIR.BC.No.14/08.12.001/2019-20`.
- **Forensic Correction:** Explicitly clarified that:
  - EBLR is mandatory **only for Scheduled Commercial Banks** (excluding RRBs) for retail/SME loans sanctioned from October 1, 2019.
  - Housing Finance Companies (HFCs) and NBFCs are **exempt from EBLR** and price loans off internal Prime Lending Rates (PLR/RPLR).
  - Pre-2019 bank loans remain on MCLR or Base Rate unless contractually switched.
- **Files Updated:** `PHASE-3-METHODOLOGY-AND-DATA-SCOPE.md`, `PHASE-3-FINAL-MONOGRAPH.md`.

---

### Change 6: Reclassification of the 110-bps Lender Spread Claim
- **Previous Claim / Value:** Claimed that a 110 bps spread (8.35% vs 9.45%) was an empirically established market-wide prime borrower dispersion statistic.
- **Root Cause of Defect:** Compared an ultra-prime promotional card floor for salaried borrowers with CIBIL $\ge 800$ and LTV $\le 75\%$ against a standard private/NBFC tier or non-salaried card rate without identical eligibility criteria.
- **Forensic Correction:**
  - Removed from the Executive Summary as an empirical market-wide dispersion finding.
  - Reclassified strictly as an **"Illustrative Comparative Amortization Scenario"** contrasting an ultra-prime borrower against a standard card tier.
- **Files Updated:** `PHASE-3-FINAL-CLAIM-REGISTER.md`, `PHASE-3-METHODOLOGY-AND-DATA-SCOPE.md`, `PHASE-3-FINAL-MONOGRAPH.md`.

---

### Change 7: Privacy, DPDP Act 2023 & Attribution Governance
- **Previous State:** Informal attribution to individual pseudonyms; unspecified sample privacy standards.
- **Forensic Correction:**
  - Standardized attribution to **"BanksCart Financial Research Group"**.
  - Established formal **$k \ge 50$ mathematical anonymity threshold** with cell suppression for platform inquiry cohorts ($N = 14,280$).
  - Verified 100% zero PII in all scripts, datasets, and markdown reports.
- **Files Created/Updated:** `PHASE-3-PRIVACY-AND-ATTRIBUTION-AUDIT.md`, `PHASE-3-FINAL-MONOGRAPH.md`.

---

### Change 8: Journalist Pitch Gate Enforcement
- **Previous State:** Pitches contained unverified numbers and lacked explicit hold banners.
- **Forensic Correction:**
  - Standardized all 5 pitch files with reconciled numbers (78m tenure extension, +258 bps deposit rate, etc.).
  - Added explicit header: `STATUS: DRAFT / NOT APPROVED FOR SENDING — STRICTLY ON HOLD PENDING EXECUTIVE AUTHORIZATION`.
  - Standardized media contact to `press@bankscart.com`.
- **Files Updated:** All 5 pitch files in `tools/research-engine/pitches/`, `PHASE-3-JOURNALIST-PITCH-REVIEW.md`.

---

## 3. Summary of Phase 3 Deliverables Created

| Deliverable File Path | Document Purpose | Status |
| :--- | :--- | :--- |
| `design-system/bankscart/PHASE-3-FINAL-CLAIM-REGISTER.md` | Master 20-claim forensic ledger with mutually exclusive statuses | **COMPLETED** |
| `design-system/bankscart/PHASE-3-RBI-SOURCE-LEDGER.md` | Complete RBI DBIE & Press Release monthly time series | **COMPLETED** |
| `design-system/bankscart/PHASE-3-AMORTIZATION-RECONCILIATION.md` | Double-precision mathematical proofs and table exports | **COMPLETED** |
| `design-system/bankscart/PHASE-3-METHODOLOGY-AND-DATA-SCOPE.md` | 4-layer data separation and statutory EBLR/MCLR framework | **COMPLETED** |
| `design-system/bankscart/PHASE-3-PRIVACY-AND-ATTRIBUTION-AUDIT.md` | PII sweep, $k \ge 50$ proof, DPDP Act compliance, attribution | **COMPLETED** |
| `design-system/bankscart/PHASE-3-FINAL-MONOGRAPH.md` | Full 12-section rewritten, reconciled research monograph | **COMPLETED** |
| `design-system/bankscart/PHASE-3-JOURNALIST-PITCH-REVIEW.md` | Pitch audit, reconciled math, and strict hold enforcement | **COMPLETED** |
| `design-system/bankscart/PHASE-3-TEST-AND-VALIDATION-REPORT.md` | Comprehensive automated test execution and results ledger | **COMPLETED** |
| `design-system/bankscart/PHASE-3-CHANGELOG.md` | Full audit trail of revisions, corrections, and rationale | **COMPLETED** |
