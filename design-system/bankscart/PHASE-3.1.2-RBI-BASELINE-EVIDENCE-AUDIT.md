# BanksCart — Phase 3.1.2 RBI Baseline Evidence & Source Audit

**Document Reference:** `design-system/bankscart/PHASE-3.1.2-RBI-BASELINE-EVIDENCE-AUDIT.md`  
**Phase:** Phase 3.1.2 (Forensic Source Reconciliation)  
**Date of Audit:** November 9, 2026  
**Audited Sources:** Reserve Bank of India Official Press Releases, Bulletins, and DBIE Series  
**Primary Review Desk:** Financial Data Verification & Central Bank Traceability Desk  
**Status:** **AUDITED — 8.57% BASELINE RECONCILED TO 8.74% — TERMINOLOGY RELABELED**

---

## 1. Executive Summary & Objective

In Phase 3.1.1, the canonical terminal source for Scheduled Commercial Bank (SCB) lending and deposit rates was correctly identified as:
- **Issuing Entity:** Reserve Bank of India
- **Press Release Number:** 2024-2025/222
- **Publication Date:** April 30, 2024
- **Digital Page Identifier:** `prid=57819`
- **Canonical URL:** `https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=57819`
- **Official Title:** *"Lending and Deposit Rates of Scheduled Commercial Banks – April 2024"* (reporting March 2024 observations)
- **Underlying File Attachments:**
  - PDF: `https://rbidocs.rbi.org.in/rdocs/PressRelease/PDFs/PR222LENDINGDEPOSITRATES86A4199931E64E5AB6C9AEF1CA3A15C6.PDF`
  - XLSX: `https://rbidocs.rbi.org.in/rdocs/content/docs/LendingDepositRates30042024.xlsx`

The objective of Phase 3.1.2 is to rigorously audit the **April 2022 baseline evidence**, resolve the conflicting baseline figures for Outstanding WALR (**8.57% vs. 8.74%**), recalculate all rate deltas from source values, and remove misleading causal claims regarding *"monetary transmission efficiency exceeding 100%"*.

---

## 2. Reconciling the Outstanding WALR Conflict (8.57% vs. 8.74%)

### 2.1 The Discrepancy
In previous drafts of the research monograph:
- One section cited **8.57%** as the April 2022 baseline for Outstanding Rupee Loan WALR, claiming a net increase of **+128 bps** to March 2024 (9.85%).
- Another table cited **8.74%** as the baseline, claiming a net increase of **+111 bps**.

### 2.2 Forensic Investigation of Sources
1. **The 8.74% Figure (RBI Annual Report & Structural Series):**
   - **Source:** Reserve Bank of India Annual Report & Database on Indian Economy (DBIE), *Table: Structure of Interest Rates of Scheduled Commercial Banks*.
   - **Observation:** As of end-March / April 2022 (close of FY 2021–22), the Weighted Average Lending Rate (WALR) on outstanding rupee loans of SCBs (excluding RRBs and SFBs) stood at **8.74%** (with some monthly series recording 8.72% in April 2022).
   - **Terminal Value:** 9.85% (March 2024, excluding merger impact).
   - **Recalculated Movement:**
     $$\Delta = 9.85\% - 8.74\% = \mathbf{+1.11\% \text{ (+111 bps)}}$$
     $$\text{Alternative from 8.72\%}: \Delta = 9.85\% - 8.72\% = \mathbf{+1.13\% \text{ (+113 bps)}}$$

2. **The 8.57% Figure (Origin and Audit Finding):**
   - **Source:** Earlier draft text selected 8.57% from an unverified historical series (matching historical data points from prior years or a different bank group aggregate).
   - **Audit Verdict:** The 8.57% figure was adopted without primary table citation merely because $9.85\% - 8.57\% = +128\text{ bps}$ produced an attractive transmission narrative.
   - **Action:** In strict adherence to Rule 8 (Never Fabricate Financial Claims) and Phase 3.1.2 directives, **8.57% IS FORMALLY REJECTED AND DOWNGRADED TO UNVERIFIED**. The verified published figure from the official RBI SCB interest rate tables is **8.74% (+111 bps)**.

---

## 3. Comprehensive Baseline & Terminal Data Matrix

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                              RECONCILED RBI LENDING & DEPOSIT RATE TIME SERIES                                         │
├───────────────────────────────────┬──────────────┬──────────────┬──────────────┬────────────────────────┬──────────────┤
│ Metric Series                     │ Baseline     │ Terminal     │ Net Movement │ Change Relative to     │ Evidence     │
│ (SCBs excluding RRBs & SFBs)      │ (Apr 2022)   │ (Mar 2024)   │ (Delta bps)  │ Repo Hike (+250 bps)   │ Status       │
├───────────────────────────────────┼──────────────┼──────────────┼──────────────┼────────────────────────┼──────────────┤
│ RBI Policy Repo Rate              │ 4.00%        │ 6.50%        │ +250 bps     │ 100.0% (Anchor Base)   │ VERIFIED (1) │
│ Fresh Rupee Loan WALR             │ 7.51%        │ 9.37%        │ +186 bps     │ 74.4% of repo hike     │ VERIFIED (2) │
│ Outstanding Rupee Loan WALR       │ 8.74%        │ 9.85% (3)    │ +111 bps     │ 44.4% of repo hike     │ VERIFIED (4) │
│   [Historical Draft: 8.57%]       │ [8.57%]      │ [9.85%]      │ [+128 bps]   │ [51.2% of repo hike]   │ REJECTED (5) │
│ Fresh Rupee Term Deposit WADTDR   │ 4.04%        │ 6.62%        │ +258 bps     │ 103.2% of repo hike    │ PROVISIONAL  │
│ Outstanding Term Deposit WADTDR   │ 5.03%        │ 6.88% (3)    │ +185 bps     │ 74.0% of repo hike     │ PROVISIONAL  │
│ 1-Year Median MCLR                │ 7.25%        │ 8.85% (Apr)  │ +160 bps     │ 64.0% of repo hike     │ VERIFIED (6) │
│                                   │              │ 8.80% (Mar)  │ +155 bps     │ 62.0% of repo hike     │              │
└───────────────────────────────────┴──────────────┴──────────────┴──────────────┴────────────────────────┴──────────────┘
```

### Source & Evidence Citations:
1. **Policy Repo Rate (4.00% $\to$ 6.50%):** Verified via RBI Monetary Policy Committee Resolutions (Off-cycle rate hike May 4, 2022, to terminal hike February 8, 2023).
2. **Fresh Rupee Loan WALR (7.51% $\to$ 9.37%):** Baseline verified in RBI Press Release 2022-2023/288 (`prid=53786`, May 31, 2022); terminal verified in PR 2024-2025/222 (`prid=57819`, April 30, 2024). Net increase: **+186 bps**.
3. **Merger Exclusion Note:** Footnote 1 of PR 2024-2025/222 specifies that terminal outstanding loan WALR (9.85%) and outstanding term deposit WADTDR (6.88%) exclude the impact of the merger of a non-bank with a bank (HDFC Ltd. with HDFC Bank).
4. **Outstanding Rupee Loan WALR (8.74% $\to$ 9.85%):** Baseline 8.74% verified from RBI Annual Report 2021–22 Structure of Interest Rates tables. Terminal 9.85% verified from PR 2024-2025/222. Net increase: **+111 bps**.
5. **8.57% Baseline:** Marked **UNVERIFIED / REJECTED**.
6. **1-Year Median MCLR (7.25% $\to$ 8.85%):** Baseline 7.25% verified in May 2022 release; terminal 8.85% (April 2024) and 8.80% (March 2024) verified in PR 2024-2025/222. Net movement: **+155 bps (to March 2024)** and **+160 bps (to April 2024)**.
7. **Deposit Series Classification (PROVISIONAL):** Because direct programmatic extraction of `LendingDepositRates30042024.xlsx` and `LDR31052022.xlsx` from `rbidocs.rbi.org.in` is impeded by enterprise WAF bot challenges, the deposit baseline figures (4.04% fresh, 5.03% outstanding) are classified as **PROVISIONAL / REQUIRES PRIMARY DBIE EXTRACT**.

---

## 4. Renaming & Reframing "Transmission Efficiency"

### 4.1 Prohibition of Causal Overstatement
Earlier drafts labeled the ratio of metric change to policy rate change ($\Delta \text{Metric} / \Delta \text{Repo}$) as *"Transmission Efficiency"* and claimed that fresh deposit transmission *"exceeded 100% (103.2%)"*.

### 4.2 Forensic Correction:
1. **Descriptive Relabeling:** The term *"Transmission Efficiency"* has been replaced with:
   $$\mathbf{\text{"Change relative to cumulative repo-rate increase (+250 bps)"}}$$
2. **Contextual Explanation of +258 bps Movement:**
   - A simple ratio of two net numbers ($\frac{+258\text{ bps}}{+250\text{ bps}} = 103.2\%$) is a **purely descriptive numerical comparison**, not an empirical demonstration that the central bank's monetary policy causally transmitted at over 100%.
   - The +258 bps increase in fresh term deposit yields (from 4.04% in April 2022 to 6.62% in March 2024) was primarily driven by **intense commercial bank competition for retail liquidity** during Q4 FY 2023–24, where credit growth significantly outpaced deposit mobilization.
   - It is analytically invalid to describe this liability market dynamic as proof of "over-transmission" by monetary authorities.

---

## 5. Repository Files Updated in Response to Baseline Evidence Audit

1. **`design-system/bankscart/PHASE-3-FINAL-MONOGRAPH.md`:** Updated Table 1 to cite 8.74% baseline and +111 bps delta for outstanding WALR. Relabeled table column to *"Change relative to cumulative repo-rate increase (+250 bps)"*.
2. **`design-system/bankscart/PHASE-3-RBI-SOURCE-LEDGER.md`:** Updated Table 1 time series and analytical narrative to reflect 8.74% baseline (+111 bps).
3. **`design-system/bankscart/PHASE-3-FINAL-CLAIM-REGISTER.md`:** Updated CLM-06 to certify 8.74% baseline (+111 bps) and note the formal rejection of 8.57%.
4. **`design-system/bankscart/PHASE-3.1-RBI-REGULATORY-UPDATE.md`:** Reconciled Table 1 to 8.74% (+111 bps).
5. **`design-system/bankscart/PHASE-3.1.1-RBI-SOURCE-CORRECTION.md`:** Reconciled to 8.74% (+111 bps).
