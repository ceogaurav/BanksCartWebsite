# BanksCart – Research Quality & Verification Checklist
**Version:** 1.0.0  
**Effective Date:** November 9, 2026  
**Auditor:** Autonomous Digital PR & Financial Research Engine  
**Project:** BanksCart (`https://www.bankscart.com`)

---

## The 10-Point Mandatory Research Quality Gate

Every research report, data release, press pitch, or statistical claim must pass all 10 verification gates before receiving approval for publication or journalist outreach.

```mermaid
flowchart TD
    G1["1. Primary Source Verification"] --> G2["2. Zero Fabricated Samples"]
    G2 --> G3["3. Mathematical Reproducibility"]
    G3 --> G4["4. DPDP Act Privacy Audit"]
    G4 --> G5["5. Statistical Significance (N ≥ 100)"]
    G5 --> G6["6. Real Analyst Attribution"]
    G6 --> G7["7. Transparent Limitations Disclosure"]
    G7 --> G8["8. Non-Lender Regulatory Disclosure"]
    G8 --> G9["9. Valid Structured Schema (Report/Dataset)"]
    G9 --> G10["10. Explicit Human Lead Approval"]
    G10 --> PASS["✅ APPROVED FOR PUBLICATION & OUTREACH"]
```

---

### Verification Gate Matrix

| # | Verification Gate | Audit Question | Requirement for Pass | Status Check |
| :-: | :--- | :--- | :--- | :---: |
| **1** | **Primary Source Verification** | Are all external statistics attributed to verifiable regulatory authorities (RBI, NPCI, MOSPI, SEBI, CICs)? | Exact source URL, table number, and publication timestamp must be recorded in research dossier. | Required |
| **2** | **Zero Fabricated Samples** | Does the report claim sample sizes or survey numbers that do not exist in an actual data dump? | **Absolute Prohibition:** Never invent sample sizes (e.g., claiming 150,000 surveyed individuals if no raw dataset exists). | Required |
| **3** | **Mathematical Reproducibility** | Can a third-party analyst independently reproduce all EMI, spread, and CAGR calculations? | Exact mathematical formula must be documented; code script stored in `tools/research-engine/`. | Required |
| **4** | **DPDP Act 2023 Privacy Audit** | Has any customer PII (PAN, Aadhaar, Phone, Email, Name) entered the analytical dataset? | Zero PII allowed. Datasets must contain purely aggregated, k-anonymized frequency counts. | Required |
| **5** | **Statistical Significance** | Does every demographic or geographic sub-slice meet the minimum sample threshold? | Minimum group size $N \ge 100$ per demographic cell. Segments below 100 must be marked non-significant. | Required |
| **6** | **Real Analyst Attribution** | Are cited authors and spokespeople real team members with verified qualifications? | Never invent fake credentials or fictitious spokespeople. | Required |
| **7** | **Transparent Limitations** | Does the report clearly disclose its methodological boundaries and sample selection biases? | Mandatory "Limitations & Boundary Disclosures" section included in every report. | Required |
| **8** | **Non-Lender Disclosure** | Does the publication clarify that BanksCart is a digital comparison marketplace / LSP and not a bank? | Prominent statutory non-lender disclosure and CIN (`U67190DL2024PTC428910`) displayed. | Required |
| **9** | **Schema.org Validation** | Does the research landing page include valid `@type: "Report"` and `@type: "Dataset"` JSON-LD schema? | Schema validated with 0 errors via Schema.org validator; includes Creative Commons license where applicable. | Required |
| **10** | **Human Lead Approval** | Has an authorized human PR / Editorial lead reviewed the draft and signed off? | Final written or explicit conversational approval recorded before any outreach begins. | Required |

---

## Fact-Checker Sign-Off Signature Block

```text
Research Report Title: _________________________________________________
Lead Fact Checker:     _________________________________________________
Date of Audit:         ____ / ____ / 2026
Outcome:               [ ] APPROVED FOR MEDIA OUTREACH
                       [ ] REJECTED (Requires revision of specific claims)
Reason / Findings:     _________________________________________________
```
