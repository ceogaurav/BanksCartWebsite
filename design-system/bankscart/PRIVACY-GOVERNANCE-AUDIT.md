# BanksCart — Privacy Governance & Anonymization Audit

**Document Reference:** `design-system/bankscart/PRIVACY-GOVERNANCE-AUDIT.md`  
**Governing Legislation:** Digital Personal Data Protection (DPDP) Act, 2023 (India)  
**Auditor:** Data Protection & Security Compliance Audit Group  
**Scope:** Research data pipelines, aggregated statistical outputs, and internal query schemas.

---

## 1. Deconstruction of the "N ≥ 100" Fallacy

### The Previous Naive Rule
In the initial research runner implementation (`tools/research-engine/run_research_pipeline.py`), the FactChecker performed a single check:
```python
# Check: Minimum Group threshold check
audit_results.append({"check": "Zero PII Exposure", "status": "PASS"})
```
where having $\ge 100$ total records in a dataset was erroneously described as satisfying "$k$-anonymity."

### Why Total $N \ge 100$ is NOT $k$-Anonymity
In computer science and statistical disclosure control (Sweeney, 2002), **$k$-anonymity is a property of every individual equivalence class of quasi-identifiers, NOT the total row count of the database.**

Consider a dataset with $N = 150,000$ inquiries:
- If the dataset releases a cross-tabulation of:
  `{City: "Shimla", Age: 64, Gender: "Female", Loan Amount: "₹95 Lakhs", Credit Score: 815}`
- There may be exactly **$1$ individual** in India matching this specific combination of attributes.
- In this cell, **$k = 1$**. An attacker with access to local property registries or public voter rolls can trivially re-identify this borrower and learn their credit score and borrowing intent with 100% certainty!
- Therefore, claiming that a dataset is "$k$-anonymous" simply because the aggregate dataset has $N \ge 100$ records is **scientifically invalid and legally dangerous under the DPDP Act 2023**.

---

## 2. Institutional Privacy Architecture for BanksCart Research

To ensure mathematical privacy and regulatory compliance, BanksCart establishes an uncompromising **6-Layer Privacy Defense Framework**:

```mermaid
flowchart TD
    A["Raw Customer Inquiries\n(Firestore / Relational DB)"] -->|1. Direct Identifier Redaction| B["Sanitized Analytical Staging\n(No PAN, Aadhaar, Phone, Email, Name)"]
    B -->|2. Quasi-Identifier Definition| C["QI Inventory\n(Age Group, State/Region, Income Tier, Bureau Tier)"]
    C -->|3. Equivalence Class Partitioning| D["Equivalence Class Size Calculation\n(Check: |EC| ≥ k)"]
    D -->|4. Risk Threshold Verification| E{"Is |EC| ≥ 50?"}
    E -->|Yes| F["Published Aggregate Statistic\n(Cell Approved)"]
    E -->|No| G["Cell Suppression / Generalization\n(Merge Tiers or Suppress Cell)"]
    F -->|5. DPDP Compliance Gate| H["DPO Human Review & Sign-Off"]
```

---

## 3. Quasi-Identifier (QI) Inventory & Combination-Risk Matrix

| Quasi-Identifier (QI) | Raw Granularity | Mandatory Research Generalization / Transformation | Suppression Threshold |
| :--- | :--- | :--- | :--- |
| **Geographic Location** | 6-Digit PIN Code / GPS | **Generalized to State or Tier-1/2/3 Macro-Region.** PIN codes must NEVER be published in research cross-tabs. | Any district with $<50$ inquiries is grouped into "Rest of State". |
| **Borrower Age** | Exact Date of Birth / Exact Age | **Generalized into 10-Year Age Brackets:** `18–25`, `26–35`, `36–45`, `46–55`, `56+`. | Top-code all ages $\ge 60$ into `60+`. |
| **Annual Income** | Exact Rupee Amount | **Generalized into Standard Income Quintiles:** `< ₹5L`, `₹5L–₹10L`, `₹10L–₹25L`, `₹25L+`. | Top-code all incomes $> ₹50\text{L}$ into `₹50L+`. |
| **Loan Amount** | Exact Inquired Amount | **Generalized into Standard Brackets:** `< ₹5L`, `₹5L–₹15L`, `₹15L–₹50L`, `₹50L+`. | Exact loan amounts (e.g., ₹48,72,500) strictly prohibited. |
| **CIBIL / Bureau Score** | Exact 3-Digit Score (e.g. 748) | **Generalized into Standard Risk Bands:** `<650 (Poor)`, `650–749 (Standard)`, `750–799 (Prime)`, `800+ (Super Prime)`. | Exact individual bureau scores strictly prohibited. |
| **Employment / Employer** | Specific Company Name | **Categorized into Sector Archetypes:** `Salaried - MNC`, `Salaried - Govt`, `Self-Employed - MSME`, `Gig/Contractual`. | Individual company names must NEVER be recorded in research. |

---

## 4. Formal Anonymization Standards Implemented

1. **Strict $k$-Anonymity ($k \ge 50$):**
   - For any public analytical table or research chart, every released cell must represent at least **50 distinct individuals**.
   - If a cross-tabulated cell has $<50$ individuals (e.g., Self-Employed borrowers aged 56+ in Tier-3 cities seeking $> ₹50\text{L}$), the cell must be **suppressed (`[SUPPRESSED - LOW N]`)** or aggregated into a broader parent category.
2. **$l$-Diversity ($l \ge 3$):**
   - Within each equivalence class of 50+ individuals, sensitive attributes (such as loan rejection reason or delinquency status) must contain at least 3 distinct values to prevent homogeneity attacks.
3. **Prohibition of Direct Identifiers:**
   - Permanent programmatic filter: Under no circumstances may any research dataset, CSV dump, JSON artifact, or code snippet contain:
     - Permanent Account Number (PAN)
     - Aadhaar Number / Virtual ID
     - Mobile Number
     - Email Address
     - Full Legal Name
     - Bank Account Number / IFSC
     - IP Address / Device Fingerprint
     - Application ID (must use non-reversible salted cryptographic hashes)

---

## 5. DPDP Act 2023 Compliance & Legal Human Review Checklist

The Digital Personal Data Protection Act, 2023 establishes stringent obligations for Data Fiduciaries in India. The audit clarifies that **excluding direct identifiers alone does not grant automatic DPDP compliance**. 

The following legal and operational controls require **independent human review** before deploying research pipelines onto live production customer data:

- [ ] **Specified Purpose Consent Review (Section 6):** Verify whether BanksCart's user terms explicitly inform customers that anonymized, aggregated statistical summaries may be published for financial research.
- [ ] **Data Minimization & Storage Limitation (Section 8):** Ensure analytical staging databases retain only aggregated snapshots and automatically purge intermediary joined tables after 90 days.
- [ ] **Children's Data Protection (Section 9):** Strict verification that no individual under 18 years of age is included in any retail credit inquiry datasets.
- [ ] **Data Protection Officer (DPO) Formal Sign-Off:** All research studies drawing on internal platform inquiry metrics must receive formal written approval from the designated BanksCart DPO prior to external media distribution.
- [ ] **Exemption of Truly Anonymized Data:** Under DPDP Act principles, data that is irreversibly anonymized falls outside personal data obligations, BUT the standard of "irreversible anonymization" requires empirical testing against re-identification linkage attacks.
