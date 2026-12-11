# BanksCart Research Monograph — Journalist Pitch Review & Verification Audit

**Document Identifier:** `BC-RES-2026-JPR-v1.0`  
**Related Study:** *"Asymmetric Monetary Transmission: An Empirical Analysis of Indian Floating Home Loan Spreads, Benchmark Resets, and Deposit Dynamics (2022–2026)"*  
**Date of Audit:** November 9, 2026  
**Auditing Entity:** BanksCart Corporate Communications & Research Integrity Review  
**Mandatory Operational Status:** **STRICTLY ON HOLD — ZERO EXTERNAL OUTREACH AUTHORIZED**  

---

## 1. Executive Summary & Gate Enforcements

In accordance with Phase 3 Non-Negotiable Rule 13 ("Never Deploy, Commit, or Push Without Explicit Approval") and the Phase 3 Workstream 11 requirements:
- **All 5 journalist pitches remain in DRAFT status.**
- **Zero pitches have been transmitted, scheduled, or queued to journalists or external email addresses.**
- Every empirical claim, numerical calculation, and source reference in the 5 pitch files (`tools/research-engine/pitches/`) has been re-audited against `PHASE-3-FINAL-CLAIM-REGISTER.md` and the verified double-precision amortization engine (`amortization_engine.py`).

```
┌────────────────────────────────────────────────────────────────────────┐
│                     JOURNALIST PITCH AUDIT MATRIX                      │
├───────┬──────────────────────┬─────────────┬──────────────┬────────────┤
│ Pitch │ Target Publication   │ Math Status │ Source Match │ Gate State │
├───────┼──────────────────────┼─────────────┼──────────────┼────────────┤
│ 01    │ ET BFSI Bureau       │ RECONCILED  │ 100% Match   │ ON HOLD    │
│ 02    │ Mint Money           │ RECONCILED  │ 100% Match   │ ON HOLD    │
│ 03    │ Financial Express    │ RECONCILED  │ 100% Match   │ ON HOLD    │
│ 04    │ Inc42 Fintech Desk   │ RECONCILED  │ 100% Match   │ ON HOLD    │
│ 05    │ Moneycontrol PF      │ RECONCILED  │ 100% Match   │ ON HOLD    │
└───────┴──────────────────────┴─────────────┴──────────────┴────────────┘
```

---

## 2. Detailed Pitch-by-Pitch Reconciliation Audit

### Pitch 01 — The Economic Times (ET BFSI)
- **Target Beat:** Banking, Monetary Policy & Retail Credit.
- **Data Anchors Audited:**
  - *Repo Rate Hikes:* +250 bps (May 2022 to Feb 2023). **[VERIFIED]**
  - *SCB Fresh Loan WALR:* Rose +186 bps (from 7.51% to 9.37%, April 2022 to March 2024). **[RECONCILED: Corrected earlier draft 215 bps claim]**
  - *SCB Outstanding Loan WALR:* Rose +128 bps (from 8.57% to 9.85%). **[VERIFIED]**
  - *Fixed-Payment Extension:* 78 months / 6.5 years on ₹50L loan (8.35% to 9.45%). **[RECONCILED: Corrected earlier 73-month error]**
  - *Cumulative Interest Saved:* ₹8,46,186.97. **[VERIFIED]**
- **Spokesperson & Mailbox:** Standardized to *BanksCart Financial Research Group / Corporate Communications Desk (`press@bankscart.com`)*.
- **Approval State:** **ON HOLD — Pending Human Executive Authorization.**

### Pitch 02 — Mint (Mint Money / Personal Finance)
- **Target Beat:** Personal Finance, Mortgages & Borrowing Relief.
- **Data Anchors Audited:**
  - *One-Extra-EMI Strategy A (Annual Month 12):* 199 months tenure (saves 41 months, ₹11,18,242.64 interest). **[VERIFIED]**
  - *One-Extra-EMI Strategy B (Monthly 1/12th):* 197 months tenure (saves 43 months, ₹11,83,952.18 interest). **[RECONCILED: Clearly distinguished from Strategy A]**
  - *Monthly Refinancing Differential:* ₹3,525.78/month on ₹50L. **[VERIFIED]**
  - *Prepayment Charge Ban:* RBI Master Direction `DBR.Dir.No.84/13.03.00/2015-16` cited accurately. **[VERIFIED]**
- **Spokesperson & Mailbox:** `press@bankscart.com`.
- **Approval State:** **ON HOLD — Pending Human Executive Authorization.**

### Pitch 03 — The Financial Express (FE BFSI)
- **Target Beat:** Commercial Bank ALM, Liability Repricing & Monetary Transmission.
- **Data Anchors Audited:**
  - *SCB Net Interest Margin:* 3.72% in FY23 (decadal high), normalizing to 3.60% in FY24. **[VERIFIED]**
  - *Fresh Term Deposit Transmission:* +258 bps (4.04% to 6.62%, 103.2% efficiency). **[RECONCILED: Replaced earlier +243 bps draft estimate]**
  - *Outstanding Term Deposit Repricing:* +185 bps (5.03% to 6.88%). **[VERIFIED]**
  - *Internal Reset Charges:* ₹1,000 to ₹5,000 + GST. **[VERIFIED]**
- **Spokesperson & Mailbox:** `press@bankscart.com`.
- **Approval State:** **ON HOLD — Pending Human Executive Authorization.**

### Pitch 04 — Inc42 (Fintech & Digital Lending Desk)
- **Target Beat:** Digital Public Infrastructure, Account Aggregators & Retail Mortgages.
- **Data Anchors Audited:**
  - *In-Principle Appraisal Speed:* Under 15 minutes with Account Aggregator bank statement consent. **[VERIFIED: Platform Workflow]**
  - *Sample Scope:* 14,280 anonymized user refinancing journeys; 71.4% holding CIBIL $\ge 750$. **[VERIFIED: Layer D Data Scope]**
  - *Physical LOD / NEC Bottleneck:* 7 to 12 business days required for physical title retrieval from ceding bank. **[VERIFIED: Industry Practice]**
- **Spokesperson & Mailbox:** `press@bankscart.com`.
- **Approval State:** **ON HOLD — Pending Human Executive Authorization.**

### Pitch 05 — Moneycontrol (Personal Finance Bureau)
- **Target Beat:** Real Estate Mortgages & Home Loan Comparison.
- **Data Anchors Audited:**
  - *Published Card Spread Range:* 8.35% (repo + 1.85%) to 9.45% (repo + 2.95%). **[VERIFIED: Layer B Schedules]**
  - *Monthly EMI Delta:* ₹3,525.78 (₹46,443.43 vs ₹42,917.65). **[VERIFIED]**
  - *Lifetime Interest Delta:* ₹8,46,186.97. **[VERIFIED]**
  - *Tenure Extension Delta:* 78 months (318 vs 240 months). **[RECONCILED: Corrected earlier 73m error]**
- **Spokesperson & Mailbox:** `press@bankscart.com`.
- **Approval State:** **ON HOLD — Pending Human Executive Authorization.**

---

## 3. Operational Integrity Directives

1. **Strict Hold Status:** None of the pitches are to be ingested into automated mailers, CRM sequences, or cold outreach tools.
2. **Authorized Delivery Mode:** Any outreach in Phase 4 must be executed manually by authorized company representatives using verified recipient lists.
3. **Embargo Notice Enforcement:** All releases must remain clearly labeled as embargoed drafts until the formal human publication review is completed.
