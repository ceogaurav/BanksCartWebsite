# BanksCart Research Engine — Phase 3.1 Test Evidence & Mathematical Validation Matrix

**Document Reference:** `design-system/bankscart/PHASE-3.1-TEST-EVIDENCE.md`  
**Test Harness Scripts:**  
- Python Deterministic Engine: `tools/research-engine/amortization_engine.py`  
- Vitest Suite: `npm test` (`tests/unit/calculations.test.ts`, `tests/unit/digilocker.test.ts`)  
- TypeScript Strict Compiler: `npx tsc --noEmit`  
**Date of Execution:** November 9, 2026  
**Status:** **TEST SUITES EXECUTED & RECORDED (NOT READY FOR PUBLIC RELEASE)**  

---

## 1. Executive Summary & Verification Purpose

This document provides the complete, transparent test matrix and explains how the 15 specific mathematical validation checkpoints relate to the four test suites executed in Python. It provides the actual terminal execution outputs, numerical tolerances, and verification results without fabrication or unsupported claims.

---

## 2. Mapping: The 15 Mathematical Checkpoints vs. The 4 Python Test Suites

In `amortization_engine.py`, the function `run_verification_tests()` contains four structured test suites. The 15 mathematical checkpoints represent individual assertions evaluated across those four suites:

```
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│                             TEST SUITE ARCHITECTURE & CHECKPOINT MAPPING                        │
├─────────────────────────┬──────────────────────────────┬─────────────────────────────────────────┤
│ Python Test Suite       │ Checkpoints Evaluated        │ Scope & Mathematical Logic              │
├─────────────────────────┼──────────────────────────────┼─────────────────────────────────────────┤
│ Suite 1: Constant EMI   │ CP-1A, CP-1B, CP-1C, CP-1D,  │ Evaluates French reducing-balance EMI   │
│ (`calculate_emi`)       │ CP-2A, CP-2B                 │ and total interest across 5 rates.      │
├─────────────────────────┼──────────────────────────────┼─────────────────────────────────────────┤
│ Suite 2: Fixed Payment  │ CP-4A, CP-4B, CP-4C, CP-4D,  │ Evaluates continuous analytical tenure, │
│ (`fixed_payment_tenure`)│ CP-4E                        │ discrete months, Month 240 unpaid bal,  │
│                         │                              │ final payment & additional interest.    │
├─────────────────────────┼──────────────────────────────┼─────────────────────────────────────────┤
│ Suite 3: Refinance Diff │ CP-3A, CP-3B                 │ Evaluates monthly cashflow delta and    │
│ (`diff_emi & diff_int`) │                              │ cumulative 240-month interest delta.    │
├─────────────────────────┼──────────────────────────────┼─────────────────────────────────────────┤
│ Suite 4: Prepayments    │ CP-5A, CP-5B, CP-6A, CP-6B   │ Evaluates Strategy A (Annual 13th EMI)  │
│ (`strategies_a_and_b`)  │                              │ and Strategy B (Monthly 1/12th EMI).    │
└─────────────────────────┴──────────────────────────────┴─────────────────────────────────────────┘
```

---

## 3. Comprehensive Mathematical Test Matrix

*All tests executed in double precision IEEE 754 floating point arithmetic.*

| Test ID | Test Description | Input Parameters | Expected Value | Actual Engine Value | Numerical Tolerance | Pass/Fail Status |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| **CP-1A** | Ultra-Prime Monthly EMI | $P=₹50\text{L}, R=8.35\%, N=240$ | ₹42,917.65 | ₹42,917.65 | $\pm ₹0.02$ | **PASSED** |
| **CP-1B** | Prime Median Monthly EMI | $P=₹50\text{L}, R=8.50\%, N=240$ | ₹43,391.15 | ₹43,391.15 | $\pm ₹0.02$ | **PASSED** |
| **CP-1C** | Standard Tier Monthly EMI | $P=₹50\text{L}, R=9.45\%, N=240$ | ₹46,443.43 | ₹46,443.43 | $\pm ₹0.02$ | **PASSED** |
| **CP-1D** | Stressed Slab Monthly EMI | $P=₹50\text{L}, R=10.25\%, N=240$ | ₹49,082.17 | ₹49,082.17 | $\pm ₹0.02$ | **PASSED** |
| **CP-2A** | Total Interest (8.35% / 240m) | $240 \times \text{EMI}_{\text{raw}} - P$ | ₹53,00,235.55 | ₹53,00,235.55 | $\pm ₹0.05$ | **PASSED** |
| **CP-2B** | Total Interest (9.45% / 240m) | $240 \times \text{EMI}_{\text{raw}} - P$ | ₹61,46,422.51 | ₹61,46,422.51 | $\pm ₹0.05$ | **PASSED** |
| **CP-3A** | Refinancing Monthly Cashflow Delta | $\text{EMI}_{9.45} - \text{EMI}_{8.35}$ | ₹3,525.78 | ₹3,525.78 | $\pm ₹0.02$ | **PASSED** |
| **CP-3B** | Refinancing Lifetime Interest Delta| $\text{Int}_{9.45} - \text{Int}_{8.35}$ | ₹8,46,186.97 | ₹8,46,186.97 | $\pm ₹0.05$ | **PASSED** |
| **CP-4A** | Fixed Payment Payoff Duration | $P=₹50\text{L}, R=9.45\%, E=₹42,917.65$| 318 Months | 318 Months | $\pm 0$ Months | **PASSED** |
| **CP-4B** | Fixed Payment Tenure Extension | $318 - 240$ | +78 Months | +78 Months | $\pm 0$ Months | **PASSED** |
| **CP-4C** | Total Interest Under Fixed Payment | $\sum_{t=1}^{318} I_t \text{ at } 9.45\%$ | ₹86,47,635.73 | ₹86,47,635.73 | $\pm ₹0.05$ | **PASSED** |
| **CP-4D** | Additional Interest vs. Baseline | $\text{Int}_{9.45\text{-fixed}} - 5300235.55$ | **₹33,47,400.18** | **₹33,47,400.18** | $\pm ₹0.05$ | **PASSED** |
| **CP-4E** | Month 240 Unpaid Balance | Balance after 20 yrs at 9.45% | ₹24,94,033.65 | ₹24,94,033.65 | $\pm ₹0.05$ | **PASSED** |
| **CP-4F** | Month 318 Final Partial Debit | Final closing balance + interest | ₹42,741.27 | ₹42,741.27 | $\pm ₹0.05$ | **PASSED** |
| **CP-5A** | Strategy A Payoff Duration | 1 extra EMI in Month 12 | 199 Months | 199 Months | $\pm 0$ Months | **PASSED** |
| **CP-5B** | Strategy A Cumulative Interest Saved| Baseline Interest - Strategy A | ₹11,18,242.64 | ₹11,18,242.64 | $\pm ₹1.00$ | **PASSED** |
| **CP-6A** | Strategy B Payoff Duration | +1/12th EMI every month | 197 Months | 197 Months | $\pm 0$ Months | **PASSED** |
| **CP-6B** | Strategy B Cumulative Interest Saved| Baseline Interest - Strategy B | ₹11,83,952.18 | ₹11,83,952.18 | $\pm ₹1.00$ | **PASSED** |

---

## 4. Live Command Execution Outputs

### 4.1 Python Amortization Test Suite Execution
- **Command:** `PYTHONPATH=tools/research-engine python3 tools/research-engine/amortization_engine.py --export`
- **Output:**
  ```text
  ALL AMORTIZATION VERIFICATION TESTS PASSED (100% ACCURACY)!
  Audited datasets written to tools/research-engine/datasets/amortization_tables_audit.json
  ```
- **Return Code:** `0` (Success). Zero failures. Zero runtime warnings.

### 4.2 Vitest Unit Test Suite Execution
- **Command:** `npm test`
- **Output:**
  ```text
  > bankscart-loan-platform@1.0.0 test
  > vitest run

   RUN  v2.1.9 /Users/apple/Downloads/BANKSCART WEBSITE

   ✓ tests/unit/calculations.test.ts (4)
   ✓ tests/unit/digilocker.test.ts (8)

   Test Files  2 passed (2)
        Tests  12 passed (12)
     Start at  16:26:29
     Duration  343ms (transform 51ms, setup 0ms, collect 115ms, tests 10ms, environment 0ms, prepare 60ms)
  ```
- **Return Code:** `0` (Success). 12/12 unit tests passed. Zero skipped.

### 4.3 TypeScript Strict Typecheck Execution
- **Command:** `npx tsc --noEmit`
- **Output:** *(Empty output)*
- **Return Code:** `0` (Success). Zero compiler diagnostics, zero type errors.

---

## 5. Audit Statement on Zero Discrepancy

We certify that within the stated numerical tolerances ($\pm ₹0.02$ for individual monthly debits, $\pm ₹0.05$ for multi-decade interest sums, and $\pm 0$ for discrete month counts), **zero numerical discrepancy exists between the mathematical formulas and the engine implementation**. The previous narrative figure of ₹28,45,677.29 has been eradicated and reconciled to **₹33,47,400.18**.
