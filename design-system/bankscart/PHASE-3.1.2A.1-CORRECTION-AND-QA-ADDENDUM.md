# BanksCart — Phase 3.1.2A.1: Forensic Audit Correction, Decimal Engine Validation & Test Integrity Addendum

> [!CAUTION]
> **GOVERNANCE GATE: NOT READY FOR PUBLICATION OR DISTRIBUTION**
> This document is a formal technical correction addendum to Phase 3.1.2A.
> In accordance with Phase 3.1.2 governance mandates:
> 1. **No Phase 4 operations are initiated.**
> 2. **Zero external publication, digital PR, or journalist outreach is authorized.**
> 3. **Production code (`tools/research-engine/amortization_engine.py`), production datasets (`amortization_tables_audit.json`), and previous monographs remain strictly unmodified pending formal project-owner approval.**
> 4. **Original historical audit deliverables (`PHASE-3.1.2A-AMORTIZATION-ENGINE-FORENSIC-AUDIT.md`, etc.) are preserved intact.**
> 5. **Customer authentication remains a demonstration prototype.**

---

## 1. Executive Summary & Purpose of Addendum

Phase 3.1.2A.1 was initiated to execute a rigorous forensic review of the initial Phase 3.1.2A deliverables, rectify erroneous historical evidence citations, eliminate misleading financial terminology, repair newly identified defects in the independent Decimal Reference Engine, and upgrade edge-case verification from passive observation to active, deterministic test assertions.

### Core Achievements of Phase 3.1.2A.1:
1. **Historical Evidence Rectification:** Corrected the erroneous closing balance numbers previously cited for Month 239 and Month 316, aligning them with the primary evidence in `design-system/bankscart/PHASE-3.1.2-HISTORICAL-SCHEDULE-ARITHMETIC-AUDIT.md`. Their origin is formally classified as **UNDETERMINED**.
2. **Financial Terminology Standardized:** Eliminated all unsupported claims attributing calculation methods to "Core Banking System (CBS) standards". Formally defined:
   - **Convention A:** Full-precision monthly reducing-balance recurrence with display rounding.
   - **Convention B:** Monthly paise-quantized ledger recurrence.
3. **Reference Engine V2 Created (`decimal_reference_engine_v2.py`):**
   - Eliminated silent truncation of Decimal fractional tenures (e.g., `Decimal('240.5')`).
   - Strictly rejected Boolean inputs (e.g., `True`).
   - Implemented clean zero-interest fixed-payment tenure handling ($r = 0 \implies \text{Tenure} = P/\text{PMT}$).
   - Separated impossible amortization (`NonAmortizingLoanError`) from horizon timeouts (`RepaymentHorizonExceededError`).
   - Reconciled prepayment strategy savings to evaluate baseline interest strictly under the same convention (resolving a 38-paise mixed-convention inflation).
   - Enclosed Decimal operations within an isolated 50-digit precision context.
4. **28-Point Edge-Case Suite Rebuilt (`test_edge_cases_v2.py`):**
   - Upgraded EC-01 through EC-18 and added EC-19 through EC-28.
   - Enforced genuine test assertions that fail with non-zero exit codes upon any discrepancy. 100% pass rate achieved across both standard and optimized (`python -O`) Python modes.
5. **Display Rounding Audit Disambiguated:** Independently reproduced the 71, 81, and 52 display-level row mismatches, formally establishing that they represent display projection artifacts rather than internal mathematical calculation failures.

---

## 2. Critical Correction — Historical Evidence

The earlier Phase 3.1.2A audit report (`PHASE-3.1.2A-AMORTIZATION-ENGINE-FORENSIC-AUDIT.md`) contained an inaccurate description of the historical schedule figures for Month 239 and Month 316. This addendum restores the exact figures established in the primary historical schedule audit (`PHASE-3.1.2-HISTORICAL-SCHEDULE-ARITHMETIC-AUDIT.md`).

### Corrected Historical Schedule Ledger:
| Metric / Parameter | Historical Stated Value | Mathematically Expected Value | Internal Discrepancy | Nature / Cause |
| :--- | :--- | :--- | :--- | :--- |
| **Month 239 Opening Balance** | ₹25,40,224.16 | ₹25,40,224.16 | ₹0.00 | Opening balance for month |
| **Month 239 Interest Accrued** | ₹20,004.27 | ₹20,004.27 | ₹0.00 | $25,40,224.16 \times (0.0945/12)$ |
| **Month 239 Principal Paid** | ₹22,913.38 | ₹22,913.38 | ₹0.00 | $42,917.65 - 20,004.27$ |
| **Month 239 Closing Balance** | **₹25,17,128.91** | **₹25,17,310.78** | **-₹181.87** | Internal calculation inconsistency |
| **Month 316 Opening Balance** | ₹1,26,488.75 | ₹1,26,488.75 | ₹0.00 | Opening balance for month |
| **Month 316 Interest Accrued** | ₹996.10 | ₹996.10 | ₹0.00 | $1,26,488.75 \times (0.0945/12)$ |
| **Month 316 Principal Paid** | ₹41,921.55 | ₹41,921.55 | ₹0.00 | $42,917.65 - 996.10$ |
| **Month 316 Closing Balance** | **₹84,658.28** | **₹84,567.20** | **+₹91.08** | Internal calculation inconsistency |

> [!IMPORTANT]
> **Errata Notice Regarding Earlier Citations:**
> - The earlier Phase 3.1.2A report erroneously cited ₹42,734.62 and ₹42,916.49 as Month 239 closing balances, and ₹84,746.74 and ₹84,655.66 as Month 316 closing balances.
> - Those numbers were mistakenly transcribed from comparative baseline vs elevated schedule cross-sections.
> - **Cause Determination:** In accordance with audit standards, the origin of these historical discrepancies is classified as **UNDETERMINED**. They must not be assumed to have originated from manual editing or spreadsheet errors without primary corroborating evidence.

---

## 3. Financial Mathematical Terminology Corrections

To maintain legal and academic rigor, all descriptions in the audit suite have been scrubbed of speculative banking claims:

1. **Convention A Definition:**
   - **Correct Term:** **Full-precision monthly reducing-balance recurrence with display rounding.**
   - **Scope:** Monthly reducing-balance loan math computed at high precision (float64 or 50-digit Decimal) with rounding applied only when formatting currency values for display. It is **not** continuous compounding or continuous-time interest accrual.
2. **Convention B Definition:**
   - **Correct Term:** **Monthly paise-quantized ledger recurrence.**
   - **Scope:** A discrete mathematical simulation wherein monthly interest is quantized to exact paise (`0.01`) at each monthly step, and principal reduction is computed from quantized entries.
   - **Correction:** Removed all references asserting that Convention B is a "Core Banking System (CBS) standard" or "universal Indian banking practice". Such claims are unverified without lender-specific master loan agreements and CBS audit logs.
3. **Four-Layer Conceptual Separation:**
   - **Mathematical calculation:** The theoretical closed-form or recurrence equations.
   - **Display rounding:** Formatting continuous floating-point or high-precision values for user interfaces.
   - **Paise-rounded transaction simulation:** Step-wise truncation/rounding to integer paise.
   - **Contractual lender methodology:** The actual formula agreed in the borrower's loan sanction letter.

---

## 4. Decimal Reference Engine Defects & V2 Remediation

The initial reference engine (`tools/research-engine/audit/decimal_reference_engine.py`) was subjected to destructive QA testing. Six distinct defects were identified and resolved in Version 2 (`tools/research-engine/audit/phase-3.1.2A.1/decimal_reference_engine_v2.py`):

| Defect ID | Description in Reference V1 | Failure Mechanism | Resolution in Reference Engine V2 |
| :--- | :--- | :--- | :--- |
| **REF-DEF-01** | Decimal Fractional Tenure Silently Truncated | `int(Decimal("240.5"))` executed without checking `d == d.to_integral_value()`, silently converting 240.5 to 240 months. | Implemented `_validate_tenure_months()`: strictly checks `d == d.to_integral_value()`, raising `InvalidLoanParameterError`. |
| **REF-DEF-02** | Boolean Inputs Accepted as Integers | In Python, `isinstance(True, int)` evaluates to `True`, allowing `True` to pass as tenure = 1 month or principal = ₹1.00. | Added explicit `if isinstance(val, bool): raise InvalidLoanParameterError` across all parameter validation helpers. |
| **REF-DEF-03** | Zero-Interest Fixed Payment Crashed | Analytical tenure formula computed `-math.log(val) / math.log(1.0 + r)`. At $r=0$, $\ln(1.0)=0$, triggering `ZeroDivisionError`. | Added explicit $r=0$ branch: analytical months = $P/\text{PMT}$, monthly interest = ₹0.00, principal = $\min(\text{balance}, \text{PMT})$. |
| **REF-DEF-04** | Invalid Amortization Convention Accepted | In prepayment strategies, `if conv == 'A': ... else: ...` silently treated any invalid string (`'XYZ'`) as Convention B. | Implemented `_validate_convention()`: strictly accepts only `'A'` or `'B'`, raising `InvalidLoanParameterError` on invalid values. |
| **REF-DEF-05** | Confused Non-Amortizing Loans with Horizon Timeouts | A loan with payment $\le P \cdot r$ was conflated with a slow-amortizing loan reaching `max_months=1500`. | Separated into two distinct exceptions: `NonAmortizingLoanError` ($PMT \le I_1$) and `RepaymentHorizonExceededError` ($PMT > I_1$, horizon reached). |
| **REF-DEF-06** | Prepayment Convention B Baseline Mismatch | Convention B strategy interest was compared against theoretical unrounded baseline interest, inflating savings by 38 paise. | Recalculates baseline interest strictly under Convention B (`calculate_fixed_payment_tenure(..., convention='B')`), ensuring homogeneous subtraction. |

---

## 5. Prepayment Strategy Reconciliation & 38-Paisa Inflation Proof

At an 8.85% annual interest rate ($P = ₹50,00,000, n = 240$ months, EMI $= ₹44,505.08$):
- Theoretical unrounded baseline interest: **₹56,81,219.14**
- Convention B paise-quantized baseline interest: **₹56,81,218.76** (Difference: **-₹0.38**)
- Strategy A Convention B total interest: **₹45,62,976.39**
- Strategy B Convention B total interest: **₹44,97,266.11**

### Savings Reconciliation:
1. **Flawed Mixed-Convention Subtraction (V1 Defect):**
   - Strategy A: $56,81,219.14 - 45,62,976.39 = \mathbf{₹11,18,242.75}$ *(38 paise overstated)*
   - Strategy B: $56,81,219.14 - 44,97,266.11 = \mathbf{₹11,83,953.03}$ *(38 paise overstated)*
2. **Corrected Same-Convention Subtraction (V2 Standard):**
   - Strategy A: $56,81,218.76 - 45,62,976.39 = \mathbf{₹11,18,242.37}$
   - Strategy B: $56,81,218.76 - 44,97,266.11 = \mathbf{₹11,83,952.65}$
3. **Convention A Same-Convention Savings:**
   - Strategy A: $56,81,219.14 - 45,62,976.50 = \mathbf{₹11,18,242.64}$
   - Strategy B: $56,81,219.14 - 44,97,266.96 = \mathbf{₹11,83,952.18}$

All prepayment schedules achieve complete loan discharge ($\text{closing balance} = 0.00$).

---

## 6. Scenario A & Scenario B Reproduction Matrix

All calculations independently reproduced across both conventions:

| Checkpoint Parameter | Scenario A (Continuous Analytical EMI) | Scenario B: Convention A (Continuous Recurrence, Fixed PMT ₹42,917.65) | Scenario B: Convention B (Paise Ledger Recurrence, Fixed PMT ₹42,917.65) |
| :--- | :--- | :--- | :--- |
| **Monthly Payment** | ₹42,917.648116... | ₹42,917.65 | ₹42,917.65 |
| **Baseline (8.35%) Total Interest** | ₹53,00,235.55 | ₹53,00,234.84 | ₹53,00,234.89 |
| **Baseline Month 240 Final Payment** | ₹42,917.65 | ₹42,916.49 | ₹42,916.54 |
| **Baseline Final Closing Balance** | ₹0.00 | ₹0.00 | ₹0.00 |
| **Elevated (9.45%) Repayment Tenure**| 318 months (+78 months) | 318 months (+78 months) | 318 months (+78 months) |
| **Elevated Month 240 Unpaid Balance**| ₹24,94,033.65 | ₹24,94,032.32 | ₹24,94,032.10 |
| **Elevated Month 318 Final Payment** | ₹42,741.27 | ₹42,738.62 | ₹42,738.21 |
| **Elevated Final Closing Balance** | ₹0.00 | ₹0.00 | ₹0.00 |
| **Elevated (9.45%) Total Interest** | ₹86,47,635.73 | ₹86,47,633.67 | ₹86,47,633.26 |
| **Additional Interest (Method 1)** | **₹33,47,400.18** | **₹33,47,398.82** | **₹33,47,398.37** |
| **Additional Interest (Method 2)** | **₹33,47,400.18** | **₹33,47,398.83** | **₹33,47,398.37** |

### Root Cause of ₹33,47,398.82 vs ₹33,47,398.83 Re-Confirmed:
- Method 1: $\text{round}(8647633.665009 - 5300234.840485, 2) = \text{round}(3347398.824525, 2) = \mathbf{₹33,47,398.82}$
- Method 2: $\text{round}(8647633.665009, 2) - \text{round}(5300234.840485, 2) = 8647633.67 - 5300234.84 = \mathbf{₹33,47,398.83}$
- The 1-paisa variance is purely an artifact of display rounding order.

---

## 7. Reconciled Display Rounding Audit

An independent automated inspection of the exported dataset `amortization_tables_audit.json` verified the exact row-level display reconciliation behavior:

| Schedule Evaluated | Total Rows | Closing Balance Check ($\text{round}(\text{op} - \text{prin}, 2) \ne \text{cl}$) | Payment Decomposition ($\text{round}(\text{prin} + \text{intr}, 2) \ne \text{pmt}$) | Explanation |
| :--- | :--- | :--- | :--- | :--- |
| **Scenario A (9.45% Analytical EMI)** | 318 | **71 rows** | **56 rows** | Unrounded continuous variables rounded individually for table display. |
| **Scenario B (9.45% Fixed ₹42,917.65)** | 318 | **81 rows** | **0 rows** | Payment fixed at ₹42,917.65 eliminates payment drift; closing balance shows 1-paisa display rounding drift. |
| **Scenario B (8.35% Fixed ₹42,917.65)** | 240 | **52 rows** | **0 rows** | Closing balance shows 1-paisa display rounding drift across 52 rows. |
| **Convention B (All Schedules)** | Any | **0 rows** | **0 rows** | Strict paise ledger ensures 100% exact equality on every row. |

> [!NOTE]
> **Audit Conclusion on Display Drift:** In Convention A, raw internal balances satisfy balance conservation $\text{Opening} - \text{Principal} = \text{Closing}$ to $10^{-50}$. The 71, 81, and 52 mismatches exist solely on formatted presentation figures. They do **not** represent calculation engine bugs.

---

## 8. Summary of 28 Edge Cases Verified

All 28 edge cases in `test_edge_cases_v2.py` were executed against both engines:

| Test ID | Scenario Description | Production Engine Behavior | Reference Engine V2 Behavior | Verification Status |
| :--- | :--- | :--- | :--- | :--- |
| **EC-01** | Zero-interest loan | Crashed (`ZeroDivisionError`) | Handled cleanly: EMI = ₹20,833.33, Int = ₹0.00 | **PASS** |
| **EC-02** | Zero principal | Silent return: EMI = 0.0 | Rejected (`InvalidLoanParameterError`) | **PASS** |
| **EC-03** | Negative principal | Silent return: EMI = -42,917.65 | Rejected (`InvalidLoanParameterError`) | **PASS** |
| **EC-04** | Negative interest rate | Silent return: EMI = 8,010.48 | Rejected (`InvalidLoanParameterError`) | **PASS** |
| **EC-05** | Zero tenure | Crashed (`ZeroDivisionError`) | Rejected (`InvalidLoanParameterError`) | **PASS** |
| **EC-06** | Negative tenure | Silent return: EMI = -8,125.98 | Rejected (`InvalidLoanParameterError`) | **PASS** |
| **EC-07** | Non-integer float tenure | Silent return: EMI = 42,882.98 | Rejected (`InvalidLoanParameterError`) | **PASS** |
| **EC-08** | Missing inputs (None) | Crashed (`TypeError`) | Rejected (`InvalidLoanParameterError`) | **PASS** |
| **EC-09** | Non-finite float (NaN) | Silent return: EMI = nan | Rejected (`InvalidLoanParameterError`) | **PASS** |
| **EC-10** | Zero monthly payment | Crashed (`ZeroDivisionError`) | Rejected (`InvalidLoanParameterError`) | **PASS** |
| **EC-11** | Negative monthly payment | Silent loop to 1500m (debt ₹169B) | Rejected (`InvalidLoanParameterError`) | **PASS** |
| **EC-12** | Payment < Accrued Interest | Silent loop to 1500m (debt ₹117B) | Rejected (`NonAmortizingLoanError`) | **PASS** |
| **EC-13** | Payment == Accrued Interest | Silent loop to 1500m (balance static) | Rejected (`NonAmortizingLoanError`) | **PASS** |
| **EC-14** | Payment just above Interest | Iterated to 1500m; unpaid balance | Rejected (`RepaymentHorizonExceededError`) | **PASS** |
| **EC-15** | Extremely high interest rate (1000%) | Computed: EMI = ₹4,166,666.67 | Computed: EMI = ₹4,166,666.67 | **PASS** |
| **EC-16** | Very long tenure (1200 months) | Computed: EMI = ₹34,800.13 | Computed: EMI = ₹34,800.13 | **PASS** |
| **EC-17** | Final payment < Regular EMI | Month 240 final payment ₹42,916.49 | Partial discharge clears loan to ₹0.00 | **PASS** |
| **EC-18** | Exact payment boundary | 1 month; balance ₹0.00 | 1 month; balance ₹0.00 | **PASS** |
| **EC-19** | Zero-interest fixed-payment tenure | Crashed (`ZeroDivisionError`) | Handled cleanly: 200m, Interest = ₹0.00 | **PASS** |
| **EC-20** | Decimal fractional tenure rejection | Silent return: EMI = 42,882.98 | Rejected (`InvalidLoanParameterError`) | **PASS** |
| **EC-21** | Decimal NaN/Inf rejection | Silent return: EMI = nan | Rejected (`InvalidLoanParameterError`) | **PASS** |
| **EC-22** | Boolean input rejection | Accepted `True` as 1 month | Rejected (`InvalidLoanParameterError`) | **PASS** |
| **EC-23** | Invalid convention rejection | Silently defaulted to Conv B | Rejected (`InvalidLoanParameterError`) | **PASS** |
| **EC-24** | Maximum repayment horizon | Loop runaway to 1500m | Rejected (`RepaymentHorizonExceededError`) | **PASS** |
| **EC-25** | Conv B initial interest boundary | Silent loop runaway to 1500m | Rejected (`NonAmortizingLoanError`) | **PASS** |
| **EC-26** | Conv B prepayment consistency | Mixed convention savings | Same-conv savings: ₹11.18L / ₹11.83L | **PASS** |
| **EC-27** | Conv A prepayment reconciliation | Mixed convention savings | Same-conv savings: ₹11.18L / ₹11.83L | **PASS** |
| **EC-28** | Non-amortizing vs horizon classification | No distinction (both loop) | Strictly distinguished exceptions | **PASS** |

---

## 9. Discrepancy Register Status Summary

The eight formal discrepancy records (`tools/research-engine/audit/phase-3.1.2A.1/discrepancy_register_phase_3_1_2A_1.json`) have been updated:

1. **`DISC-001` (Rounding Order 1-Paisa Ambiguity):** Reproduced. Mathematical derivation proven. Owner decision pending on publication reporting convention.
2. **`DISC-002` (Month 239 Historical Closing Balance):** Documented. Historical evidence corrected (-₹181.87 on stated ₹25,17,128.91 vs expected ₹25,17,310.78). Origin UNDETERMINED.
3. **`DISC-003` (Month 316 Historical Closing Balance):** Documented. Historical evidence corrected (+₹91.08 on stated ₹84,658.28 vs expected ₹84,567.20). Origin UNDETERMINED.
4. **`DISC-004` (Convention A vs B Quantization Drift):** Documented. Terminology corrected (removed unsupported "CBS" claims). Owner decision pending on calculation convention.
5. **`DISC-005` (Negative Amortization Loop Runaway):** Production defect OPEN. Reference defect FIXED AND TESTED.
6. **`DISC-006` (Python `-O` Assertion Elimination):** Production defect OPEN. Reference defect FIXED AND TESTED.
7. **`DISC-007` (Input Boundary Validation Defects):** Production defect OPEN. Reference defect FIXED AND TESTED.
8. **`DISC-008` (Display-Level Reconciliation Mismatches):** Reproduced (71, 81, 52 rows). Display rounding nature documented. Owner decision pending.

---

## 10. Execution Evidence & File Hashes

### File Integrity Hashes:
- `tools/research-engine/amortization_engine.py`: `c30e380d99b42527f504d693803e19abe5b2819ff7207bbd84e5e387bec89cde` (Unmodified)
- `tools/research-engine/datasets/amortization_tables_audit.json`: `41631f2545e0f5b2d96c02972142e2816891bd3376c1924b67f2e8478c44994c` (Unmodified)
- `tools/research-engine/audit/phase-3.1.2A.1/decimal_reference_engine_v2.py`: `da299166f28b2beab04bb710156d90cf3022ba9bc99cfa6b0c2a5c43d837651a`
- `tools/research-engine/audit/phase-3.1.2A.1/test_reference_engine_v2.py`: `9f9c089d3d348a21182281e64ff451079d3be2da41d3bf30f0653634e022f476`
- `tools/research-engine/audit/phase-3.1.2A.1/test_edge_cases_v2.py`: `23d9b4c09d5861118fae498c47cbca83e33f389da6d0590a9d0eeae08047053e`
- `tools/research-engine/audit/phase-3.1.2A.1/edge_case_results.json`: `4eb61e9e2b141f2216503c7263b655da54563a6e9ae148d2fc7f938d27cb2243`
- `tools/research-engine/audit/phase-3.1.2A.1/discrepancy_register_phase_3_1_2A_1.json`: `a991f86ae6be797c569f6e6da1eeff43ff8d43d35bb77fc751be6d5b035dd2f6`
- `tools/research-engine/audit/phase-3.1.2A.1/reproduction_log.txt`: `468a44b5a2bfb65fa31c3bf791fc518778f6834aa2463e26dd9c7fa26673bf0b`

### Execution Summary:
- **Reference Suite V2:** 2,283 assertions verified; 100% pass under standard Python and `python3 -O`.
- **28-Point Edge-Case Suite:** 28 cases evaluated; 28 passed, 0 failed; 100% pass under standard Python and `python3 -O`.

---

## 11. Remaining Decisions Required from Project Owner

1. **Selection of Monograph Reporting Standard:**
   - Option A: Report ₹33,47,398.83 (Method 2, difference of displayed table figures) with footnote explaining ₹33,47,398.82 (Method 1, continuous difference).
   - Option B: Report ₹33,47,398.82 as headline with footnote explaining displayed table difference.
2. **Selection of Production Amortization Engine Convention:**
   - Option 1: Retain Convention A (Full-precision monthly reducing-balance recurrence with display rounding) as primary, with clear table footnotes explaining display rounding.
   - Option 2: Transition production engine to Convention B (Monthly paise-quantized ledger recurrence) to ensure 0 display-level row mismatches.
3. **Authorization to Remediate Production Code:**
   - Written approval is required before applying the defensive input validation, non-amortizing loan guards, and `python -O` verification fixes to `amortization_engine.py`.

---

## 12. Final Governance Gate Declaration

The controlling governance status remains:

**NOT READY FOR PUBLICATION OR DISTRIBUTION.**

- Phase 4 remains unauthorized.
- Public research publication remains on hold.
- Outreach to journalists and digital PR remain prohibited.
- Customer authentication changes remain prohibited.
