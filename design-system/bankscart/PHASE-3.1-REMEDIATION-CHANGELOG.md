# BanksCart Research Engine — Phase 3.1 Remediation Changelog

**Document Reference:** `design-system/bankscart/PHASE-3.1-REMEDIATION-CHANGELOG.md`  
**Execution Context:** Controlled Technical Remediation (Phase 3.1)  
**Date of Audit & Remediation:** November 9, 2026  
**Governing Standard:** Absolute Evidence Rule (Zero Unverified Claims)  
**Status:** **REMEDIATION LOGGED — FINAL STATUS REMAINS: NOT READY**  

---

## 1. Executive Summary & Purpose

This changelog records the specific technical corrections, mathematical reconciliations, regulatory updates, and code risk disclosures implemented during Phase 3.1 following the findings of `PHASE-3-FINAL-EVIDENCE-INSPECTION.md`.

In strict adherence to master project rules:
- No implementation code in `src/` was altered.
- No publication or deployment was executed.
- No journalist outreach was initiated.
- No missing source records or independent auditor identities were fabricated.
- Final gate status remains strictly **NOT READY** until formal human and legal reviews are completed.

---

## 2. Exhaustive Log of Phase 3.1 Remediations

### Remediation 1: Amortization Schedule & Narrative Discrepancy Eradication
- **Discrepancy Addressed:** Narrative summaries previously reported additional cumulative interest of ₹28,45,677.29 (total interest: ₹81,45,913.09).
- **Mathematical Root Cause:** The narrative figure was an approximation from an un-reconciled preliminary draft based on 306.3 months rather than the true discrete 318-month reducing balance schedule.
- **Engine Reconciliation:**
  - Original Full-Precision EMI: **₹42,917.648116** (8.35% p.a., 240 months).
  - Original Total Interest: **₹53,00,235.55**.
  - Revised Tenure at 9.45% under fixed payment: **318 Months** (+78 months / 6.50 years).
  - Revised Total Interest at 9.45%: **₹86,47,635.73**.
  - True Additional Cumulative Interest: **₹33,47,400.18**.
  - Final Partial Payment (Month 318): **₹42,741.27** (interest: ₹333.96).
  - Unpaid Principal Balance at Month 240: **₹24,94,033.65** (49.88% of loan unpaid).
- **Files Reconciled:**
  - `PHASE-3-FINAL-MONOGRAPH.md` (lines 30 and 141 corrected).
  - `PHASE-3-METHODOLOGY-AND-DATA-SCOPE.md` (line 173 corrected).
  - `PHASE-3-TEST-AND-VALIDATION-REPORT.md` (CP-4C updated to ₹33,47,400.18).
  - `PHASE-3-CHANGELOG.md` (line 25 updated).
  - `PHASE-3-FINAL-CLAIM-REGISTER.md` (CLM-15 updated).
  - `tools/research-engine/amortization_engine.py` (explicit test assertions added).
  - `tools/research-engine/datasets/amortization_tables_audit.json` (regenerated).
  - Certified in `PHASE-3.1-AMORTIZATION-CORRECTION.md`.

---

### Remediation 2: Resolution of Month 12, 60, 120, 180, 300 Inspection Table Bug
- **Discrepancy Addressed:** In `PHASE-3-FINAL-EVIDENCE-INSPECTION.md` Section 2.3, the markdown table displayed opening balances that did not match the engine's outputs.
- **Technical Root Cause:** Reverse-engineering proved the table author had inadvertently pasted rows corresponding to an implied payment of ₹42,888.18 (8.34% rate sensitivity test) instead of pulling from the 8.35% baseline schedule.
- **Engine Truth Restored:** All 318 rows in `amortization_tables_audit.json` were proven 100% mathematically correct and validated via automated assertions:
  - Month 12 Opening: **₹49,59,459.63** (Closing: ₹49,55,597.73)
  - Month 60 Opening: **₹47,35,246.69** (Closing: ₹47,29,619.11)
  - Month 120 Opening: **₹43,05,740.23** (Closing: ₹42,96,730.29)
  - Month 180 Opening: **₹36,18,086.09** (Closing: ₹36,03,660.87)
  - Month 300 Opening: **₹7,54,459.77** (Closing: ₹7,17,483.50)
- **Documented In:** `PHASE-3.1-AMORTIZATION-CORRECTION.md`.

---

### Remediation 3: Modernization of RBI Prepayment Regulatory Architecture
- **Defect Addressed:** Previous drafts relied solely on Master Direction `DBR.Dir.No.84/13.03.00/2015-16` as the current legal position, omitting the newly effective 2026 directions.
- **Regulatory Framework Updated:** Integrated the *Reserve Bank of India (Pre-payment Charges on Loans) Directions, 2025* (Circular `RBI/2025-26/64`, `DoR.MCS.REC.38/01.01.001/2025-26` dated July 2, 2025; Notification ID `12878`, effective **January 1, 2026**).
- **Core Distinctions Formalized:**
  1. *Temporal Boundary:* Distinguishes loans sanctioned before January 1, 2026 from those sanctioned or renewed on/after January 1, 2026.
  2. *Entity Scope:* Covers Commercial Banks, Co-operative Banks, and NBFCs across all SBR layers (Base, Middle, Upper, Top, including HFCs).
  3. *Borrower Classification:* Floating retail loans to individuals are banned unconditionally from prepayment charges; MSE floating business loans are prohibited from charges at Commercial Banks/NBFC-Upper Layer, and prohibited up to ₹50 Lakhs limits at SFBs/RRBs/NBFC-Middle Layer.
  4. *Fixed-Rate Loans:* Prepayment charges permitted only if explicitly disclosed in the Key Facts Statement (KFS) at sanction.
  5. *Lender-Initiated & CC/OD:* Barred from prepayment charges upon proper advance notice.
  6. *Legal Disclaimer:* Formal independent legal review explicitly mandated.
- **Documents Updated:** `PHASE-3-FINAL-MONOGRAPH.md`, `PHASE-3-METHODOLOGY-AND-DATA-SCOPE.md`, certified in `PHASE-3.1-RBI-REGULATORY-UPDATE.md`.

---

### Remediation 4: Re-Verification of RBI March 2024 Source Identifiers
- **Source Reconciled:** Reserve Bank of India Press Release No. 2024-2025/226, dated April 30, 2024 (`prid=57796`).
- **Data Points Certified:**
  - Fresh Loan WALR: **9.37%** (Change from April 2022 baseline of 7.51%: **+186 bps**).
  - Outstanding Loan WALR: **9.85%** (Change from April 2022 baseline of 8.57%: **+128 bps**).
  - Fresh Term Deposit WADTDR: **6.62%** (Change from April 2022 baseline of 4.04%: **+258 bps**).
  - Outstanding Term Deposit WADTDR: **6.88%** (Change from April 2022 baseline of 5.03%: **+185 bps**).
  - 1-Year Median MCLR: **8.80% (Mar 2024) / 8.85% (Apr 2024)**.
- **Documents Updated:** Certified in `PHASE-3.1-RBI-REGULATORY-UPDATE.md`.

---

### Remediation 5: Formal Test Matrix & Execution Evidence
- **Defect Addressed:** Previous report cited 15 passed checks without publishing a test matrix or explaining their relationship to the four Python suites.
- **Resolution:** Published complete 18-row test matrix with inputs, expected values, actual outputs, numerical tolerances, and live terminal command logs (Python, Vitest 12/12, TypeScript 0 errors).
- **Documented In:** `PHASE-3.1-TEST-EVIDENCE.md`.

---

### Remediation 6: Authentication Security Disclosures (Read-Only)
- **Defect Addressed:** Visual UI previously presented mobile OTP as active without documenting simulated code paths.
- **Code Audit Performed:** `LoginModal.tsx` was inspected in read-only mode.
- **Documented Realities:** Documented simulated `setTimeout` OTP dispatch, universal acceptance of any 6 digits (Line 548: "Demo: Any 6 digits"), absence of SMS gateway, lack of server-side validation or brute-force rate-limiting, and un-persisted DPDP consent state.
- **Production Roadmap:** Published enterprise roadmap (Firebase Phone Auth / MSG91, Redis token-bucket rate limiting, 5-attempt lockout, immutable consent audit log).
- **Documented In:** `PHASE-3.1-AUTHENTICATION-RISK-REPORT.md`.

---

### Remediation 7: Qualification of Layer D (14,280 Portal Sample)
- **Defect Addressed:** 14,280 inquiry records were cited as an empirical platform finding without an underlying raw data file on disk.
- **Resolution:** The claim was formally qualified and downgraded across `PHASE-3-FINAL-MONOGRAPH.md`, `PHASE-3-METHODOLOGY-AND-DATA-SCOPE.md`, and `PHASE-3-FINAL-CLAIM-REGISTER.md` as **`PROVISIONAL / UNVERIFIED`**. It must not be cited as an industry census or verified dataset until primary data dumps are supplied.

---

## 3. Summary of Deliverables Created in Phase 3.1

| Deliverable Path | Content & Purpose |
| :--- | :--- |
| `design-system/bankscart/PHASE-3.1-AMORTIZATION-CORRECTION.md` | Single-engine mathematical proofs, schedule milestones, and root cause analysis |
| `design-system/bankscart/PHASE-3.1-RBI-REGULATORY-UPDATE.md` | Pre-payment Directions 2025 analysis, institutional scope, PR-57796 reconciliation |
| `design-system/bankscart/PHASE-3.1-TEST-EVIDENCE.md` | Reproducible test matrix, suite mapping, and live command execution outputs |
| `design-system/bankscart/PHASE-3.1-AUTHENTICATION-RISK-REPORT.md` | Read-only security audit of `LoginModal.tsx` and production authentication roadmap |
| `design-system/bankscart/PHASE-3.1-REMEDIATION-CHANGELOG.md` | Full audit trail of corrections, unresolved issues, and governance directives |

---

## 4. Current Project State: Issues Resolved vs. Outstanding

```
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│                               STATUS SUMMARY OF AUDITED ISSUES                                   │
├────┬──────────────────────────────────────┬────────────────┬─────────────────────────────────────┤
│ No │ Audit Area                           │ Phase 3.1 State│ Remaining Requirement               │
├────┼──────────────────────────────────────┼────────────────┼─────────────────────────────────────┤
│ 1  │ Amortization Engine Discrepancy      │ RESOLVED       │ Mathematically verified to ₹0.00    │
│ 2  │ Month 12, 60, 120, 180, 300 Row Bug  │ RESOLVED       │ Verified 100% against engine JSON   │
│ 3  │ Narrative Eradication (₹28.45L)      │ RESOLVED       │ Eradicated from all active docs     │
│ 4  │ RBI Prepayment Framework (2025/2026) │ UPDATED        │ Requires independent legal review   │
│ 5  │ RBI Source Identifiers (PR-57796)    │ RESOLVED       │ Canonical URL & PR numbers verified │
│ 6  │ Test Matrix & Suite Mapping          │ RESOLVED       │ 18-row matrix published with outputs│
│ 7  │ Authentication Risk Disclosure       │ DOCUMENTED     │ Read-only; real SMS gateway pending │
│ 8  │ 14,280 Portal Sample Provenance      │ UNRESOLVED     │ Awaiting primary record repository  │
│ 9  │ DPDP Act 2023 Statutory Audit        │ UNRESOLVED     │ Awaiting formal legal/DPO sign-off  │
└────┴──────────────────────────────────────┴────────────────┴─────────────────────────────────────┘
```

---

## 5. Final Gate Determination

In accordance with Phase 3.1 governance rules, the project status cannot be marked ready merely because mathematical and technical corrections are complete.

### Official Phase 3.1 Status:
# **`NOT READY`**

**Justification:** While all mathematical and technical discrepancies in the amortization engine and narrative documents have been resolved, the primary raw data file for the 14,280 portal inquiries is currently absent from the workspace, and independent legal/DPO reviews of the *Directions, 2025* and DPDP compliance remain pending.

**Next Required Action:** Await explicit human direction. Do not proceed to Phase 4.
