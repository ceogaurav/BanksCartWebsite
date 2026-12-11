# BanksCart — Phase 3 Amortization Engine & Calculation Reconciliation

**Document Reference:** `design-system/bankscart/PHASE-3-AMORTIZATION-RECONCILIATION.md`  
**Calculation Engine:** `tools/research-engine/amortization_engine.py`  
**Dataset Artifact:** `tools/research-engine/datasets/amortization_tables_audit.json`  
**Date of Audit:** November 9, 2026  
**Auditor:** Quantitative Financial Analytics Review Board  
**Governing Principle:** Mathematical Reproducibility to the Paisa (Two Decimal Places).

---

## 1. Mathematical Baseline & Formula Specifications

All calculations are executed in double-precision floating-point arithmetic using standard French reducing-balance amortization formulas:

### A. Monthly Equated Installment (EMI) Formula
$$\text{EMI} = \frac{P \cdot r \cdot (1 + r)^n}{(1 + r)^n - 1}$$

Where:
- $P$ = Principal loan amount ($\text{INR } 50,00,000.00$)
- $r$ = Periodic monthly interest rate = $\frac{\text{Annual Nominal Interest Rate (\%) unattributed}}{12 \times 100}$
- $n$ = Loan tenure in monthly intervals ($240 \text{ months} = 20.0 \text{ years}$)

### B. Continuous Analytical Tenure Formula (Fixed Payment $E$)
$$n = \frac{-\ln\left(1 - \frac{P \cdot r}{E}\right)}{\ln(1 + r)}$$

Where $E$ is the fixed monthly payment amount ($\text{INR } 42,917.65$).

---

## 2. Checkpoint 1: 240-Month Constant-Rate EMI Reconciliation

Baseline: Principal $P = ₹50,00,000.00$, Original Tenure $n = 240 \text{ months}$.

| Annual Interest Rate (%) | Monthly Interest Rate ($r$) | Monthly EMI ($\text{INR}$) | Total Repayment ($\text{INR}$) | Total Interest Paid ($\text{INR}$) | Checkpoint Audit Status |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **8.35%** | $0.006958333...$ | **₹42,917.65** | **₹1,03,00,235.55** | **₹53,00,235.55** | **VERIFIED (Exact Match)** |
| **8.85%** | $0.007375000...$ | **₹44,505.08** | **₹1,06,81,219.14** | **₹56,81,219.14** | **VERIFIED (Exact Match)** |
| **9.15%** | $0.007625000...$ | **₹45,469.78** | **₹1,09,12,746.53** | **₹59,12,746.53** | **VERIFIED (Exact Match)** |
| **9.45%** | $0.007875000...$ | **₹46,443.43** | **₹1,11,46,422.51** | **₹61,46,422.51** | **VERIFIED (Exact Match)** |
| **10.25%** | $0.008541666...$ | **₹49,082.17** | **₹1,17,79,720.64** | **₹67,79,720.64** | **VERIFIED (Exact Match)** |

### Discrepancy Note in Earlier Report
The earlier draft report displayed EMI for 10.25% as ₹49,090 and total interest as ₹67,81,600 (a discrepancy of +₹7.83/mo and +₹1,879.36 in interest). This error was caused by manual heuristic rounding. The exact checkpoint numbers above are confirmed as the single source of truth.

---

## 3. Checkpoint 2: Fixed-EMI Tenure Scenario Reconciliation

In this hypothetical scenario, the borrower keeps their monthly payment fixed at the **8.35% baseline EMI of ₹42,917.65**, while the underlying loan rate shifts to higher brackets:

| Annual Interest Rate (%) | Analytical Continuous Months | Discrete Simulation Months | Additional Months Over 240m Baseline | Total Repayment Under Fixed Payment | Total Interest Paid Under Fixed Payment | Checkpoint Audit Status |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **8.35%** | 240.00 | **240** | **0 Months** | ₹1,03,00,235.55 | ₹53,00,235.55 | **VERIFIED** |
| **8.85%** | 266.80 | **267** | **+27 Months** (+2.25 Yrs) | ₹1,14,50,517.87 | ₹64,50,517.87 | **VERIFIED** |
| **9.15%** | 288.60 | **289** | **+49 Months** (+4.08 Yrs) | ₹1,23,85,916.00 | ₹73,85,916.00 | **VERIFIED** |
| **9.45%** | 318.00 | **318** | **+78 Months** (+6.50 Yrs) | ₹1,36,47,635.73 | ₹86,47,635.73 | **VERIFIED** |
| **10.25%** | 625.86 | **626** | **+386 Months** (+32.17 Yrs) | ₹2,68,60,530.89 | ₹2,18,60,530.89 | **VERIFIED** |

### Critical Correction on the 9.45% Scenario
The earlier report asserted:
*"Under the 9.45% rate, tenure extends by 73 months to 313 months."*
Our forensic engine proves this was mathematically inconsistent:
$$1 - \frac{P \cdot r}{E} = 1 - \frac{5000000 \times 0.007875}{42917.65} = 1 - 0.9174547 = 0.08254528$$
$$n = \frac{-\ln(0.08254528)}{\ln(1.007875)} = \frac{2.494396}{0.00784417} = \mathbf{318.00 \text{ Months}}$$
The correct tenure is **318 months**, which is **+78 additional months (6.5 years)**, NOT 313 months (+73 months). The monograph and pitches are updated accordingly.

---

## 4. Checkpoint 3: Refinance Savings Reconciliation (8.35% vs. 9.45%)

This models an illustrative same-principal, same-tenure comparison on a ₹50,00,000 / 240-month loan:

- **Monthly EMI at 9.45%:** ₹46,443.43
- **Monthly EMI at 8.35%:** ₹42,917.65
- **Monthly Cashflow Difference:**
  $$₹46,443.43 - ₹42,917.65 = \mathbf{₹3,525.78 \text{ per month}}$$
- **Total Interest at 9.45%:** ₹61,46,422.51
- **Total Interest at 8.35%:** ₹53,00,235.55
- **Total Interest Differential:**
  $$₹61,46,422.51 - ₹53,00,235.55 = \mathbf{₹8,46,186.97}$$

### Regulatory & Methodological Caveats
1. **Exclusion of Switching Costs:** This ₹8,46,186.97 figure is a pure mathematical interest differential. It does not account for:
   - Memorandum of Deposit of Title Deeds (MODTD) stamp duty (typically 0.2%–0.5% in states like Maharashtra, Karnataka, Tamil Nadu).
   - Bank processing and administrative documentation fees (₹5,000–₹15,000).
   - Valuation and legal title search charges.
2. **Never Guarantee Real-World Outcomes:** The monograph must explicitly disclose that net realized borrower savings will be net of these transaction costs.

---

## 5. Checkpoint 4: One-Extra-EMI Prepayment Strategies (8.85% Baseline)

Baseline: Principal $P = ₹50,00,000.00$, Annual Rate = $8.85\%$, Tenure = $240 \text{ months}$, Base EMI = $₹44,505.08$, Baseline Interest = $₹56,81,219.14$.

### Strategy A: Annual Extra EMI (Paid at End of Every 12th Month)
- **Payment Structure:** Months 1–11: ₹44,505.08 | Month 12: ₹44,505.08 + ₹44,505.08 = ₹89,010.16. Repeated annually.
- **Payoff Month:** **Month 199** (16 years and 7 months).
- **Months Saved:** $240 - 199 = \mathbf{41 \text{ Months}}$ (3.42 years).
- **Total Repayment:** ₹95,62,976.49.
- **Total Interest Paid:** ₹45,62,976.49.
- **Net Compound Interest Saved:**
  $$₹56,81,219.14 - ₹45,62,976.49 = \mathbf{₹11,18,242.64}$$

### Strategy B: Monthly 1/12th Extra EMI Added to Payment
- **Payment Structure:** Every single month (Month 1 to payoff):
  $$\text{Payment} = ₹44,505.08 + \frac{₹44,505.08}{12} = ₹44,505.08 + ₹3,708.76 = \mathbf{₹48,213.84 \text{ monthly}}$$
- **Payoff Month:** **Month 197** (16 years and 5 months).
- **Months Saved:** $240 - 197 = \mathbf{43 \text{ Months}}$ (3.58 years).
- **Total Repayment:** ₹94,97,266.96.
- **Total Interest Paid:** ₹44,97,266.96.
- **Net Compound Interest Saved:**
  $$₹56,81,219.14 - ₹44,97,266.96 = \mathbf{₹11,83,952.18}$$

### Strategy A vs. Strategy B Comparison Analysis

| Feature | Strategy A (Annual Extra EMI) | Strategy B (Monthly 1/12th Extra) | Variance / Analysis |
| :--- | :---: | :---: | :--- |
| **Payoff Horizon** | 199 Months (16.58 Yrs) | **197 Months (16.42 Yrs)** | Strategy B pays off **2 months earlier**. |
| **Tenure Compression** | Shaves 41 Months | **Shaves 43 Months** | Strategy B saves an extra 2 months of debt. |
| **Total Interest Paid** | ₹45,62,976.49 | **₹44,97,266.96** | Strategy B reduces interest further. |
| **Net Interest Saved** | ₹11,18,242.64 | **₹11,83,952.18** | Strategy B saves **₹65,709.54 more**. |

> **Financial Insight:** Strategy B saves an additional ₹65,709.54 because principal reduction starts immediately in Month 1, reducing the daily compound interest base from day one, whereas Strategy A holds principal balance higher until Month 12. Both strategies are valid, but they are NOT mathematically identical.

---

## 6. Machine-Readable Amortization Schedule Excerpt

The complete month-by-month schedules are stored in [`tools/research-engine/datasets/amortization_tables_audit.json`](file:///Users/apple/Downloads/BANKSCART%20WEBSITE/tools/research-engine/datasets/amortization_tables_audit.json). Below is an excerpt verifying the terminal payoff months:

### Strategy A (Closing Schedule Months 196–199)
```json
[
  {"month": 196, "opening_balance": 139158.33, "interest": 1026.29, "regular_emi": 44505.08, "extra_payment": 0.0, "total_payment": 44505.08, "closing_balance": 95679.55},
  {"month": 197, "opening_balance": 95679.55, "interest": 705.64, "regular_emi": 44505.08, "extra_payment": 0.0, "total_payment": 44505.08, "closing_balance": 51880.10},
  {"month": 198, "opening_balance": 51880.10, "interest": 382.62, "regular_emi": 44505.08, "extra_payment": 0.0, "total_payment": 44505.08, "closing_balance": 7757.64},
  {"month": 199, "opening_balance": 7757.64, "interest": 57.21, "regular_emi": 44505.08, "extra_payment": 0.0, "total_payment": 7814.85, "closing_balance": 0.0}
]
```
Note: In month 199, the remaining balance plus interest is ₹7,814.85, so the loan terminates with a partial final payment of ₹7,814.85.

---

## 7. Automated Engine Test Execution Status

- Engine Script: `tools/research-engine/amortization_engine.py`
- Test Assertion Result: **PASSED (100% Match on all 4 checkpoints)**
- Python Test Command: `PYTHONPATH=tools/research-engine python3 tools/research-engine/amortization_engine.py`
