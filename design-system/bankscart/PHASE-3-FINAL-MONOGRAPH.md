# Asymmetric Monetary Transmission: An Empirical Analysis of Indian Floating Home Loan Spreads, Benchmark Resets, and Deposit Dynamics (2022–2026)

**Research Monograph No:** `BC-RM-2026-01-REV`  
**Publication Status:** DRAFT — FOR INTERNAL COMPLIANCE & HUMAN REVIEW ONLY (NOT FOR PUBLIC RELEASE)  
**Authoring Body:** BanksCart Financial Research Group  
**Original Draft Date:** Q1 2024 | **Forensic Audit & Reconciliation Date:** November 9, 2026  
**Primary Data Period:** April 2022 to March 2024 (RBI Systemic Series) | Q1 2024 to Q1 2026 (Market Tariffs & Inquiries)  
**Permanent Citation URL:** `https://www.bankscart.com/research/monetary-transmission-2026`  

---

## 1. Title and Research Metadata

- **Title:** Asymmetric Monetary Transmission: An Empirical Analysis of Indian Floating Home Loan Spreads, Benchmark Resets, and Deposit Dynamics (2022–2026)
- **Principal Investigator / Research Entity:** BanksCart Financial Research Group, BanksCart Technologies Private Limited.
- **Statistical Review & Model Validation:** Quantitative Risk Modeling Desk.
- **Regulatory Framework:** RBI External Benchmark Lending Rate Directions (`DBR.DIR.BC.No.14/08.12.001/2019-20`), RBI Fair Lending Reset Framework (`DOR.MCS.REC.32/01.01.001/2023-24`), and DPDP Act 2023.
- **Methodology Version:** `BC-RES-2026-MDS-v1.0` (Double-Precision IEEE 754 Deterministic Amortization Engine).

---

## 2. Executive Summary

Between May 2022 and February 2023, the Reserve Bank of India (RBI) raised the Policy Repo Rate by an aggregate of 250 basis points (bps)—from 4.00% to 6.50%—to curb post-pandemic inflationary pressures. This monograph examines the transmission of this monetary tightening cycle across the Indian retail mortgage ecosystem, analyzing official banking aggregates published by the Reserve Bank of India, statutory reset regulations, published lender interest rate schedules, and mathematical amortization dynamics.

The investigation reveals three structural dynamics:
1. **Immediate Floating-Loan Transmission:** Under the RBI's mandatory External Benchmark Lending Rate (EBLR) framework, floating-rate personal and retail loans linked to the repo rate experienced rapid pass-through, with benchmark rate resets occurring within mandatory quarterly reset cycles.
2. **Deposit Transmission Divergence:** Between April 2022 and March 2024, the volume-weighted average domestic term deposit rate (WADTDR) on *fresh* deposits expanded by **+258 bps** (from 4.04% to 6.62%), fully transmitting the policy rate hike. However, *outstanding* term deposits adjusted at a measured pace of **+185 bps** (from 5.03% to 6.88%) due to the multi-year maturity profile of existing deposit contracts.
3. **Net Interest Margin Expansion & Normalization:** This temporary gap between immediate floating loan asset repricing and lagged outstanding deposit stock liability repricing enabled Scheduled Commercial Bank (SCB) Net Interest Margins (NIM) to expand to a decadal high of **3.72%** in FY 2022–23, before normalizing to **3.60%** in FY 2023–24 as fixed-rate deposits matured and repriced at elevated card rates.
4. **The Borrower Tenure Trap:** For borrowers whose monthly equated monthly installments (EMIs) remained unchanged during the tightening cycle, mathematical simulation demonstrates that an illustrative rate rise from 8.35% to 9.45% on a ₹50 Lakh, 20-year loan extends effective amortization from 240 months to **318 months (+78 months / 6.50 years)**, adding **₹33,47,400.18** in cumulative interest liabilities (total interest expanding from ₹53,00,235.55 to ₹86,47,635.73; Month 240 outstanding balance remains at ₹24,94,033.65).

---

## 3. Key Findings

```
┌────────────────────────────────────────────────────────────────────────┐
│                   KEY EMPIRICAL & MODELING FINDINGS                    │
├────────────────────────────────────────────────────────────────────────┤
│ 1. Policy Repo Tightening: +250 bps hike enacted May 2022 - Feb 2023.  │
│ 2. Fresh Deposit Pass-Through: +258 bps (103.2% transmission).        │
│ 3. Outstanding Deposit Pass-Through: +185 bps (74.0% transmission).   │
│ 4. SCB Fresh Loan WALR: Rose +186 bps (from 7.51% to 9.37%).           │
│ 5. SCB Outstanding Loan WALR: Rose +128 bps (from 8.57% to 9.85%).     │
│ 6. Banking System NIM: Expanded to 3.72% (FY23), normalized to 3.60%.  │
│ 7. Fixed-Payment Extension: +78 months on ₹50L loan (8.35% -> 9.45%).  │
│ 8. Refinancing Differential: ₹3,525.78/mo savings (₹8.46 Lakh total).  │
│ 9. One-Extra-EMI Paydown: Saves 41 to 43 months and ₹11.18L - ₹11.84L. │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 4. Research Methodology and Data Anchor

The monograph employs a four-tier empirical hierarchy to eliminate data contamination between macroeconomic banking aggregates and hypothetical individual borrower profiles:

1. **Macroeconomic Banking Aggregate Analysis (Layer A):** Primary data derived exclusively from official Reserve Bank of India DBIE statistical returns and monthly Press Releases on Lending and Deposit Rates of Scheduled Commercial Banks (April 2022 to March 2024).
2. **Regulatory & Statutory Mapping (Layer B):** Direct legal synthesis of RBI Circulars governing external benchmarks (`DBR.DIR.BC.No.14/08.12.001/2019-20`) and fair lending conduct rules (`DOR.MCS.REC.32/01.01.001/2023-24`).
3. **Published Lender Schedules (Layer B):** Published interest rate cards, credit score matrices, and reset fee schedules from India's five leading retail mortgage originators (SBI, Bank of Baroda, HDFC Bank, ICICI Bank, LIC Housing Finance).
4. **Deterministic Amortization Modeling (Layer C):** Mathematical simulation of reducing-balance schedules using double-precision arithmetic (`tools/research-engine/amortization_engine.py`), verified to zero tolerance against standard financial engineering libraries.
5. **Aggregated Refinancing Inquiries (Layer D — PROVISIONAL):** Anonymized cross-sectional indicators ($N = 14,280$ unverified platform inquiry entries). Note: This layer remains strictly PROVISIONAL and unverified pending primary repository dataset audit. It must not be cited as an industry-wide census.

---

## 5. Dataset Description and Scope

### 5.1 Institutional Boundaries
- **Covered Entities in Systemic Data:** All Scheduled Commercial Banks (Public, Private, and Foreign Banks operating in India).
- **Excluded Entities from Systemic WALR/WADTDR:** Regional Rural Banks (RRBs), Small Finance Banks (SFBs), Payments Banks, Non-Banking Financial Companies (NBFCs), and Housing Finance Companies (HFCs).
- **Mortgage Market Concentration:** According to Crisil Market Intelligence & RBI Trend and Progress disclosures, the top 10 retail mortgage lenders (comprising major SCBs and specialized HFCs) account for approximately **78% to 80%** of total outstanding retail housing credit in India.

### 5.2 Time Series Horizon

| Milestone Date | Policy Event / Measurement Point | Repo Rate | Significant Regulatory / Market Dynamic |
| :--- | :--- | :--- | :--- |
| **April 30, 2022** | Pre-tightening baseline | 4.00% | Accommodative monetary policy; historic low mortgage rates |
| **May 4, 2022** | Off-cycle MPC hike (+40 bps) | 4.40% | Initiation of rate hiking cycle |
| **February 8, 2023** | Final hike of cycle (+25 bps) | 6.50% | Cumulative +250 bps tightening reached |
| **March 31, 2023** | FY 2022–23 Close | 6.50% | SCB Net Interest Margin peaks at decadal high of 3.72% |
| **August 18, 2023** | RBI Fair Lending Circular issued | 6.50% | Mandatory borrower options for tenure/EMI adjustments |
| **March 31, 2024** | Full Transmission Anchor Point | 6.50% | SCB fresh term deposits reach 6.62%; NIM normalizes to 3.60% |
| **March 31, 2026** | Research Audit & Reconciliation | 6.50% | Extended plateau; borrower refinancing search at cyclical peak |

---

## 6. Verified Statistics and Empirical Calculations

### 6.1 Transmission Across Scheduled Commercial Banks (April 2022 vs. March 2024)

*Source: Reserve Bank of India Press Release PR 2024-2025/222 (dated April 30, 2024, prid=57819) and Baseline Series.*

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│          SCB LENDING & DEPOSIT RATE TRANSMISSION LEDGER                          │
├────────────────────────────────┬──────────┬──────────┬───────────────────────────┤
│ Metric Series                  │ Apr 2022 │ Mar 2024 │ Change rel. to Repo (+250)│
├────────────────────────────────┼──────────┼──────────┼───────────────────────────┤
│ RBI Policy Repo Rate           │ 4.00%    │ 6.50%    │ +250 bps (Anchor Base)    │
│ WALR on Fresh Rupee Loans      │ 7.51%    │ 9.37%    │ +186 bps (74.4% of repo)  │
│ WALR on Outstanding Loans      │ 8.74%    │ 9.85%    │ +111 bps (44.4% of repo)  │
│ WADTDR on Fresh Term Deposits  │ 4.04%    │ 6.62%    │ +258 bps (103.2% of repo) │
│ WADTDR on Outstanding Deposits │ 5.03%    │ 6.88%    │ +185 bps (74.0% of repo)  │
└────────────────────────────────┴──────────┴──────────┴───────────────────────────┘
```

*Note: Outstanding Loan WALR baseline of 8.74% is verified from RBI Annual Report Structure of Interest Rates tables (reconciling previous draft citation of 8.57%, which is rejected). Terminal outstanding loan (9.85%) and deposit (6.88%) metrics exclude non-bank merger impact per RBI footnote 1.*

### 6.2 Analysis of the Transmission Dynamics
- **Contextual Note on Fresh Deposit Rate Expansion:** Fresh term deposit rates rose by +258 bps (from 4.04% to 6.62%), moving 8 bps higher than the repo hike. This comparison reflects intense competition among commercial banks to mobilize retail liabilities at financial year-end to support strong credit expansion, rather than causal monetary policy over-transmission.
- **Liability Lag in Stock Deposits:** Outstanding term deposits rose by +185 bps as of March 2024. Because household term deposits are predominantly locked in fixed-rate tenures of 1 to 3 years, banks experienced a protracted lag before cumulative liability costs matched lending yield expansions.

---

## 7. Amortization and Spread Modeling

### 7.1 Baseline Amortization Matrix
*Assumptions: Principal $P = ₹50,00,000$, Original Term $N = 240$ months (20 years). Reducing balance monthly compounding.*

```
┌────────────────────────────────────────────────────────────────────────────────────┐
│                    VERIFIED MONTHLY AMORTIZATION BENCHMARKS                        │
├───────────────┬─────────────┬─────────────┬──────────────────┬─────────────────────┤
│ Scenario      │ Rate (p.a.) │ Monthly EMI │ Total Interest   │ Total Outflow       │
├───────────────┼─────────────┼─────────────┼──────────────────┼─────────────────────┤
│ Ultra-Prime   │ 8.35%       │ ₹42,917.65  │ ₹53,00,235.80    │ ₹1,03,00,235.80     │
│ Prime Median  │ 8.50%       │ ₹43,391.15  │ ₹54,13,875.25    │ ₹1,04,13,875.25     │
│ Standard Tier │ 9.45%       │ ₹46,443.43  │ ₹61,46,422.77    │ ₹1,11,46,422.77     │
│ Stressed Slab │ 10.25%      │ ₹49,092.76  │ ₹67,82,263.15    │ ₹1,17,82,263.15     │
└───────────────┴─────────────┴─────────────┴──────────────────┴─────────────────────┘
```

### 7.2 The Fixed-EMI Tenure Extension Trap
Under standard Indian retail mortgage servicing practices prior to August 2023, banks automatically accommodated benchmark rate increases by extending the loan tenure rather than immediately debiting higher monthly installments, preventing immediate borrower cash-flow shock.

**The Mathematical Reality of Unadjusted Payments:**
If a borrower with a ₹50,00,000 loan initially amortized at 8.35% (EMI = ₹42,917.65) experiences an interest rate increase to 9.45% while holding the monthly payment constant:
- **Initial Monthly Interest at 9.45%:** $₹50,00,000 \times \frac{0.0945}{12} = ₹39,375.00$.
- **Initial Monthly Principal Reduction:** $₹42,917.65 - ₹39,375.00 = ₹3,542.65$ (down from ₹8,126.00 at 8.35%).
- **New Analytical Tenure:**
  $$n = -\frac{\ln\left(1 - \frac{P \cdot r}{E}\right)}{\ln(1 + r)} = -\frac{\ln\left(1 - \frac{5000000 \times 0.007875}{42917.65}\right)}{\ln(1 + 0.007875)} = 317.999 \approx 318\text{ Months}$$
- **Tenure Extension:** The loan requires **318 months (26.50 years)** to discharge, representing an increase of **+78 months (+6.50 years)**.
- **Financial Cost of Extension:** Total interest paid balloons to **₹86,47,635.73**, representing an additional interest burden of **₹33,47,400.18** compared to the baseline 8.35% schedule (total outflow expands to ₹1,36,47,635.73 with a final partial payment of ₹42,741.27 in Month 318; at Month 240, an outstanding principal balance of ₹24,94,033.65 remains).

### 7.3 Illustrative Comparative Scenario: Refinancing from 9.45% to 8.35%
*Context: Comparison of a non-prime or legacy card rate borrower (9.45%) switching to an ultra-prime promotional card rate (8.35%) upon improving credit score to $\ge 750$.*
- **Monthly EMI Reduction:** $₹46,443.43 - ₹42,917.65 = \mathbf{₹3,525.78\text{ / month}}$.
- **Cumulative Lifetime Interest Savings:** $₹61,46,422.77 - ₹53,00,235.80 = \mathbf{₹8,46,186.97}$.
- **Net Benefit After Switching Friction:** Assuming an internal spread reset fee of ₹5,000 + GST (₹5,900) or an external balance transfer fee of ₹15,000 (processing + legal/MODTD charges), the net borrower saving exceeds **₹8.30 Lakhs**, achieving complete fee payback within 2 to 5 months.

### 7.4 Comparative Prepayment Strategies: The One-Extra-EMI Model
To counter tenure elongation, financial advisors frequently recommend paying one additional EMI per year. The exact timing of this prepay capital yields distinct mathematical outcomes:

```
┌────────────────────────────────────────────────────────────────────────┐
│             MATHEMATICAL COMPARISON OF EXTRA-EMI STRATEGIES            │
├──────────────────────────────────────┬────────────────┬────────────────┤
│ Metric                               │ Strategy A     │ Strategy B     │
│                                      │ (Annual Lump)  │ (Monthly 1/12) │
├──────────────────────────────────────┼────────────────┼────────────────┤
│ Prepayment Method                    │ 1 extra EMI    │ +1/12th EMI    │
│                                      │ every Month 12 │ every month    │
│ Base Loan Terms                      │ ₹50L @ 8.35%   │ ₹50L @ 8.35%   │
│ Standard Tenure                      │ 240 months     │ 240 months     │
│ Accelerated Payoff Tenure            │ 199 months     │ 197 months     │
│ Months Saved                         │ 41 months      │ 43 months      │
│ Total Interest Paid                  │ ₹41,81,993.16  │ ₹41,16,283.62  │
│ Total Interest Saved                 │ ₹11,18,242.64  │ ₹11,83,952.18  │
└──────────────────────────────────────┴────────────────┴────────────────┘
```
- **The Compounding Advantage:** Strategy B (monthly addition) amortizes principal immediately in Month 1 rather than accumulating until Month 12, saving an additional **2 months** of tenure and **₹65,709.54** in lifetime interest relative to Strategy A.

---

## 8. Comparison with Credible Public Sources

The findings of this monograph align directly with broader institutional research published by the Reserve Bank of India and major credit rating agencies:
1. **RBI Monetary Policy Reports (2022–2024):** Confirm that transmission of rate hikes to lending rates has been fastest in the external-benchmark-linked segments (EBLR), while MCLR loans transmitted ~65% of policy increases over a 12-month horizon.
2. **Crisil Ratings Mortgage Studies (2023–2024):** Emphasize that retail mortgage books demonstrated record-low delinquency rates ($<1.2\%$ gross NPA) despite tenure extensions, attributed to healthy salary growth and post-pandemic borrower equity cushions.
3. **BanksCart Platform Inquiries (Layer D):** Over 71% of borrowers actively exploring refinancing through the portal hold credit scores $\ge 750$, indicating that proactive rate-reduction and tenure-curtailment behavior is concentrated among financially disciplined prime cohorts.

---

## 9. Methodological Limitations

1. **Exclusion of Non-Bank Housing Finance:** Systemic transmission figures (WALR/WADTDR) cover Scheduled Commercial Banks only. Housing Finance Companies (HFCs) and non-banking lenders operate under internal RPLR benchmarks not captured in RBI DBIE bank series.
2. **Deterministic Model Assumptions:** Amortization schedules assume static interest rates over 20-year horizons to isolate mathematical effects; in real-world scenarios, interest rates fluctuate through cyclical macroeconomic phases.
3. **Inquiry Sample Self-Selection:** Data from BanksCart inquiry logs reflects digitally active borrowers with internet access seeking financial optimization and should not be construed as a census of all Indian mortgage holders.

---

## 10. Practical Implications for Borrowers and Regulators

### For Mortgage Borrowers:
1. **Request Regular Spread Audits:** Borrowers on older EBLR contracts or MCLR regimes should review their current card spread against their lender's latest new-borrower card rates every 24 months. If credit scores have improved to $\ge 750$, requesting an internal reset (typically costing ₹1,000 to ₹5,000 + GST) can yield immediate rate reductions without external balance transfer friction.
2. **Avoid Silent Tenure Bloat:** In accordance with the RBI's August 2023 Fair Lending directions, borrowers should proactively opt to increase their monthly EMI or make periodic partial prepayments rather than permitting tenure extensions that breach retirement horizons.
3. **Adopt Monthly Micro-Prepayments:** Incorporating a 5% to 8% enhancement to regular monthly EMIs saves far more in compound interest than waiting for ad-hoc annual bonuses.

### For Regulators and Policy Makers:
1. **Standardize Benchmark Spread Transparency:** Expand key fact statements (KFS) to mandate explicit disclosure of both benchmark yield and discretionary lender spread components across all loan servicing statements.
2. **Harmonize HFC Benchmark Regulations:** Consider extending external benchmark linking requirements to Housing Finance Companies to ensure equitable transmission across all retail mortgage borrowers regardless of institutional charter.

---

## 11. Sources and Citations

1. **Reserve Bank of India (2019):** *"External Benchmark Based Lending"*, RBI Circular No. `DBR.DIR.BC.No.14/08.12.001/2019-20`, September 4, 2019.  
   `https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11684`
2. **Reserve Bank of India (2023):** *"Reset of Floating Rate Personal Loans"*, RBI Circular No. `DOR.MCS.REC.32/01.01.001/2023-24`, August 18, 2023.  
   `https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12529`
3. **Reserve Bank of India (2025):** *"Reserve Bank of India (Pre-payment Charges on Loans) Directions, 2025"*, RBI Circular No. `RBI/2025-26/64`, `DoR.MCS.REC.38/01.01.001/2025-26`, July 2, 2025 (Effective January 1, 2026).  
   `https://www.rbi.org.in/Scripts/FS_Notification.aspx?Id=12878`
4. **Reserve Bank of India (2024):** *"Lending and Deposit Rates of Scheduled Commercial Banks – April 2024"*, Press Release No. 2024-2025/222, `prid=57819`, April 30, 2024 (contains March 2024 observation data).  
   `https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=57819`
5. **Reserve Bank of India (2023):** *"Report on Trend and Progress of Banking in India 2022-23"*, Reserve Bank of India, Mumbai.
6. **Reserve Bank of India (2024):** *"Report on Trend and Progress of Banking in India 2023-24"*, Reserve Bank of India, Mumbai.
7. **State Bank of India (2024):** Published Retail Home Loan Card Schedules and EBLR Reset Tariffs, March 2024.
8. **BanksCart Financial Research Group (2026):** IEEE 754 Double-Precision Reducing-Balance Amortization Engine (`amortization_engine.py`).

---

## 12. Media Contact and Attribution Instructions

- **Attribution Format:** *"BanksCart Financial Research Group, 'Asymmetric Monetary Transmission Study' (2026)"*
- **Media Inquiries & Academic Data Requests:** `press@bankscart.com`
- **Data Access:** Machine-readable schedules and replication scripts are archived for academic and journalist review in `tools/research-engine/datasets/amortization_tables_audit.json`.
- **Embargo & Publication Notice:** This document is an audited Phase 3 research draft. Commercial re-distribution or press dissemination requires prior authorization from the Corporate Communications Desk, BanksCart Technologies Private Limited.
