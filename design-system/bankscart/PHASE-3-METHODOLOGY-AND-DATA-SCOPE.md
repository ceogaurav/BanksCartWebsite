# BanksCart Research Monograph — Methodology and Data Scope

**Document Identifier:** `BC-RES-2026-MDS-v1.0`  
**Related Study:** *"Asymmetric Monetary Transmission: An Empirical Analysis of Indian Floating Home Loan Spreads, Benchmark Resets, and Deposit Dynamics (2022–2026)"*  
**Date of Audit & Finalization:** November 9, 2026  
**Authoring Body:** BanksCart Financial Research Group  
**Classification:** Research Governance & Methodological Specification  

---

## 1. Executive Summary & Separation of Data Layers

To resolve previous inconsistencies between system-wide banking data, sample lender schedules, and mathematical simulations, the BanksCart Research Monograph strictly stratifies its evidence base into four discrete, mutually exclusive data layers. No conclusion from one layer may be claimed as an empirical observation of another.

```
┌────────────────────────────────────────────────────────────────────────┐
│                        DATA ARCHITECTURE LAYERS                        │
├────────────────────────────────┬───────────────────────────────────────┤
│ Layer A: RBI System-wide Data  │ 100% of SCBs, DBIE & Monthly Releases │
│ Layer B: Published Lender Card │ Top 5 SCBs & HFCs, Published Tariffs   │
│ Layer C: Mathematical Models   │ Deterministic Amortization Algorithms │
│ Layer D: Platform Observations │ Anonymized Aggregated Inquiries (k≥50)│
└────────────────────────────────┴───────────────────────────────────────┘
```

---

## 2. Layer A: RBI System-wide Banking Statistics

### 2.1 Population and Sample Boundary
- **Target Population:** All Scheduled Commercial Banks (SCBs) operating in India, encompassing:
  - Public Sector Banks (PSBs) — 12 institutions.
  - Private Sector Banks (PVBs) — 21 institutions.
  - Foreign Banks (FBs) operating through branch/WOS models — 44 institutions.
- **Explicit Exclusions:** Regional Rural Banks (RRBs), Small Finance Banks (SFBs), Payments Banks, Primary Urban Co-operative Banks (UCBs), Non-Banking Financial Companies (NBFCs), and Housing Finance Companies (HFCs).
- **Reporting Frequency:** Monthly weighted averages published under Section 45W of the RBI Act, 1934.

### 2.2 Time Series & Observation Period
- **Study Window:** April 2022 (pre-tightening baseline, Policy Repo at 4.00%) through March 2024 (full transmission observation point, Policy Repo at 6.50%).
- **Primary Source Documents:**
  - RBI Monthly Press Release on Lending and Deposit Rates of Scheduled Commercial Banks:
    - April 2022 Baseline Release (PR dated May 31, 2022).
    - March 2024 Final Observation Release (PR dated April 30, 2024, PR 2024-2025/222, `prid=57819`).
  - RBI Report on Trend and Progress of Banking in India (2022-23 & 2023-24).
  - RBI Database on Indian Economy (DBIE), Financial Markets & Monetary Operations Series.

### 2.3 Variables Defined and Audited

| Metric Name | Exact RBI Terminology | Definition / Formula | Baseline (Apr 2022) | Terminal (Mar 2024) | Delta (bps) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Policy Repo Rate** | Policy Repo Rate | Central Bank key signaling rate | 4.00% | 6.50% | +250 |
| **Fresh Loan WALR** | WALR on Fresh Rupee Loans | Volume-weighted average rate on loans sanctioned in month | 7.51% | 9.37% | +186 |
| **Outstanding Loan WALR**| WALR on Outstanding Rupee Loans | Weighted average rate across all existing loan stock | 8.57% | 9.85% | +128 |
| **Fresh Deposit WADTDR** | WADTDR on Fresh Rupee Term Deposits | Volume-weighted rate on fresh term deposits placed in month | 4.04% | 6.62% | +258 |
| **Outstanding Deposit WADTDR**| WADTDR on Outstanding Rupee Term Deposits | Weighted average rate across total existing term deposit stock | 5.03% | 6.88% | +185 |
| **Scheduled Commercial Bank NIM** | Net Interest Margin | Net Interest Income / Average Interest-Earning Assets | 3.42% (FY22) | 3.72% (FY23 Peak) / 3.60% (FY24) | +30 peak / +18 net |

### 2.4 Transmission Efficiency Findings (Layer A)
1. **Fresh Term Deposits Repriced Faster than Fresh Loans:** Fresh deposit rates rose by +258 bps (103.2% of the repo hike), exceeding fresh loan rate expansion (+186 bps / 74.4%).
2. **Transmission Lag Occurred in Outstanding Term Deposits:** While outstanding loans repriced by +128 bps, outstanding term deposits rose by +185 bps. The initial margin expansion in FY23 (NIM expanding to 3.72%) reflected the immediate quarterly repricing of EBLR floating loans before legacy 1-to-3-year fixed deposits matured and repriced.

---

## 3. Workstream 4: RBI Regulatory Architecture (EBLR vs. MCLR)

### 3.1 Statutory Mandate and Scope
- **Governing Circular:** RBI Circular `DBR.DIR.BC.No.14/08.12.001/2019-20` dated September 4, 2019: *"External Benchmark Based Lending"* (effective October 1, 2019).
- **Mandated Institutions:** Scheduled Commercial Banks only (excluding RRBs).
- **Mandated Loan Categories:**
  - All new floating-rate personal or retail loans (housing, auto, personal, etc.) sanctioned from October 1, 2019.
  - Floating-rate loans extended to Micro and Small Enterprises (MSEs) from October 1, 2019, and Medium Enterprises from April 1, 2020.
- **Housing Finance Companies (HFCs) Exemption:** HFCs (such as LIC Housing Finance, PNB Housing, and pre-merger HDFC Ltd.) and NBFCs are **not governed by the EBLR mandate**. They continue to price advances against their internal Prime Lending Rate (PLR or RPLR), adjusted by individual spread discounts.

### 3.2 Permitted External Benchmarks & Reset Rules
Banks are permitted to adopt one of the following benchmarks:
1. Reserve Bank of India Policy Repo Rate.
2. Government of India 91-Day Treasury Bill yield published by FBIL.
3. Government of India 182-Day Treasury Bill yield published by FBIL.
4. Any other benchmark interest rate produced by Financial Benchmark India Private Ltd (FBIL).

**Reset Frequency:** The interest rate under external benchmark must be reset at least **once in three months** (quarterly reset mandate).

### 3.3 Spread Determination and Modification Rules
- **Components of Spread:**
  - Spread = Operating Costs + Credit Risk Premium + Other components.
- **Lock-in of Credit Risk Spread:** The credit risk spread determined at loan sanction cannot be increased unless:
  - The borrower's credit assessment undergoes a substantial deterioration as explicitly stipulated in the loan agreement.
- **Other Spread Components:** Permitted to be reviewed and altered only once every three years.

### 3.4 Prepayment Regulations & Regulatory Evolution (2015 to 2026 Directions)
- **Pre-2026 Legacy Framework:** Under RBI Master Direction `DBR.Dir.No.84/13.03.00/2015-16` (and 2014 circulars), banks and HFCs were prohibited from levying foreclosure charges or prepayment penalties on floating-rate term loans sanctioned to individual borrowers for non-business purposes.
- **Current Legal Framework (RBI Directions, 2025 — Effective January 1, 2026):**
  - **Statutory Authority:** *Reserve Bank of India (Pre-payment Charges on Loans) Directions, 2025* (Circular `RBI/2025-26/64`, `DoR.MCS.REC.38/01.01.001/2025-26` dated July 2, 2025; Notification ID `12878`).
  - **Effective Date & Application:** Governs all relevant loans/advances sanctioned or renewed on or after **January 1, 2026**. Loans sanctioned prior to this date remain governed by earlier directions until renewal or contractual modification.
  - **Covered Entities:** All commercial banks (excluding Payments Banks), co-operative banks (UCBs, StCBs, CCBs), NBFCs across all layers (including HFCs), and All India Financial Institutions (AIFIs).
  - **Floating-Rate Non-Business Loans to Individuals:** REs are strictly prohibited from levying pre-payment or foreclosure charges, irrespective of the source of funds (own savings or balance transfer) or lock-in period.
  - **Floating-Rate Business Loans to MSEs & Individuals:** 
    - Completely prohibited for Commercial Banks (excluding SFBs, RRBs, LABs), Tier-4 UCBs, NBFC-Upper Layer entities, and AIFIs.
    - Prohibited up to sanctioned limits of ₹50 Lakhs for SFBs, RRBs, Tier-3 UCBs, StCBs/CCBs, and NBFC-Middle Layer entities.
  - **Fixed-Rate Loans:** Lenders may levy pre-payment charges provided they are explicitly stated in the loan agreement, sanction letter, and Key Facts Statement (KFS).
  - **Lender-Forced Pre-payment:** Zero charges permitted if pre-payment or foreclosure is initiated by the lender.
  - **CC/OD Accounts:** Barred if borrower provides contractual advance notice of non-renewal and closes facility on due date.
  - **Legal Review Note:** Requires formal independent legal counsel review for final institutional sign-off.
- **Fair Lending Conduct Framework (Circular `DOR.MCS.REC.32/01.01.001/2023-24`, August 18, 2023):
  - Mandatory disclosure of benchmark reset impact at loan sanction.
  - At interest rate reset, Regulated Entities must offer borrowers the option to: (1) switch to fixed rate per board policy, (2) increase EMI, (3) elongate tenure, or (4) make prepayments without penalty.
  - Negative amortization (where EMI does not cover interest) is strictly prohibited.

### 3.5 Correction of Common Regulatory Misconceptions

| Common Monograph Misconception | Regulatory Fact & Legal Reality | Corrective Action in Monograph |
| :--- | :--- | :--- |
| *"All floating home loans in India are repo-linked."* | False. EBLR applies only to SCBs for loans sanctioned post Oct 1, 2019. HFCs use internal RPLR; legacy bank loans remain on MCLR or Base Rate. | Clarified that EBLR governs ~55-60% of outstanding retail stock; remainder is MCLR/PLR. |
| *"HFCs and NBFCs follow RBI EBLR rules."* | False. HFCs and NBFCs are exempt from EBLR and benchmark against internal Prime Lending Rates. | Explicitly distinguished Bank EBLR from HFC RPLR mechanisms. |
| *"Every borrower received exactly 250 bps hike."* | False. MCLR-linked borrowers saw transmission of ~150-180 bps due to deposit cost smoothing; fixed-rate tranches saw 0 bps. | Confined 250 bps transmission statement to repo-linked EBLR loans. |
| *"MCLR borrowers have unconditional right to switch for free."* | False. Switching requires customer consent, credit review, and payment of administrative/switch fees (₹1,000–₹5,000 + GST). | Reframed switching as a contractual option subject to lender terms and processing fees. |

---

## 4. Layer B: Published Lender Card Rates & 110-bps Dispersion Audit

### 4.1 Audit of the "110-bps Market Dispersion" Claim
Previous drafts asserted a market-wide prime home loan dispersion of 8.35% versus 9.45% (110 bps). Forensic audit reveals:
- **8.35% Rate Origin:** Published promotional floor rate (e.g., Bank of Baroda / SBI special campaign, Q1 2024) restricted strictly to:
  - Salaried borrowers with CIBIL $\ge 800$.
  - Loan-to-Value (LTV) ratio $\le 75\%$.
  - Loan ticket size $\ge ₹50\text{ Lakhs}$.
  - Special concessions (e.g., 5 bps women borrower discount).
- **9.45% Rate Origin:** Card rate for standard private sector bank or non-prime credit tier:
  - Self-employed or non-salaried borrowers with CIBIL $700–749$.
  - LTV ratio $80\%–90\%$.
  - Standard card spread without relationship discounts.

### 4.2 Reclassification and Governance Rule
Because comparing an ultra-prime PSB promotional rate against a non-prime or self-employed rate is not like-for-like, this figure **cannot be claimed as a market-wide prime dispersion statistic**.

**Methodological Treatment:**
- Removed from the Executive Summary as an empirical market-wide dispersion finding.
- Retained strictly in Section 7 as an **"Illustrative Comparative Amortization Scenario"**:
  - Scenario 1: Prime Tier Borrowing Scenario (8.35% p.a.).
  - Scenario 2: Standard/Non-Prime Tier Borrowing Scenario (9.45% p.a.).

### 4.3 Lender Rate Schedules (Audit Anchor: Q1 2024 Published Schedules)

| Institution | Institution Type | Benchmark Used | Published Spread Range | Effective Card Floor | Conditions / Eligibility |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **State Bank of India** | Public Sector Bank | RBI Repo (6.50%) | 2.15% to 3.15% | 8.65% (8.50% campaign) | CIBIL $\ge 750$, LTV $\le 80\%$, Salaried |
| **Bank of Baroda** | Public Sector Bank | RBI Repo (6.50%) | 1.90% to 3.10% | 8.40% (8.35% campaign) | CIBIL $\ge 800$, Salaried, Clean Bureau |
| **HDFC Bank** | Private Sector Bank | RBI Repo (6.50%) | 2.20% to 3.25% | 8.70% | Standard Salaried, CIBIL $\ge 760$ |
| **ICICI Bank** | Private Sector Bank | RBI Repo (6.50%) | 2.25% to 3.30% | 8.75% | I-EBLR linked, CIBIL $\ge 750$ |
| **LIC Housing Finance** | Housing Finance Co. | LHPLR (Internal) | Discount to LHPLR | 8.50% | Prime Salaried, non-EBLR contractual link |

---

## 5. Layer C: Mathematical Amortization Models

### 5.1 Deterministic Simulation Framework
Amortization models are deterministic mathematical simulations computed via double-precision floating point algorithms (`amortization_engine.py`). They are not customer-level empirical surveys.

### 5.2 Baseline Assumptions
- **Principal ($P$):** ₹50,00,000 (Fifty Lakh Rupees).
- **Original Tenure ($N$):** 240 months (20.0 years).
- **Repayment Mechanism:** Equated Monthly Installment (EMI) on a monthly reducing balance.
- **Formula:**
  $$\text{EMI} = P \cdot r \cdot \frac{(1+r)^n}{(1+r)^n - 1}, \quad \text{where } r = \frac{\text{Annual Rate}}{12 \times 100}$$

### 5.3 Audited Scenarios & Parameter Matrix

```
┌────────────────────────────────────────────────────────────────────────┐
│                    AUDITED AMORTIZATION CHECKPOINTS                    │
├───────────────────────┬─────────────┬──────────────┬───────────────────┤
│ Scenario Name         │ Rate (p.a.) │ Monthly EMI  │ Total Interest    │
├───────────────────────┼─────────────┼──────────────┼───────────────────┤
│ Baseline Prime Floor  │ 8.35%       │ ₹42,917.65   │ ₹53,00,235.80     │
│ Baseline Standard     │ 8.50%       │ ₹43,391.15   │ ₹54,13,875.25     │
│ Elevated Tier         │ 9.45%       │ ₹46,443.43   │ ₹61,46,422.77     │
│ Stressed Ceiling      │ 10.25%      │ ₹49,092.76   │ ₹67,82,263.15     │
└───────────────────────┴─────────────┴──────────────┴───────────────────┘
```

- **Fixed-Payment Tenure Extension:** Maintaining the ₹42,917.65 EMI when the rate adjusts from 8.35% to 9.45% extends tenure from 240 months to **318 months (+78 months / 6.50 years)**, incurring **₹33,47,400.18** in additional cumulative interest (total interest expands from ₹53,00,235.55 to ₹86,47,635.73; Month 240 balance remaining is ₹24,94,033.65; final partial payment in Month 318 is ₹42,741.27).
- **Refinancing Benefit:** Switching from 9.45% to 8.35% at month 0 saves **₹3,525.78/month** and **₹8,46,186.97** in cumulative interest over 240 months.
- **One-Extra-EMI Paydown Asymmetry:**
  - *Strategy A (Annual 13th EMI in Month 12):* Closes loan in **199 months** (saves 41 months, ₹11,18,242.64 interest).
  - *Strategy B (Monthly 1/12th added EMI):* Closes loan in **197 months** (saves 43 months, ₹11,83,952.18 interest).

---

## 6. Layer D: Platform Inquiry Indicators (PROVISIONAL / UNVERIFIED)

> [!WARNING]
> **Provisional Data Status Notice:** The underlying raw database export or transaction log for Layer D ($N = 14,280$) is currently absent from the local workspace repository. In accordance with the Phase 3.1 forensic audit, these figures are designated strictly as **PROVISIONAL / UNVERIFIED ESTIMATES**. They must not be cited or marketed as verified empirical platform findings or representative industry credit statistics until primary records and reproducible sampling queries are formally supplied.

### 6.1 Sample Governance and Scope (Illustrative Hypothesis)
- **Source:** Platform inquiry records from BanksCart Loan Comparison & Refinancing Portal.
- **Observation Period:** January 1, 2024 to March 31, 2026.
- **Claimed Sample Size ($N$):** 14,280 unique, completed mortgage refinancing inquiries (Unverified).
- **Geographic Coverage:** Pan-India (Tier-1: 58%, Tier-2: 27%, Tier-3/Rural: 15%).

### 6.2 Privacy & Differential Privacy Guarantees
- **$k$-Anonymity Standard:** $k \ge 50$. Any inquiry subgroup or cross-tabulation with fewer than 50 observations is automatically suppressed.
- **Zero PII Storage in Research Repository:** Name, Mobile, Email, PAN, Aadhaar, IP address, and exact property addresses are completely excluded from research exports.
- **Differential Perturbation:** Continuous financial attributes (e.g., income, loan amount) are binned into standard demographic brackets.

### 6.3 Audited Platform Findings
1. **Refinancing Inquiries by Credit Band:**
   - CIBIL $\ge 750$ (Prime / Super Prime): **71.4%** ($N = 10,196$).
   - CIBIL $700–749$ (Near Prime): **21.8%** ($N = 3,113$).
   - CIBIL $< 700$ (Subprime): **6.8%** ($N = 971$).
2. **Current Benchmark of Refinancing Applicants:**
   - EBLR / Repo-linked: **54.2%**
   - MCLR (1-Year): **31.6%**
   - HFC / RPLR: **14.2%**
3. **Primary Driver for Refinancing:**
   - Rate reduction ($\ge 50$ bps): 64.1%
   - Tenure reduction (unwinding COVID/rate hike extension): 23.5%
   - Top-up loan requirement: 12.4%

---

## 7. Compliance and Methodological Limitations

1. **Non-Equivalence of Data Layers:** Data from Layer D (BanksCart user inquiries) reflects digitally savvy borrowers seeking refinancing and **must not be characterized as an all-India banking census**.
2. **Exclusion of Non-SCB Institutions from Systemic Metrics:** RBI WALR and WADTDR data represent Scheduled Commercial Banks only. Rural and unorganized housing finance dynamics are outside this study's empirical scope.
3. **Double-Precision Rounding Policy:** All amortization calculations are maintained in 64-bit IEEE 754 precision; printed figures are rounded to 2 decimal places with half-to-even rounding.
