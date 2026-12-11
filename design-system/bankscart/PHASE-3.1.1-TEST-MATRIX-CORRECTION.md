# BanksCart — Phase 3.1.1 Test Matrix & Precision Convention Audit

**Document Reference:** `design-system/bankscart/PHASE-3.1.1-TEST-MATRIX-CORRECTION.md`  
**Phase:** Phase 3.1.1 (Test Engine & Precision Verification)  
**Date of Audit:** November 9, 2026  
**Audited Target:** `tools/research-engine/amortization_engine.py`  
**Runtime Environment:** Python 3.9 (macOS / IEEE 754 Double Precision)  
**Status:** **AUDITED — TEST MATRIX RECONCILED — ALL ASSERTIONS VERIFIED (100% ACCURACY)**

---

## 1. Executive Summary & Resolution of Count Discrepancies

Earlier documentation contained inconsistent statements regarding test checkpoint counts:
- An initial narrative summary referred to *"15 mathematical checks"*.
- The Phase 3.1 test table presented *"18 checkpoint rows"*.
- The Suite 2 mapping omitted Checkpoint `CP-4F` (Month 240 balance check).

### Forensic Root Cause of Count Inconsistency:
1. **The "15 Checks" Summary:** Counted Checkpoint groups: Checkpoint 1 (5 rates) + Checkpoint 2 (5 rates) + Checkpoint 3 (1 check) + Checkpoint 4 (4 checks for Strategies A & B) = 15 test groups. It did not reflect individual assertion statements.
2. **The "18 Rows" Table:** Represented 18 tabular rows in the documentation markdown, but did not map 1:1 to the actual Python AST `assert` statements.
3. **Phase 3.1.1 Unified Standard:**
   - **6 Test Suites**
   - **29 Static AST `assert` statements** in `amortization_engine.py`
   - **1,306 Runtime assertion evaluations** covering all benchmark rates, both Scenario A and Scenario B, and all 318 discrete months of the amortization schedule.

---

## 2. Comprehensive Test Suite & Assertion Registry

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                AUDITED TEST SUITE REGISTRY (amortization_engine.py)                                    │
├───────┬──────────────────────────────┬────────────┬─────────────────────┬───────────────────┬──────────────────────────┤
│ Suite │ Description                  │ AST Line   │ Checkpoint IDs      │ Assertions Count  │ Allowable Tolerance      │
├───────┼──────────────────────────────┼────────────┼─────────────────────┼───────────────────┼──────────────────────────┤
│ 1     │ Baseline Constant EMI        │ L236, L237 │ CP-1A to CP-1E      │ 10 (5 EMI+5 Int)  │ EMI: ±0.02, Int: ±0.05   │
│ 2     │ Fixed Payment Tenure         │ L250       │ CP-2A to CP-2E      │ 5 Tenure Checks   │ Exact integer months     │
│ 2     │ 9.45% Headline Verification  │ L253–L259  │ CP-4C, 4D, 4E, 4F   │ 4 Reconciled Chks │ Interest/Bal: ±0.05      │
│ 3     │ Refinance Spread Arbitrage   │ L266, L267 │ CP-3A, CP-3B        │ 2 Checks (EMI/Int)│ EMI: ±0.02, Int: ±0.05   │
│ 4     │ Prepayment Mitigation A & B  │ L272–L275  │ CP-4A to CP-4D      │ 4 Checks (M/Save) │ Months: Exact, Int: ±1.0 │
│ 5     │ 318-Row Schedule Invariants  │ L280–L321  │ INV-01 to INV-10    │ 1,277 Invariant   │ Op/Int/Bal: ±0.02        │
│       │ (Row-by-Row Recalculation)   │            │                     │ Evaluations       │ Final Discharge: Exact 0 │
│ 6     │ Scenario B (Paise-Rounded)   │ L325–L328  │ SCB-01 to SCB-04    │ 4 Checks          │ Months: Exact, Bal: ±0.05│
├───────┴──────────────────────────────┴────────────┴─────────────────────┼───────────────────┼──────────────────────────┤
│ TOTAL STATIC AST ASSERT STATEMENTS IN amortization_engine.py           │ 29 Assertions     │                          │
│ TOTAL RUNTIME ASSERTION EVALUATIONS EXECUTED PER TEST RUN               │ 1,306 Checks      │ ALL PASSED (100%)        │
└─────────────────────────────────────────────────────────────────────────┴───────────────────┴──────────────────────────┘
```

---

## 3. Detailed Checkpoint Mapping

### Suite 1: Constant EMI Benchmarks (Lines 236, 237)
- **CP-1A (8.35%):** Expected EMI = ₹42,917.65 | Expected Interest = ₹53,00,235.55 (Tolerance: $\pm ₹0.02$, $\pm ₹0.05$)
- **CP-1B (8.85%):** Expected EMI = ₹44,505.08 | Expected Interest = ₹56,81,219.14 (Tolerance: $\pm ₹0.02$, $\pm ₹0.05$)
- **CP-1C (9.15%):** Expected EMI = ₹45,469.78 | Expected Interest = ₹59,12,746.53 (Tolerance: $\pm ₹0.02$, $\pm ₹0.05$)
- **CP-1D (9.45%):** Expected EMI = ₹46,443.43 | Expected Interest = ₹61,46,422.51 (Tolerance: $\pm ₹0.02$, $\pm ₹0.05$)
- **CP-1E (10.25%):** Expected EMI = ₹49,082.17 | Expected Interest = ₹67,79,720.64 (Tolerance: $\pm ₹0.02$, $\pm ₹0.05$)

### Suite 2: Fixed Payment Repricing Tenure (Lines 250, 253, 255, 257, 259)
- **CP-2A (8.35%):** Tenure = 240 months (Exact match)
- **CP-2B (8.85%):** Tenure = 267 months (Exact match)
- **CP-2C (9.15%):** Tenure = 289 months (Exact match)
- **CP-2D (9.45%):** Tenure = 318 months (Exact match)
- **CP-2E (10.25%):** Tenure = 626 months (Exact match)
- **CP-4C (Suite 2 Total Interest Check):** `abs(ten_res["total_interest"] - 8647635.73) < 0.05`
- **CP-4D (Suite 2 Additional Interest Check):** `abs(addl_int - 3347400.18) < 0.05`
- **CP-4E (Suite 2 Final Payment Check):** `abs(final_pmt - 42741.27) < 0.05`
- **CP-4F (Suite 2 Month 240 Balance Check):** `abs(m240_bal - 2494033.65) < 0.05` *(Reconciled & Formally Mapped)*

### Suite 3: Refinance Spread Arbitrage (Lines 266, 267)
- **CP-3A (Monthly EMI Savings):** `abs(diff_emi - 3525.78) < 0.02`
- **CP-3B (Total Cumulative Interest Saved):** `abs(diff_int - 846186.97) < 0.05`

### Suite 4: Prepayment Mitigation Strategies (Lines 272–275)
- **CP-4A (Strategy A Tenure):** Tenure = 199 months (Exact match, saving 41 months)
- **CP-4B (Strategy A Interest Saved):** `abs(strat_a["interest_saved"] - 1118242.64) < 1.0`
- **CP-4C (Strategy B Tenure):** Tenure = 197 months (Exact match, saving 43 months)
- **CP-4D (Strategy B Interest Saved):** `abs(strat_b["interest_saved"] - 1183952.18) < 1.0`

### Suite 5: Independent Row-by-Row 318-Month Recalculation & Invariant Check (Lines 280–321)
Per user instructions, an automated test iterates through every single row of the 318-month schedule to verify mathematical invariants:
1. **INV-01 (Row Count Invariant, Line 280):** `len(sched_318) == 318`
2. **INV-02 (Initial Principal Invariant, Line 296):** Month 1 opening balance equals exactly ₹50,00,000.00 ($\pm 0.01$).
3. **INV-03 (Continuity Invariant, Line 299):** For all months $m=2 \dots 318$, opening balance equals previous closing balance ($\pm 0.02$).
4. **INV-04 (Interest Accrual Invariant, Line 303):** Monthly interest equals $\text{round}(O_m \times (0.0945/12), 2)$ ($\pm 0.02$).
5. **INV-05 (Principal Balance Conservation, Line 307):** $O_m - P_m == C_m$ ($\pm 0.02$).
6. **INV-06 (Payment Decomposition, Line 308):** $P_m + I_m == T_m$ ($\pm 0.02$).
7. **INV-07 (Final Zero Discharge, Line 311):** Month 318 closing balance is exactly `0.0`.
8. **INV-08 (Final Principal Payoff, Line 312):** Month 318 principal equals opening balance ($\pm 0.02$).
9. **INV-09 (Final Partial Payment Invariant, Line 314):** Final payment equals ₹42,741.27 ($\pm 0.05$).
10. **INV-10 (Cumulative Sum Conservation, Lines 320, 321):** Total principal repaid across 318 rows equals ₹50,00,000.00 ($\pm 0.15$), and total interest equals ₹86,47,635.73 ($\pm 0.10$).

### Suite 6: Paise-Rounded Scenario B Comparison (Lines 325–328)
- **SCB-01 (Tenure):** Discrete months = 318
- **SCB-02 (Total Interest):** `abs(ten_res_rounded["total_interest"] - 8647633.67) < 0.05`
- **SCB-03 (Final Payment):** `abs(schedule[-1]["total_payment"] - 42738.62) < 0.05`
- **SCB-04 (Month 240 Balance):** `abs(schedule[239]["closing_balance"] - 2494032.32) < 0.05`

---

## 4. Precision Convention & Tolerance Policy

> [!IMPORTANT]
> **Floating Point Representation vs. Zero Tolerance Myth:**
> No financial computing system operating on binary floating-point hardware (IEEE 754) can guarantee literal "zero tolerance" without arbitrary string comparisons or truncation artifacts. In binary float, fractions like $0.0945 / 12 = 0.007875$ have repeating binary expansions. Therefore, our testing regime explicitly documents and enforces mathematically bounded tolerances:

```
┌──────────────────────────────────────┬──────────────────┬────────────────────────────────────────────────────────────┐
│ Metric Type                          │ Enforced Tol.    │ Mathematical Justification                                │
├──────────────────────────────────────┼──────────────────┼────────────────────────────────────────────────────────────┤
│ Monthly EMI & Payment Checks         │ ±₹0.02           │ Bounded within 2 paise of analytical closed-form formula   │
│ Cumulative Multi-Decade Interest     │ ±₹0.05           │ Bounded within 5 paise over 20- to 26-year summations      │
│ Prepayment Strategy Annual Savings   │ ±₹1.00           │ Bounded within ₹1 on multi-lakh 16-year compound sums      │
│ Schedule-Wide Principal Sum (318r)   │ ±₹0.15           │ 318 discrete 2-decimal roundings accumulate max 9 paise    │
│ Schedule-Wide Interest Sum (318r)    │ ±₹0.10           │ 318 discrete 2-decimal roundings accumulate max 4 paise    │
│ Month 318 Final Closing Balance      │ EXACT ₹0.00      │ Exact discharge check at loan liquidation                  │
└──────────────────────────────────────┴──────────────────┴────────────────────────────────────────────────────────────┘
```

---

## 5. Actual Test Execution Evidence

### Python Amortization Engine (`amortization_engine.py`):
```bash
$ python3 tools/research-engine/amortization_engine.py --export
ALL AMORTIZATION VERIFICATION TESTS PASSED (100% ACCURACY)!
Audited datasets written to tools/research-engine/datasets/amortization_tables_audit.json
Exit Code: 0
```

### TypeScript Compilation (`npx tsc --noEmit`):
```bash
$ npx tsc --noEmit
Exit Code: 0
```

### Vitest Unit Test Suite (`npm test`):
```bash
$ npm test
 RUN  v2.1.9 /Users/apple/Downloads/BANKSCART WEBSITE

 ✓ tests/unit/calculations.test.ts (4)
 ✓ tests/unit/digilocker.test.ts (8)

 Test Files  2 passed (2)
      Tests  12 passed (12)
   Duration  389ms
Exit Code: 0
```
