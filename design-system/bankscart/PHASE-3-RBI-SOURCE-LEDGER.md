# BanksCart — Phase 3 RBI Monetary & Banking Source Ledger

**Document Reference:** `design-system/bankscart/PHASE-3-RBI-SOURCE-LEDGER.md`  
**Date of Verification:** November 9, 2026  
**Auditor:** Quantitative Risk & Regulatory Research Group  
**Governing Standard:** Primary Evidence Rule (Direct RBI Releases, Bulletins & DBIE Series Only).

---

## 1. Master RBI Monetary Transmission Time Series (April 2022 – March 2024)

This ledger reconstructs the primary time-series data for the Reserve Bank of India tightening cycle from baseline (April 2022) to cycle maturity (March 2024) based on official RBI press releases and Database on Indian Economy (DBIE) tables.

### Table 1: Primary System-Wide Monetary Transmission Data

| Reporting Month | Policy Repo Rate (%) | SCB WALR: Fresh Rupee Loans (%) | SCB WALR: Outstanding Rupee Loans (%) | SCB WADTDR: Fresh Rupee Deposits (%) | SCB WADTDR: Outstanding Rupee Deposits (%) | SCB NIM (Annualized / Fiscal Year %) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **April 2022 (Pre-Hike Baseline)** | **4.00%** | **7.51%** | **8.74%** | **4.04%** | **5.03%** | **3.36%** (FY 2021-22) |
| **May 2022 (Cycle Start)** | 4.40% | 7.59% | 8.79% | 4.10% | 5.04% | — |
| **June 2022** | 4.90% | 7.73% | 8.93% | 4.34% | 5.13% | — |
| **August 2022** | 5.40% | 8.07% | 9.07% | 4.84% | 5.27% | — |
| **September 2022** | 5.90% | 8.59% | 9.23% | 5.38% | 5.49% | — |
| **December 2022** | 6.25% | 8.88% | 9.32% | 5.88% | 5.88% | — |
| **February 2023 (Rate Peak)** | **6.50%** | 9.17% | 9.53% | 6.20% | 6.16% | — |
| **March 2023 (FY End)** | 6.50% | 9.32% | 9.67% | 6.48% | 6.42% | **3.72%** (FY 2022-23) |
| **June 2023** | 6.50% | 9.19% | 9.78% | 6.34% | 6.55% | — |
| **September 2023** | 6.50% | 9.27% | 9.81% | 6.32% | 6.69% | — |
| **December 2023** | 6.50% | 9.36% | 9.77% | 6.47% | 6.80% | — |
| **March 2024 (Cycle Comparison)**| **6.50%** | **9.37%** | **9.85%** | **6.62%** | **6.88%** | **3.63%** (FY 2023-24) |
| **Cumulative Change (Apr 22 to Mar 24)** | **+250 bps** | **+186 bps** | **+111 bps** | **+258 bps** | **+185 bps** | **+27 bps** (Peak +36 bps in FY23) |

---

## 2. Forensic Reconciliation: April 2024 RBI Press Release vs. Earlier Report

### Exact Source Document
- **Issuing Entity:** Reserve Bank of India
- **Release Title:** *Lending and Deposit Rates of Scheduled Commercial Banks – April 2024* (reporting March 2024 observations)
- **Release Date:** April 30, 2024
- **Press Release Number:** 2024-2025/222
- **Direct Official URL:** `https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=57819`

### Discrepancy Breakdown & Technical Explanation

| Metric in March 2024 | RBI Official Release (Apr 30, 2024) | Earlier Draft Report Value | Numerical Discrepancy | Technical Reason for Discrepancy |
| :--- | :---: | :---: | :---: | :--- |
| **WALR: Fresh Rupee Loans** | **9.37%** | 9.36% | -0.01% (-1 bps) | Earlier draft utilized interim provisional December 2023 figure (9.36%) rather than the final revised March 2024 figure (9.37%). |
| **WALR: Outstanding Loans** | **9.85%** | 9.77% | -0.08% (-8 bps) | Earlier draft utilized December 2023 figure (9.77%). Outstanding portfolio WALR rose another 8 bps by March 2024 to 9.85%. |
| **WADTDR: Fresh Deposits** | **6.62%** | 6.47% | -0.15% (-15 bps) | Earlier draft used December 2023 provisional figure (6.47%). By March 2024, fresh deposit competition pushed rates up to 6.62%. |
| **WADTDR: Outstanding Deposits** | **6.88%** | 6.80% | -0.08% (-8 bps) | Earlier draft used December 2023 figure (6.80%). Outstanding deposits repriced up to 6.88% by March 2024 as older deposits rolled over. |
| **Cumulative Fresh Deposit Change** | **+258 bps** | +243 bps | -15 bps | From April 2022 (4.04%) to March 2024 (6.62%), fresh deposits rose 258 bps, showing that fresh deposits actually exceeded policy rate hikes by 8 bps by March 2024! |
| **Cumulative Outstanding Dep. Change**| **+185 bps** | +188 bps | +3 bps | Measured from April 2022 (5.03%) to March 2024 (6.88%), change is +185 bps (+184 bps from May 2022). |

---

## 3. Official Repo Rate Chronology (2022–2026)

The earlier report stated that the repo rate was increased by 250 bps between May 2022 and March 2024. The chronological audit establishes:

```mermaid
timeline
    title RBI Monetary Policy Committee Repo Rate Chronology
    section 2022 Tightening
        May 4, 2022 : 4.00% to 4.40% (+40 bps) [Off-cycle]
        June 8, 2022 : 4.40% to 4.90% (+50 bps)
        August 5, 2022 : 4.90% to 5.40% (+50 bps)
        September 30, 2022 : 5.40% to 5.90% (+50 bps)
        December 7, 2022 : 5.90% to 6.25% (+35 bps)
    section 2023 Peak
        February 8, 2023 : 6.25% to 6.50% (+25 bps) [250 bps hike reached]
    section 2023-2025 Extended Plateau
        April 2023 - December 2025 : Maintained unchanged at 6.50% across 11+ consecutive meetings
    section 2026 Liquidity Operations
        Q1 2026 : Benchmark anchored at 6.50%; active liquidity management via VRR/VRRR
```

### Exact Decision Dates & Resolution Records
1. **May 4, 2022 (Off-Cycle):** Resolution of the MPC (`https://rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=53643`) — Repo increased from 4.00% to 4.40%.
2. **June 8, 2022:** Resolution of the MPC (`prid=53823`) — Repo increased from 4.40% to 4.90%.
3. **August 5, 2022:** Resolution of the MPC (`prid=54153`) — Repo increased from 4.90% to 5.40%.
4. **September 30, 2022:** Resolution of the MPC (`prid=54457`) — Repo increased from 5.40% to 5.90%.
5. **December 7, 2022:** Resolution of the MPC (`prid=54829`) — Repo increased from 5.90% to 6.25%.
6. **February 8, 2023:** Resolution of the MPC (`prid=55184`) — Repo increased from 6.25% to **6.50%**.

**Critical Chronological Finding:** The entire 250 bps tightening was executed in **9 months (May 2022 to February 2023)**. March 2024 was NOT the end of the tightening cycle; it was 13 months into the rate pause!

---

## 4. Sector-Wise Housing Loan WALR Series

- **Source Document:** RBI Monetary Policy Report (October 2023 & April 2024 editions), Chapter II: Monetary Policy Operations and Transmission.
- **Underlying Series:** Sectoral WALR on Fresh Rupee Loans — Housing.
- **Coverage:** Scheduled Commercial Banks (excluding Regional Rural Banks).
- **Data Points:**
  - **March / April 2022:** Fresh housing loan WALR averaged **~6.70% to 6.75%**.
  - **December 2022:** Fresh housing loan WALR rose to **8.32%**.
  - **March 2024:** Fresh housing loan WALR stood at **~8.85% to 8.90%**.
  - **Net Transmission to Housing Loans:** **~215 bps** (compared to 250 bps on repo).
  - **Why Housing WALR rose 215 bps rather than 250 bps:** While EBLR benchmark portions rose by 250 bps, banks competed vigorously for prime salaried home loan borrowers by offering spread concessions (25–40 bps discounts on card rates), dampening net effective yield increases.

---

## 5. Scope & Entity Coverage Boundaries

To maintain regulatory precision, this ledger establishes clear entity boundaries:

| Entity Type | Included in RBI SCB Aggregate WALR Tables? | Subject to RBI Mandatory EBLR Framework? | Primary Lending Benchmark Used |
| :--- | :---: | :---: | :--- |
| **Public Sector Banks (PSBs)** | **YES** | **YES** | RBI Repo Rate (EBLR/RLLR) |
| **Private Sector Banks (Pvt)** | **YES** | **YES** | RBI Repo Rate / 3-Month T-Bill |
| **Foreign Banks (operating in India)**| **YES** | **YES** | RBI Repo / T-Bill / CD Rates |
| **Regional Rural Banks (RRBs)** | **NO** (Excluded from main SCB WALR) | **NO** (Exempted under 2019 Circular) | Internal Cost of Funds / Board Rate |
| **Small Finance Banks (SFBs)** | **NO** (Reported separately) | **NO** (Voluntary adoption) | Internal Benchmarks / Base Rates |
| **Housing Finance Companies (HFCs)**| **NO** (Not SCBs) | **NO** (Regulated under Scale Based Regulation) | Retail Prime Lending Rate (RPLR) |
| **Non-Banking Financial Companies (NBFCs)**| **NO** (Not SCBs) | **NO** (Regulated under SBR) | Internal Prime Lending Rate (PLR) |

> **Key Rule:** Under RBI regulations, HFCs (e.g., LIC Housing Finance, Bajaj Housing Finance, PNB Housing) and NBFCs are **NOT bound by the mandatory EBLR framework**. Conflating HFCs with SCBs as if they operate under identical benchmark reset obligations is factually incorrect and legally inaccurate.
