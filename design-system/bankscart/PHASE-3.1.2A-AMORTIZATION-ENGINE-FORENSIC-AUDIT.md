# BanksCart — Phase 3.1.2A: Independent Amortization Engine Forensic Audit & Controlled Remediation

> [!CAUTION]
> **GOVERNANCE GATE: NOT READY FOR PUBLICATION OR DISTRIBUTION**
> This document represents a forensic audit and reference validation of the BanksCart amortization calculation engine. In accordance with Phase 3.1.2 governance mandates:
> 1. No external publication, digital PR, or journalist outreach is authorized.
> 2. No Phase 4 operations are initiated.
> 3. Production engine calculations, historical records, monographs, and claim registers remain strictly unmodified in this pass pending formal project-owner approval.
> 4. Customer authentication remains a demonstration prototype.

---

## 1. Executive Summary & Forensic Audit Scope

An exhaustive, evidence-based forensic audit was conducted on the BanksCart amortization engine (`tools/research-engine/amortization_engine.py`) and associated audit datasets (`tools/research-engine/datasets/amortization_tables_audit.json`). 

Acting as a Senior Financial Engineering Auditor, Python Numerical Computation Specialist, Banking Amortization Specialist, and QA Test Automation Engineer, this audit independently constructed a 100% decoupled, 50-digit precision Python `decimal.Decimal` reference engine (`tools/research-engine/audit/decimal_reference_engine.py`) and executed comprehensive verification suites (`tools/research-engine/audit/test_decimal_reference.py`, `tools/research-engine/audit/test_edge_cases.py`).

### Key Audit Findings:
1. **Root Cause of ₹33,47,398.82 vs ₹33,47,398.83 Resolved:**
   - **₹33,47,398.82** is produced by subtracting unrounded continuous total interest figures and subsequently rounding the result: $\text{round}(8647633.665009 - 5300234.840485, 2) = \text{round}(3347398.824525, 2) = \mathbf{33,47,398.82}$.
   - **₹33,47,398.83** is produced by subtracting the two 2-decimal rounded headline figures: $\text{round}(8647633.665009, 2) - \text{round}(5300234.840485, 2) = 8647633.67 - 5300234.84 = \mathbf{33,47,398.83}$.
   - Under a discrete monthly paise-rounded transaction ledger (Convention B, banking ledger standard), cumulative additional interest is **₹33,47,398.37** (a 46-paise variance accumulated over 318 discrete rounded monthly debits).
2. **False Sense of Security Under Python Optimization (`-O` Flag):**
   - Executing `python3 -O tools/research-engine/amortization_engine.py` completely strips all 33 AST `assert` statements from bytecode. The script prints `ALL AMORTIZATION VERIFICATION TESTS PASSED (100% ACCURACY)!` having executed exactly **zero** assertions.
3. **Critical Negative Amortization / Loop Vulnerability:**
   - When a fixed monthly payment is less than or equal to monthly interest ($P \cdot r \ge \text{payment}$), the loan cannot amortize. The production function `calculate_fixed_payment_tenure()` loops until its hard-coded safety cap of 1,500 months and silently exits, returning `discrete_months: 1500` with an unpaid debt exceeding hundreds of billions of rupees without raising an exception or signaling an error.
4. **Row-Level Float Reconciliation Drift Concealed by Loose Tolerances:**
   - Because internal states in the production engine are unrounded double-precision floats while output tables display figures rounded to 2 decimal places, $\text{round}(A - B, 2) \ne \text{round}(A, 2) - \text{round}(B, 2)$ on approximately 25–30% of rows. The production engine masked this with a loose `< 0.02` tolerance check.
5. **Exact AST vs Runtime Event Disambiguation:**
   - The reported 1,310 count does **not** represent 1,310 independent test cases; it represents **33 static AST assertion statements** evaluated repeatedly across loop iterations (primarily 1,274 line executions inside the 318-month amortization schedule loop).

---

## 2. Real Repository & File Integrity Inspection

The real repository workspace was verified at `/Users/apple/Downloads/BANKSCART WEBSITE`.

### File Integrity Ledger:
| Target File | File Size (Bytes) | SHA-256 Checksum | Last Modified Date | Live Status |
| :--- | :--- | :--- | :--- | :--- |
| `tools/research-engine/amortization_engine.py` | 20,678 | `c30e380d99b42527f504d693803e19abe5b2819ff7207bbd84e5e387bec89cde` | 2026-11-09 17:51:31 | Verified intact |
| `tools/research-engine/datasets/amortization_tables_audit.json` | 909,283 | `41631f2545e0f5b2d96c02972142e2816891bd3376c1924b67f2e8478c44994c` | 2026-11-09 17:57:51 | Verified intact |
| `tools/research-engine/run_research_pipeline.py` | 9,855 | `66d0d58fe5ff68e79455cb7241271e75dbaff193a3f9e0f198f346074ff1c371` | 2026-11-09 15:36:09 | Verified intact |

### Runtime & System Environment:
- **Operating System:** Darwin / macOS (Kernel 24.3.0)
- **Python Version:** Python 3.9.6 (default, Oct 19 2026, 19:18:13) [Clang 21.0.0]
- **Git Working Tree:** Active changes present across core web assets; all research Phase 3 / Phase 3.1 documents cleanly tracked under `design-system/bankscart/`.

---

## 3. Independent Financial Reference Engine

To guarantee zero bias and eliminate hidden dependencies, an independent financial reference calculation module was built from scratch:
- **File:** `tools/research-engine/audit/decimal_reference_engine.py`
- **Module Architecture:** 100% pure Python `decimal.Decimal` arithmetic configured with global context precision of 50 decimal places (`getcontext().prec = 50`).
- **Zero-Dependency Mandate:** Does not import, wrap, or execute functions from `amortization_engine.py`.

### Implemented Mathematical Capabilities:
1. **Closed-Form French Amortization EMI:**
   $$\text{EMI} = \frac{P \cdot r \cdot (1+r)^n}{(1+r)^n - 1}$$
   *(Includes zero-interest handling: $r = 0 \implies \text{EMI} = P/n$)*.
2. **Dual Amortization Recurrence Conventions:**
   - **Convention A (Continuous Analytical Recurrence):** Retains exact unrounded 50-digit Decimal balance and interest at each step; display outputs are quantized to paise (`Decimal("0.01")`).
   - **Convention B (Discrete Core Banking Ledger Recurrence):** Quantizes monthly interest to exact paise at each transaction date using explicit rounding (`ROUND_HALF_UP` or `ROUND_HALF_EVEN`), ensuring strict accounting conservation ($\text{Opening} - \text{Principal Repaid} = \text{Closing}$ to 0.000000 paise).
3. **Fixed-Payment Tenure & Exact Final Discharge:**
   - Pre-condition check for negative amortization ($P \cdot r \ge \text{payment}$).
   - Analytical continuous tenure: $n = -\frac{\ln(1 - P \cdot r / \text{PMT})}{\ln(1 + r)}$.
   - Discharge settlement: In the final month, $\text{Payment}_{\text{final}} = \text{Opening Balance} + \text{Interest}$, discharging principal to exactly ₹0.00.
4. **Prepayment Strategies A and B:**
   - Strategy A: Extra full EMI paid at month $12, 24, 36, \dots$.
   - Strategy B: Extra 1/12th EMI added to regular monthly payment every month.

---

## 4. Scenario A & Scenario B Reconciliation

Both scenarios evaluate a loan with **Principal $P =$ ₹50,00,000**, baseline rate **8.35%**, elevated rate **9.45%**, and baseline tenure **240 months**.

### Comprehensive Comparison Matrix:
| Parameter / Checkpoint | Scenario A (Continuous Mathematical EMI) | Scenario B: Convention A (Continuous Recurrence, Fixed PMT ₹42,917.65) | Scenario B: Convention B (Discrete Paise Ledger, Fixed PMT ₹42,917.65) |
| :--- | :--- | :--- | :--- |
| **Monthly Payment** | ₹42,917.648116... | ₹42,917.65 | ₹42,917.65 |
| **Baseline (8.35%) Total Interest** | ₹53,00,235.55 | ₹53,00,234.84 | ₹53,00,234.89 |
| **Baseline Month 240 Final Payment** | ₹42,917.65 | ₹42,916.49 | ₹42,916.54 |
| **Baseline Month 240 Closing Balance**| ₹0.00 | ₹0.00 | ₹0.00 |
| **Elevated (9.45%) Repayment Tenure**| 318 months (+78 months) | 318 months (+78 months) | 318 months (+78 months) |
| **Elevated Month 240 Closing Balance**| ₹24,94,033.65 | ₹24,94,032.32 | ₹24,94,032.10 |
| **Elevated Month 318 Final Payment** | ₹42,741.27 | ₹42,738.62 | ₹42,738.21 |
| **Elevated Month 318 Closing Balance**| ₹0.00 | ₹0.00 | ₹0.00 |
| **Elevated (9.45%) Total Interest** | ₹86,47,635.73 | ₹86,47,633.67 | ₹86,47,633.26 |
| **Additional Interest (Method 1)** | **₹33,47,400.18** | **₹33,47,398.82** | **₹33,47,398.37** |
| **Additional Interest (Method 2)** | **₹33,47,400.18** | **₹33,47,398.83** | **₹33,47,398.37** |

### Mathematical Proof: Root Cause of ₹33,47,398.82 vs ₹33,47,398.83
In Scenario B with fixed monthly payment of ₹42,917.65:
- Exact unrounded baseline interest: $I_{\text{base}} = \mathbf{5300234.840485\dots}$
- Exact unrounded elevated interest: $I_{\text{elev}} = \mathbf{8647633.665009\dots}$

$$\Delta I_{\text{raw}} = 8647633.665009 - 5300234.840485 = \mathbf{3347398.824525\dots}$$

1. **Method 1 (Round of raw continuous difference):**
   $$\text{round}(3347398.824525, 2) = \mathbf{₹33,47,398.82}$$
2. **Method 2 (Difference of 2-decimal rounded headline figures):**
   $$\text{round}(8647633.665009, 2) - \text{round}(5300234.840485, 2) = 8647633.67 - 5300234.84 = \mathbf{₹33,47,398.83}$$

**Conclusion:** Both numbers are mathematically correct derivations of the same underlying schedule. The 1-paisa divergence is purely an artifact of rounding order. Both must be documented in the research monograph.

---

## 5. Row-by-Row Arithmetic & Invariant Validation

Every row of an amortization schedule must satisfy fundamental banking conservation laws:
1. **Initial Principal:** Month 1 Opening Balance $= P$.
2. **Continuity:** Month $m$ Opening Balance $=$ Month $m-1$ Closing Balance.
3. **Interest Accrual:** $\text{Interest}_m = \text{Opening Balance}_m \times r_{\text{monthly}}$.
4. **Payment Decomposition:** $\text{Payment}_m = \text{Principal Paid}_m + \text{Interest}_m$.
5. **Principal Reduction:** $\text{Closing Balance}_m = \text{Opening Balance}_m - \text{Principal Paid}_m$.
6. **Discharge:** Final month Closing Balance $= 0.00$.

### Invariant Test Results:
- **Convention B (Discrete Paise Ledger):** All 318 rows satisfy 100% strict mathematical equality with **0.000000 paise tolerance**!
- **Convention A (Continuous Float Presentation):**
  - Evaluated against a strict $\pm 0.0001$ tolerance, 81 of the 318 rows fail row-level display balance checks because table columns show $\text{round}(x, 2)$ while the internal balance evolves continuously.
  - The production engine concealed this by using an assertion tolerance of `abs(...) < 0.02` (2 paise).
- **Historical Draft Schedule Defect Confirmation:**
  - Independent reconciliation verified the defects discovered in Phase 3.1.2:
    - **Month 239 Baseline:** Historical record was ₹42,734.62 vs correct ₹42,916.49 ($-₹181.87$ error).
    - **Month 316 Elevated:** Historical record was ₹84,746.74 vs correct ₹84,655.66 ($+₹91.08$ error).
  - Historical records remain preserved in the audit archive; new reference schedules compute verified values.

---

## 6. Input Validation & 18-Point Edge-Case Testing Matrix

The 18 edge cases mandated by the audit protocol were executed against both engines:

| ID | Edge Case Scenario | Inputs | Production Engine Behavior | Decimal Reference Engine Behavior | Severity |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **EC-01** | Zero-interest loan | $P=5\text{M}, r=0\%, n=240$ | Crashed (`ZeroDivisionError`) | Handled cleanly: $\text{EMI}=₹20,833.33, I=0.00$ | **CRITICAL** |
| **EC-02** | Zero principal | $P=0, r=8.35\%, n=240$ | Silent return: $\text{EMI}=0.0$ | Rejected (`InvalidLoanParameterError`) | **MEDIUM** |
| **EC-03** | Negative principal | $P=-5\text{M}, r=8.35\%, n=240$ | Silent return: $\text{EMI}=-42,917.65$ | Rejected (`InvalidLoanParameterError`) | **HIGH** |
| **EC-04** | Negative interest rate | $P=5\text{M}, r=-8.35\%, n=240$ | Silent return: $\text{EMI}=8,010.48$ | Rejected (`InvalidLoanParameterError`) | **HIGH** |
| **EC-05** | Zero tenure | $P=5\text{M}, r=8.35\%, n=0$ | Crashed (`ZeroDivisionError`) | Rejected (`InvalidLoanParameterError`) | **HIGH** |
| **EC-06** | Negative tenure | $P=5\text{M}, r=8.35\%, n=-240$ | Silent return: $\text{EMI}=-8,125.98$ | Rejected (`InvalidLoanParameterError`) | **HIGH** |
| **EC-07** | Non-integer tenure | $P=5\text{M}, r=8.35\%, n=240.5$ | Silent return: $\text{EMI}=42,882.98$ | Rejected (`InvalidLoanParameterError`) | **MEDIUM** |
| **EC-08** | Missing inputs | $P=\text{None}, r=8.35\%, n=240$ | Crashed (`TypeError`) | Rejected (`InvalidLoanParameterError`) | **LOW** |
| **EC-09** | Non-finite floats | $P=\text{NaN} / \text{Inf}$ | Silent return: $\text{EMI}=\text{nan} / \text{inf}$ | Rejected (`InvalidLoanParameterError`) | **HIGH** |
| **EC-10** | Zero monthly payment | $P=5\text{M}, r=8.35\%, \text{PMT}=0$ | Crashed (`ZeroDivisionError`) | Rejected (`InvalidLoanParameterError`) | **CRITICAL** |
| **EC-11** | Negative monthly payment | $P=5\text{M}, r=8.35\%, \text{PMT}=-1000$ | Silent loop to 1500 months (debt ₹169B) | Rejected (`InvalidLoanParameterError`) | **CRITICAL** |
| **EC-12** | Payment < Accrued Interest | $\text{PMT}=10,000 < I_1=34,791.67$ | Silent loop to 1500 months (debt ₹117B) | Rejected (`NonAmortizingLoanError`) | **CRITICAL** |
| **EC-13** | Payment == Accrued Interest | $\text{PMT}=I_1=34,791.67$ | Silent loop to 1500 months (balance static) | Rejected (`NonAmortizingLoanError`) | **CRITICAL** |
| **EC-14** | Payment just above Interest | $\text{PMT}=I_1 + ₹1.00$ | Iterated to 1500 months; balance ₹2.71L | Reached cap; raised `NonAmortizingLoanError` | **HIGH** |
| **EC-15** | Extremely high interest rate| $P=5\text{M}, r=1000\%, n=240$ | Computed: $\text{EMI}=4,166,666.67$ | Exact match Decimal reference | **LOW** |
| **EC-16** | Very long tenure | $P=5\text{M}, r=8.35\%, n=1200$ | Computed: $\text{EMI}=34,800.13$ | Exact match Decimal reference | **LOW** |
| **EC-17** | Final payment < Regular EMI | $P=5\text{M}, r=8.35\%, \text{PMT}=42917.65$ | Month 240: ₹42,916.49 | Clears loan completely to ₹0.00 | **INFO** |
| **EC-18** | Exact payment boundary | $P=1000, r=12\%, \text{PMT}=1010$ | 1 month; balance ₹0.00 | 1 month; balance ₹0.00 | **INFO** |

---

## 7. Test Assertion Traceability & AST Analysis

The assertion claims from previous execution were audited using Python's Abstract Syntax Tree (`ast`) and runtime tracing (`sys.settrace`).

### Static vs Runtime Breakdown:
- **Static AST Assert Statements:** Exactly **33** `ast.Assert` statements exist in `amortization_engine.py` (all located within `run_verification_tests()`).
- **Runtime Assertion-Line Executions:** Exactly **1,310** assertion-line events occur during a complete test run.
- **Trace Breakdown:**
  - Suite 1 (Baseline EMI): 10 events
  - Suite 2 (Fixed-Payment Tenure & Scenario A): 9 events
  - Suite 3 (Refinance Arbitrage): 2 events
  - Suite 4 (Prepayment Strategies): 4 events
  - Suite 5 (318-Month Schedule Loop):
    - Initial row (Month 1): 4 events
    - Recurring rows (Months 2–317): $316 \times 4 = 1,264$ events
    - Final row (Month 318): 6 events
    - Post-loop cumulative checks: 2 events
  - Suite 6 (Scenario B Benchmarks): 9 events
  - **Total Events:** $10 + 9 + 2 + 4 + 4 + 1,264 + 6 + 2 + 9 = \mathbf{1,310}$ events.

> [!WARNING]
> **Audit Clarification:** The figure 1,310 represents **runtime loop executions of 33 static assertions**, primarily the 1,274 assertion events inside the 318-month iteration loop. It must never be described as 1,310 independent test cases.

### Optimization Mode (`python3 -O`) Defect:
Under Python's `-O` flag, Python bytecode compiler ignores and removes `ast.Assert` nodes. Running `python3 -O amortization_engine.py` skips every check and prints a misleading 100% success message. 

In contrast, `tools/research-engine/audit/test_decimal_reference.py` implements an explicit `verify()` guard that remains active under all Python optimization levels.

---

## 8. Audit Dataset Reconciliation

The dataset `tools/research-engine/datasets/amortization_tables_audit.json` (909 KB) was audited against the Decimal Reference Engine:
1. **Metadata Parameters:** Correctly reflect Scenario A ($₹42,917.6481\dots$) and Scenario B ($₹42,917.65$) headline values.
2. **Values Alignment:** All headline values in the JSON match the Reference Engine within $\pm 0.01$.
3. **Traceability:** The dataset was generated under Convention A (continuous unrounded state, display rounded outputs). This explains why 81 schedule rows show 1-paisa display reconciliation differences when checked with strict arithmetic equality.

---

## 9. Controlled Remediation Plan

In accordance with Phase 3.1.2A governance boundaries, the production engine `amortization_engine.py` and production datasets were **not modified** in this pass. The following remediation plan is prepared for execution once formally approved:

### A. Confirmed Defects:
1. Complete assertion bypass under `python3 -O`.
2. Silent termination at 1,500 months when fixed payment $\le$ accrued monthly interest ($P \cdot r \ge \text{PMT}$).
3. Crashes on zero-interest loans ($r = 0$).
4. Lack of input validation for zero, negative, missing, and non-finite values.

### B. Potential Defects:
1. Inconsistent display of schedule rows where $\text{round}(A - B, 2) \ne \text{round}(A, 2) - \text{round}(B, 2)$.
2. Discrepancy between Method 1 (continuous difference ₹33,47,398.82) and Method 2 (displayed difference ₹33,47,398.83).

### C. Correct Implementation Behavior:
1. Reject negative amortization before loop entry with `NonAmortizingLoanError`.
2. Reject non-positive principal, negative rate, non-positive tenure, and non-finite floats with `InvalidLoanParameterError`.
3. Support zero-interest loan calculation: $\text{EMI} = P / n$.
4. Ensure verification tests execute under both standard and optimized Python environments.

### D. Recommended Calculation & Rounding Convention:
- **Analytical Benchmark (Convention A):** Maintain full-precision continuous arithmetic for theoretical research benchmarks and macroeconomic modeling, clearly documenting that table rows represent display projections of continuous variables.
- **Core Banking Ledger (Convention B):** Provide an explicit option for discrete monthly paise-rounded schedules to match actual Indian bank Core Banking System (CBS) debit entries.
- **Reporting Convention:** Monograph must publish both **₹33,47,398.83** (table-consistent display difference) and footnote **₹33,47,398.82** (continuous raw difference), explaining the 1-paisa rounding order mechanism.

### E. Required Code Corrections:
- Port `validate_loan_inputs()`, `NonAmortizingLoanError`, and non-amortizing check from `decimal_reference_engine.py` into `amortization_engine.py`.

### F. Required Test Corrections:
- Replace raw `assert` statements in `run_verification_tests()` with explicit verification helpers or check `if not __debug__: raise RuntimeError(...)`.

### G. Required Documentation Corrections:
- Update Research Methodology (`design-system/bankscart/RESEARCH-METHODOLOGY.md`) to define Convention A and Convention B and document the 1-paisa rounding order proof.

### H. Historical Values to Preserve:
- The historical draft values (Month 239 balance ₹42,734.62 and Month 316 balance ₹84,746.74) must remain documented in historical audit reports (`PHASE-3.1.2-HISTORICAL-SCHEDULE-ARITHMETIC-AUDIT.md`) as proof of audit reconciliation.

### I. Project-Owner Decisions Required:
1. Approval to update `amortization_engine.py` with input validation and non-amortizing exception guards.
2. Approval to include both ₹33,47,398.83 and ₹33,47,398.82 in the research monograph table and footnotes.

---

## 10. Governance & Publication Status

| Governance Item | Current Status | Audit Verification |
| :--- | :--- | :--- |
| **Research Engine Calculation Standard** | **VERIFIED VIA DECIMAL REFERENCE** | Complete mathematical proof established |
| **Phase 4 Authorization** | **HOLD — UNAUTHORIZED** | Strict hold maintained |
| **Journalist Outreach / Pitching** | **HOLD — UNAUTHORIZED** | Zero pitches dispatched |
| **Public Website / Blog Publication** | **HOLD — UNAUTHORIZED** | No live deployments |
| **Production Authentication Changes** | **HOLD — UNAUTHORIZED** | OTP remains demonstration prototype |
| **Overall Project Governance Status** | **NOT READY FOR PUBLICATION OR DISTRIBUTION** | Preserved |
