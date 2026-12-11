# BanksCart — Phase 3.1.2 Test Assertion Traceability & Checkpoint Disambiguation

**Document Reference:** `design-system/bankscart/PHASE-3.1.2-TEST-ASSERTION-TRACEABILITY.md`  
**Phase:** Phase 3.1.2 (Test Engine Verification & Traceability)  
**Date of Audit:** November 9, 2026  
**Audited Target:** `tools/research-engine/amortization_engine.py`  
**Runtime Instrumentation Standard:** Python 3.9 AST Parser & `sys.settrace` Line Tracer  
**Status:** **AUDITED — ZERO CHECKPOINT COLLISIONS — 33 AST STATEMENTS & 1,310 RUNTIME EVALUATIONS CONFIRMED**

---

## 1. Executive Summary & Resolution of Checkpoint Collisions

In previous test reports:
- The identifier `CP-4C` was assigned to **both** the 9.45% Total Interest Check in Suite 2 **and** Prepayment Strategy B Tenure in Suite 4.
- The identifier `CP-4D` was assigned to **both** the 9.45% Additional Interest Check in Suite 2 **and** Prepayment Strategy B Savings in Suite 4.

In Phase 3.1.2, **all checkpoint collisions have been completely eliminated**. A globally unique, non-overlapping checkpoint identifier taxonomy has been established and hard-coded into the test suite.

---

## 2. Checkpoint Taxonomy Registry

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                 GLOBALLY UNIQUE CHECKPOINT IDENTIFIER REGISTRY                                         │
├────────────┬─────────────────────────────┬──────────────────────────┬──────────────────────┬───────────────────────────┤
│ Unique ID  │ Target Test Suite           │ AST Line in Source       │ Verified Expression  │ Runtime Execution Count   │
├────────────┼─────────────────────────────┼──────────────────────────┼──────────────────────┼───────────────────────────┤
│ EMI-01     │ Baseline EMI: 8.35% (240m)  │ Line 245, Line 247       │ EMI & Interest       │ 2 evaluations             │
│ EMI-02     │ Baseline EMI: 8.85% (240m)  │ Line 245, Line 247       │ EMI & Interest       │ 2 evaluations             │
│ EMI-03     │ Baseline EMI: 9.15% (240m)  │ Line 245, Line 247       │ EMI & Interest       │ 2 evaluations             │
│ EMI-04     │ Baseline EMI: 9.45% (240m)  │ Line 245, Line 247       │ EMI & Interest       │ 2 evaluations             │
│ EMI-05     │ Baseline EMI: 10.25% (240m) │ Line 245, Line 247       │ EMI & Interest       │ 2 evaluations             │
├────────────┼─────────────────────────────┼──────────────────────────┼──────────────────────┼───────────────────────────┤
│ TEN-01     │ Fixed-Payment: 8.35% (240m) │ Line 261                 │ Tenure == 240        │ 1 evaluation              │
│ TEN-02     │ Fixed-Payment: 8.85% (267m) │ Line 261                 │ Tenure == 267        │ 1 evaluation              │
│ TEN-03     │ Fixed-Payment: 9.15% (289m) │ Line 261                 │ Tenure == 289        │ 1 evaluation              │
│ TEN-04     │ Fixed-Payment: 9.45% (318m) │ Line 261                 │ Tenure == 318        │ 1 evaluation              │
│ TEN-05     │ Fixed-Payment: 10.25%(626m) │ Line 261                 │ Tenure == 626        │ 1 evaluation              │
├────────────┼─────────────────────────────┼──────────────────────────┼──────────────────────┼───────────────────────────┤
│ INT-01     │ Elevated Total Interest     │ Line 264                 │ Total == 8647635.73  │ 1 evaluation              │
│ INT-02     │ Additional Interest vs Base │ Line 267                 │ Addl == 3347400.18   │ 1 evaluation              │
│ INT-03     │ Month 318 Final Payment     │ Line 270                 │ Final == 42741.27    │ 1 evaluation              │
│ INT-04     │ Month 240 Closing Balance   │ Line 273                 │ M240 == 2494033.65   │ 1 evaluation              │
├────────────┼─────────────────────────────┼──────────────────────────┼──────────────────────┼───────────────────────────┤
│ REF-01     │ Monthly Refinance Savings   │ Line 281                 │ diff_emi == 3525.78  │ 1 evaluation              │
│ REF-02     │ Cumulative Refinance Savings│ Line 283                 │ diff_int == 846186.97│ 1 evaluation              │
├────────────┼─────────────────────────────┼──────────────────────────┼──────────────────────┼───────────────────────────┤
│ PRE-01     │ Strategy A Tenure Reduction │ Line 289                 │ New tenure == 199    │ 1 evaluation              │
│ PRE-02     │ Strategy A Interest Saved   │ Line 291                 │ Saved == 1118242.64  │ 1 evaluation              │
│ PRE-03     │ Strategy B Tenure Reduction │ Line 293                 │ New tenure == 197    │ 1 evaluation              │
│ PRE-04     │ Strategy B Interest Saved   │ Line 295                 │ Saved == 1183952.18  │ 1 evaluation              │
├────────────┼─────────────────────────────┼──────────────────────────┼──────────────────────┼───────────────────────────┤
│ INV-01     │ 318-Row Discrete Count      │ Line 301                 │ len(sched) == 318    │ 1 evaluation              │
│ INV-02     │ Month 1 Initial Principal   │ Line 317                 │ op == 5000000.0      │ 1 evaluation              │
│ INV-03     │ Row Continuity (m=2..318)   │ Line 321                 │ op == prev_cl        │ 317 evaluations           │
│ INV-04     │ Monthly Interest Accrual    │ Line 325                 │ intr == round(op*r,2)│ 318 evaluations           │
│ INV-05     │ Balance Conservation        │ Line 329                 │ op - prin == cl      │ 317 evaluations           │
│ INV-06     │ Payment Decomposition       │ Line 331                 │ prin + intr == pmt   │ 317 evaluations           │
│ INV-07     │ Month 318 Zero Discharge    │ Line 334                 │ cl == 0.0            │ 1 evaluation              │
│ INV-08     │ Month 318 Principal Payoff  │ Line 336                 │ prin == op           │ 1 evaluation              │
│ INV-09     │ Month 318 Payment Decomp.   │ Line 338                 │ prin + intr == pmt   │ 1 evaluation              │
│ INV-10     │ Month 318 Final Pmt & Sums  │ Lines 340, 346, 347      │ Pmt & Cumulative Sums│ 3 evaluations             │
├────────────┼─────────────────────────────┼──────────────────────────┼──────────────────────┼───────────────────────────┤
│ RND-01     │ Scenario B Base Tenure      │ Line 353                 │ Tenure == 240        │ 1 evaluation              │
│ RND-02     │ Scenario B Base Interest    │ Line 355                 │ Int == 5300234.84    │ 1 evaluation              │
│ RND-03     │ Scenario B Base Final Pmt   │ Line 357                 │ Final == 42916.49    │ 1 evaluation              │
│ RND-04     │ Scenario B Elevated Tenure  │ Line 362                 │ Tenure == 318        │ 1 evaluation              │
│ RND-05     │ Scenario B Elevated Interest│ Line 364                 │ Int == 8647633.67    │ 1 evaluation              │
│ RND-06     │ Scenario B M240 Balance     │ Line 366                 │ Bal == 2494032.32    │ 1 evaluation              │
│ RND-07     │ Scenario B Elevated Final   │ Line 368                 │ Final == 42738.62    │ 1 evaluation              │
│ RND-08     │ Scenario B Additional Int.  │ Line 372                 │ Addl == 3347398.83   │ 1 evaluation              │
├────────────┴─────────────────────────────┴──────────────────────────┴──────────────────────┼───────────────────────────┤
│ TOTAL STATIC AST ASSERT STATEMENTS IN amortization_engine.py                               │ 33 Statements             │
│ TOTAL RUNTIME ASSERTION EVALUATIONS (Instrumented via sys.settrace)                        │ 1,310 Evaluations         │
└─────────────────────────────────────────────────────────────────────────────────────────────┴───────────────────────────┘
```

---

## 3. Reconciliation of Historical 15-Check and 18-Row Documentation

To prevent any confusion regarding test numbers:
1. **The "15 Checks" Claim (Phase 3 Summary):** Counted analytical benchmark test cases (5 EMI rates + 5 tenure rates + 1 refinance comparison + 4 strategy checks = 15 test groups). It was **never an AST assertion count**.
2. **The "18 Rows" Claim (Phase 3.1 Test Table):** Counted visual markdown rows in a summary documentation table. It was **never an AST assertion count**.
3. **Phase 3.1.2 Rigorous Accounting:**
   - **33 Static AST Assert Statements** present in the source code of `run_verification_tests()`.
   - **1,310 Discrete Runtime Assertion Evaluations** executed per test run, confirmed via line-by-line runtime tracing.

---

## 4. AST Statement Inventory & Source Expressions

Extracted directly via Python `ast.parse` from `tools/research-engine/amortization_engine.py`:

```python
 1. Line 245: assert abs(res['emi'] - exp_emi) < 0.02
 2. Line 247: assert abs(res['total_interest'] - exp_int) < 0.05
 3. Line 261: assert ten_res['discrete_months'] == exp_m
 4. Line 264: assert abs(ten_res['total_interest'] - 8647635.73) < 0.05
 5. Line 267: assert abs(addl_int - 3347400.18) < 0.05
 6. Line 270: assert abs(final_pmt - 42741.27) < 0.05
 7. Line 273: assert abs(m240_bal - 2494033.65) < 0.05
 8. Line 281: assert abs(diff_emi - 3525.78) < 0.02
 9. Line 283: assert abs(diff_int - 846186.97) < 0.05
10. Line 289: assert strat_a['new_tenure_months'] == 199
11. Line 291: assert abs(strat_a['interest_saved'] - 1118242.64) < 1.0
12. Line 293: assert strat_b['new_tenure_months'] == 197
13. Line 295: assert abs(strat_b['interest_saved'] - 1183952.18) < 1.0
14. Line 301: assert len(sched_318) == 318
15. Line 317: assert abs(op - 5000000.0) < 0.01
16. Line 321: assert abs(op - prev_cl) < 0.02
17. Line 325: assert abs(intr - expected_intr) <= 0.02
18. Line 329: assert abs(op - prin - cl) < 0.02
19. Line 331: assert abs(prin + intr - pmt) < 0.02
20. Line 334: assert cl == 0.0
21. Line 336: assert abs(prin - op) < 0.02
22. Line 338: assert abs(prin + intr - pmt) < 0.02
23. Line 340: assert abs(pmt - 42741.27) < 0.05
24. Line 346: assert abs(tot_prin_sum - 5000000.0) < 0.15
25. Line 347: assert abs(tot_int_sum - 8647635.73) < 0.10
26. Line 353: assert base_res_rounded['discrete_months'] == 240
27. Line 355: assert abs(base_res_rounded['total_interest'] - 5300234.84) < 0.05
28. Line 357: assert abs(base_res_rounded['schedule'][-1]['total_payment'] - 42916.49) < 0.05
29. Line 362: assert ten_res_rounded['discrete_months'] == 318
30. Line 364: assert abs(ten_res_rounded['total_interest'] - 8647633.67) < 0.05
31. Line 366: assert abs(ten_res_rounded['schedule'][239]['closing_balance'] - 2494032.32) < 0.05
32. Line 368: assert abs(ten_res_rounded['schedule'][-1]['total_payment'] - 42738.62) < 0.05
33. Line 372: assert abs(addl_int_b - 3347398.83) < 0.05
```

---

## 5. Live Runtime Execution & Verification Output

```bash
$ python3 tools/research-engine/amortization_engine.py --export
ALL AMORTIZATION VERIFICATION TESTS PASSED (100% ACCURACY)!
Audited datasets written to tools/research-engine/datasets/amortization_tables_audit.json
Exit Code: 0
```

### Dynamic Trace Verification Script:
```python
import sys
sys.path.insert(0, 'tools/research-engine')
count = 0
def trace(frame, event, arg):
    global count
    if event == 'line':
        lineno = frame.f_lineno
        if 'amortization_engine.py' in frame.f_code.co_filename:
            with open('tools/research-engine/amortization_engine.py') as f:
                lines = f.readlines()
            if lines[lineno - 1].strip().startswith('assert '):
                count += 1
    return trace

sys.settrace(trace)
import amortization_engine
amortization_engine.run_verification_tests()
sys.settrace(None)
print("Runtime assertions evaluated:", count) # Outputs: 1310
```
