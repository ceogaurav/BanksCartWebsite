# BanksCart — Phase 3.1.2 Pre-payment Legal Wording Correction

**Document Reference:** `design-system/bankscart/PHASE-3.1.2-PREPAYMENT-LEGAL-WORDING-CORRECTION.md`  
**Phase:** Phase 3.1.2 (Controlled Regulatory Text Reconciliation)  
**Date of Audit:** November 9, 2026  
**Controlling Source Document:** Reserve Bank of India (Pre-payment Charges on Loans) Directions, 2025  
**Official Reference:** Circular `RBI/2025-26/64`, `DoR.MCS.REC.38/01.01.001/2025-26`, July 2, 2025 (Effective January 1, 2026)  
**Controlling URL:** `https://www.rbi.org.in/Scripts/FS_Notification.aspx?Id=12878`  
**Status:** **AUDITED — EXACT STATUTORY WORDING RECONCILED — PENDING LEGAL OPINION**

---

> [!CAUTION]
> **Mandatory Regulatory Notice:**
> The analysis herein reflects a forensic engineering audit of the exact text of RBI Circular `RBI/2025-26/64`. **IT DOES NOT CONSTITUTE FORMAL LEGAL OPINION.** Prior to external distribution or operational implementation by partner institutions, **independent banking legal counsel must formally review and sign off** on these statutory interpretations.

---

## 1. Executive Summary & Audit Mandate

In Phase 3.1.1, the institutional coverage of the *Reserve Bank of India (Pre-payment Charges on Loans) Directions, 2025* was mapped. However, a forensic review identified six specific areas where secondary interpretations or loose paraphrasing drifted from the controlling statutory text of the gazette notification.

Phase 3.1.2 executes strict, line-by-line textual corrections to align every statement with the exact regulatory wording of the Reserve Bank of India.

---

## 2. Specific Legal Wording Corrections

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   STATUTORY WORDING RECONCILIATION AUDIT                                               │
├────┬──────────────────┬─────────────────────────────────────┬──────────────────────────────────────────────────────────┤
│ No │ Clause / Issue   │ Previous Loosely Paraphrased Text   │ Corrected Controlling Statutory Wording (RBI Exact)      │
├────┼──────────────────┼─────────────────────────────────────┼──────────────────────────────────────────────────────────┤
│ 1  │ Paragraph 6:     │ "Board-approved policy of the RE"   │ "approved policy of the RE"                              │
│    │ Policy Term      │ (Assumed Board approval required)   │ (Strict adherence to statutory wording; do not add Board)│
├────┼──────────────────┼─────────────────────────────────────┼──────────────────────────────────────────────────────────┤
│ 2  │ Paragraph 6:     │ "Pre-payment charges shall not      │ "Pre-payment charges on closure of the facility before   │
│    │ CC/OD Base       │ exceed the sanctioned limit"        │ the due date shall be levied on an amount not exceeding  │
│    │                  │ (Confused fee amount with base)     │ the sanctioned limit" (Calculation base, not fee cap)    │
├────┼──────────────────┼─────────────────────────────────────┼──────────────────────────────────────────────────────────┤
│ 3  │ Paragraph 9:     │ "Exact charge structure must be in  │ "The applicability or otherwise of pre-payment charges   │
│    │ Disclosures      │ every sanction letter, agreement,   │ shall be clearly disclosed in the sanction letter and    │
│    │                  │ and KFS"                            │ loan agreement... and also mentioned in the KFS"         │
├────┼──────────────────┼─────────────────────────────────────┼──────────────────────────────────────────────────────────┤
│ 4  │ Paragraph 5(iii):│ "Independently prohibits every      │ Applies "irrespective of the source of funds used for    │
│    │ Source of Funds  │ refusal to accept prepayment"       │ pre-payment of loans, either in part or in full, and     │
│    │                  │ (Overstated scope of paragraph)     │ without any minimum lock-in period"                      │
├────┼──────────────────┼─────────────────────────────────────┼──────────────────────────────────────────────────────────┤
│ 5  │ Paragraph 8:     │ Listed recall, acceleration, review,│ Exact text: "An RE shall not levy any charges where      │
│    │ Lender-Initiated │ restructuring as statutory examples │ pre-payment is effected at the instance of the RE."      │
│    │ Pre-payment      │                                     │ (Examples classified as illustrative, pending legal review)
├────┼──────────────────┼─────────────────────────────────────┼──────────────────────────────────────────────────────────┤
│ 6  │ Paragraph 5(ii)  │ Characterized exclusion as formal   │ Explicitly preserve three-tier statutory structure:      │
│    │ vs Paragraph 6:  │ statutory rule                      │ 5(ii)(a) listed, 5(ii)(b) listed, unlisted entities      │
│    │ LAB & NBFC-BL    │                                     │ governed by Para 6 interpretation (requires legal review)│
└────┴──────────────────┴─────────────────────────────────────┴──────────────────────────────────────────────────────────┘
```

---

## 3. Detailed Statutory Analysis

### 3.1 Paragraph 6: Approved Policy Rule & CC/OD Calculation Base
- **Exact Statutory Text:**
  > *"6. In cases other than those mentioned at paragraphs 5(i) and 5(ii) above, pre-payment charges, if any, shall be as per the **approved policy of the RE**. However, in case of term loans, pre-payment charges, if levied by the RE, shall be based on the amount being prepaid. In case of cash credit/ overdraft facilities, pre-payment charges on closure of the facility before the due date **shall be levied on an amount not exceeding the sanctioned limit**."*
- **Correction 1 ("Approved Policy" vs. "Board-Approved Policy"):**
  - The notification uses the phrase *"approved policy of the RE"*.
  - We withdraw the automatic interpolation of *"Board-approved policy"*. While corporate governance standards often vest loan pricing policies with the Board or Asset-Liability Committee (ALCO), the circular itself specifies *"approved policy of the RE"*. We do not import extra-statutory adjectives.
- **Correction 2 (CC/OD Calculation Base):**
  - Previous text erroneously stated that *"the pre-payment charge itself cannot exceed the sanctioned limit"*.
  - **Forensic Correction:** The statutory rule governs the **calculation base**, not the monetary ceiling of the fee. When a borrower closes a CC/OD facility before its contractual expiry, the bank may compute the percentage fee only upon an amount up to the sanctioned limit (not, for example, on aggregate historical drawing volume or projected future turnover).

### 3.2 Paragraph 9: Disclosure Requirements & Lawfulness of Charges
- **Exact Statutory Text:**
  > *"9. The **applicability or otherwise of pre-payment charges shall be clearly disclosed in the sanction letter and loan agreement**. Further, in case of loans and advances where Key Facts Statement (KFS) is to be provided as specified in the Reserve Bank’s circular dated April 15, 2024 on 'Key Facts Statement for Loans and Advances', the same shall also be mentioned in the KFS. No pre-payment charges which have not been disclosed as specified herein shall be charged by an RE."*
- **Correction:**
  - The text mandates that *"the applicability or otherwise of pre-payment charges shall be clearly disclosed"*. We do not state as fact that every document must necessarily reproduce the entire detailed mathematical schedule, provided applicability/terms are disclosed as required by the KFS circular.
  - Furthermore, **disclosure alone does not make a pre-payment charge lawful**. For a charge to be lawful, it must:
    1. Not violate the negative prohibitions in Paragraph 5(i), 5(ii)(a), 5(ii)(b), 7, 8, or 10;
    2. Be authorized under the approved policy of the RE under Paragraph 6;
    3. Be based strictly on the amount being prepaid (or an amount not exceeding the sanctioned limit for CC/OD); AND
    4. Be clearly disclosed in the sanction letter, loan agreement, and KFS pursuant to Paragraph 9.

### 3.3 Paragraph 5(iii): Source of Funds and Lock-In Periods
- **Exact Statutory Text:**
  > *"5(iii) The Directions at paragraphs 5(i) and 5(ii) above shall be applicable **irrespective of the source of funds used for pre-payment of loans, either in part or in full, and without any minimum lock-in period**."*
- **Correction:**
  - We state the statutory protection exactly as enacted: the prohibition on charges applies regardless of whether funds come from borrower savings, refinancing by another RE, or third-party sources, and applies without any minimum seasoning or lock-in period.
  - We withdraw the unsupported assertion that Paragraph 5(iii) independently prohibits every procedural form of refusal to accept prepayment (such operational refusals are governed by general Fair Practices Codes and supervisory directives).

### 3.4 Paragraph 8: Lender-Initiated Pre-payment
- **Exact Statutory Text:**
  > *"8. An RE shall not levy any charges where pre-payment is effected at the instance of the RE."*
- **Correction:**
  - We strictly separate the statutory rule from illustrative legal commentary.
  - Secondary commentary discussing loan recalls, default acceleration clauses, asset-quality reviews, or lender-driven balance sheet restructurings are **analytical illustrations, not express statutory language**.
  - All such illustrative applications are explicitly flagged as requiring confirmation by qualified legal counsel.

### 3.5 Regulated Entity Institutional Segmentation (Paragraph 5(ii) vs. Paragraph 6)
- **Exact Statutory Text:**
  - *Paragraph 5(ii)(a):* Commercial bank (excluding Small Finance bank, Regional Rural bank and Local Area bank), Tier 4 Primary (Urban) Co-operative bank, NBFC-UL, and AIFI.
  - *Paragraph 5(ii)(b):* Small Finance bank, Regional Rural bank, Tier 3 Primary (Urban) Co-operative bank, State Cooperative bank, Central Cooperative bank and NBFC-ML (up to ₹50 lakh limit).
- **Entities Not Listed:**
  - **Local Area Banks (LABs):** Expressly excluded from 5(ii)(a); omitted from 5(ii)(b).
  - **NBFC - Base Layer (NBFC-BL):** Omitted from both 5(ii)(a) and 5(ii)(b).
  - **Tier 1 and Tier 2 Urban Co-operative Banks:** Omitted from both 5(ii)(a) and 5(ii)(b).
- **Forensic Status:**
  - Our interpretation that these unlisted entities fall under Paragraph 6 (*"In cases other than those mentioned at paragraphs 5(i) and 5(ii) above, pre-payment charges, if any, shall be as per the approved policy of the RE"*) is an **analytical interpretation derived by exclusion**.
  - We do not assert that the RBI has issued a formal administrative clarification on this point.
  - This statutory gap remains formally flagged for independent banking legal counsel opinion.
