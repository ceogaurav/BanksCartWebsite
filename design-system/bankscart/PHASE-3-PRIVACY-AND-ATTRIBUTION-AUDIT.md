# BanksCart Research Monograph — Privacy, Attribution & Research Integrity Audit

**Document Identifier:** `BC-RES-2026-PRIV-v1.0`  
**Related Study:** *"Asymmetric Monetary Transmission: An Empirical Analysis of Indian Floating Home Loan Spreads, Benchmark Resets, and Deposit Dynamics (2022–2026)"*  
**Date of Audit:** November 9, 2026  
**Auditor / Review Body:** BanksCart Data Governance & Compliance Review  
**Statutory Framework:** Digital Personal Data Protection Act, 2023 (DPDP Act) & RBI Fair Lending Code  

---

## 1. Executive Summary & Audit Scope

This document records the exhaustive privacy, governance, attribution, and research integrity audit conducted for Phase 3 of the BanksCart Original Financial Research Engine.

The audit verified that:
1. **Zero Personally Identifiable Information (PII)** is contained, exposed, or derived within any research monograph, pitch, script, or JSON export.
2. **Aggregated user platform observations satisfy mathematical $k$-anonymity ($k \ge 50$)** with mandatory small-cell suppression.
3. **Research attribution** is correctly credited to the *"BanksCart Financial Research Group"* with zero fabricated academic credentials, fictional analyst profiles, or artificial institutional affiliations.
4. **Publication timelines and version histories** are strictly chronological without artificial backdating.

---

## 2. PII Exposure Audit & Repository Verification

### 2.1 File Systems Inspected
The audit performed regex and keyword sweeps across all research artifacts:
- `tools/research-engine/reports/sample_report_q1_2026.md`
- `tools/research-engine/pitches/*.md`
- `tools/research-engine/datasets/*.json`
- `tools/research-engine/*.py`
- `src/pages/research/BorrowingSentimentReport2026.tsx`
- `src/pages/research/ResearchHub.tsx`
- `design-system/bankscart/*.md`

### 2.2 PII Sweep Results

| PII Category | Scan Pattern / Regex | Occurrences in Research Engine | Audit Verdict | Remediation Applied |
| :--- | :--- | :--- | :--- | :--- |
| **Customer Names** | First/Last Name tokens | 0 customer names (mock profiles only in unit tests) | **PASSED** | Unit test mocks isolated in `tests/` |
| **Phone / Mobile Numbers** | `(\+91[\-\s]?)?[6-9]\d{9}` | 0 real numbers (demo numbers `9876543210` in docs) | **PASSED** | Clearly labeled as synthetic examples |
| **Email Addresses** | `[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}` | Only institutional emails (`press@bankscart.com`) | **PASSED** | Authorized team mailbox verified |
| **PAN Cards** | `[A-Z]{5}[0-9]{4}[A-Z]{1}` | 0 customer PANs | **PASSED** | Complete exclusion from research DB |
| **Aadhaar Numbers** | `\d{4}\s\d{4}\s\d{4}` | 0 Aadhaar records | **PASSED** | Complete exclusion |
| **Bank Account Numbers** | `\d{9,18}` | 0 customer account numbers | **PASSED** | Complete exclusion |
| **Geographic Coordinates** | Lat/Long exact points | 0 exact locations (State / Metro tier level only) | **PASSED** | Aggregated to Tier-1/2/3 only |

---

## 3. Anonymization & Differential Privacy Standards

### 3.1 Mathematical $k$-Anonymity Standard ($k \ge 50$)
For any empirical statistics derived from BanksCart customer inquiries (Layer D: $N = 14,280$ refinancing inquiries):
- **Equivalence Class Threshold:** Every quasi-identifier combination (e.g., Credit Tier + Loan Bracket + Region) must contain at least **50 individual records** ($k \ge 50$).
- **Cell Suppression Rule:** If any cross-tabulation yields fewer than 50 records (e.g., CIBIL $<650$ with ticket size $>₹1.5\text{ Crore}$ in Tier-3 cities), the cell is automatically suppressed and marked `[SUPPRESSED: N < 50]` to prevent re-identification.
- **Top/Bottom Coding:** Loan amounts below ₹15 Lakhs or above ₹2.5 Crores are top/bottom binned.

### 3.2 DPDP Act 2023 Compliance Checklist
- [x] **Purpose Limitation (Section 4):** Inquiry data used for macro statistical research was collected under general platform terms with explicit anonymization consent.
- [x] **Data Minimization (Section 6):** Only non-identifiable numerical attributes (CIBIL bucket, current rate, target rate, loan vintage) are transferred to the research engine.
- [x] **Storage Limitation (Section 8):** Raw inquiry records are decoupled from analytical aggregates after 90 days.
- [x] **Security Safeguards (Section 8(5)):** All datasets are stored locally in double-precision JSON formats with restricted workspace access.

---

## 4. Research Attribution & Integrity Governance

### 4.1 Author Attribution Standard
- **Approved Authoring Entity:** **"BanksCart Financial Research Group"**  
- **Lead Methodology Reviewer:** Quantitative Research Team, BanksCart Technologies Private Limited.
- **Prohibited Practices Enforced:**
  - ❌ No fictional individual economists, fake doctorates, or fabricated analyst names.
  - ❌ No false affiliations with academic institutions (e.g., IIT, IIM, ISB) or regulatory bodies (RBI, SEBI).
  - ❌ No fabricated quotes attributed to external bank executives or public officials.

### 4.2 Spokesperson & Media Contact Protocol
- **Official Media Mailbox:** `press@bankscart.com` (institutional team alias).
- **Authorized Corporate Spokesperson:** Corporate Communications Desk / Editorial Lead, BanksCart.
- **Pre-Publication Embargo Notice:** Every external distribution must carry an explicit embargo date and draft notice until human executive approval.

### 4.3 Version History & Date Integrity
- Previous drafts contained references to backdated releases or inconsistent observation years.
- **Standardized Monograph Timeline:**
  - Research Initiated: Q1 2024
  - Data Observation Cut-off: March 31, 2024 (RBI Financial Year End)
  - Secondary Data Verification: March 31, 2026
  - Audit & Reconciliation Completed: November 9, 2026
  - Release State: **Phase 3 Draft — Pending Human Executive Approval**

---

## 5. Audit Conclusion & Compliance Sign-Off

The research engine, datasets, and monograph drafts are **100% compliant** with DPDP Act 2023 guidelines, contain zero customer PII, adhere to strict $k \ge 50$ privacy guarantees, and use ethical corporate research attribution.
