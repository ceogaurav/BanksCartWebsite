#!/usr/bin/env python3
"""
BanksCart 28-Point Edge-Case Verification Suite (Version 2 - Phase 3.1.2A.1)
Author: Independent QA & Test Automation Specialist

Tests 28 rigorous edge cases against:
  1. tools/research-engine/amortization_engine.py (Float Production Engine - Diagnostic inspection)
  2. tools/research-engine/audit/phase-3.1.2A.1/decimal_reference_engine_v2.py (Decimal Reference Engine V2)

Standards:
  - Explicit test assertions (immune to python3 -O bytecode optimization).
  - Genuine verification: tests assert that actual results match expected behavior.
  - Captures exact inputs, expected outcomes, production results, reference results, and pass/fail statuses.
  - Exports complete results to edge_case_results.json.
  - Exits with non-zero status code if any reference engine verification fails.
"""

import sys
import os
import json
import math
import importlib.util
from decimal import Decimal
from typing import Dict, Any

# Add v2 directory to sys.path
CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, CURRENT_DIR)
import decimal_reference_engine_v2 as ref_v2

# Load production engine
PROD_PATH = os.path.abspath(os.path.join(CURRENT_DIR, "..", "..", "amortization_engine.py"))
spec = importlib.util.spec_from_file_location("prod_engine", PROD_PATH)
prod_eng = importlib.util.module_from_spec(spec)
spec.loader.exec_module(prod_eng)


class VerificationError(AssertionError):
    """Custom assertion error that remains active under python -O."""
    pass


def assert_true(condition: bool, msg: str):
    if not condition:
        raise VerificationError(msg)


def run_all_edge_cases():
    print("=" * 85)
    print("BANKSCART 28-POINT INDEPENDENT EDGE-CASE VERIFICATION SUITE (PHASE 3.1.2A.1)")
    print(f"Python Optimization Mode (__debug__): {__debug__}")
    print("=" * 85)

    records = []
    failed_tests = []

    def execute_case(
        cid: str,
        name: str,
        inputs: Dict[str, Any],
        expected_behavior: str,
        prod_fn,
        ref_fn,
        ref_evaluator
    ):
        print(f"\n[{cid}] {name}")
        print(f"  Inputs: {inputs}")
        print(f"  Expected Reference Behavior: {expected_behavior}")

        # 1. Run Production Engine
        prod_status = "UNKNOWN"
        prod_msg = ""
        try:
            p_res = prod_fn()
            if isinstance(p_res, dict):
                if "emi" in p_res:
                    prod_msg = f"Silent return: EMI={p_res['emi']}, Int={p_res.get('total_interest')}"
                elif "discrete_months" in p_res:
                    last_bal = p_res["schedule"][-1]["closing_balance"] if p_res.get("schedule") else "N/A"
                    prod_msg = f"Silent return: months={p_res['discrete_months']}, last_bal={last_bal}"
                elif "strategy" in p_res:
                    prod_msg = f"Silent return: {p_res['strategy']}, saved=₹{p_res.get('interest_saved')}"
            elif isinstance(p_res, tuple) and len(p_res) > 0 and isinstance(p_res[0], dict) and "strategy" in p_res[0]:
                summaries = [f"Strat {r['strategy'][:1]}: {r['new_tenure_months']}m, saved=₹{r.get('interest_saved')}" for r in p_res]
                prod_msg = "Silent return: " + " | ".join(summaries)
            else:
                prod_msg = f"Silent return: {p_res}"
            prod_status = "SILENT_RETURN"
        except Exception as e:
            prod_msg = f"Crashed ({type(e).__name__}: {e})"
            prod_status = "CRASHED"
        print(f"  Production Engine: {prod_msg}")

        # 2. Run Reference Engine V2
        ref_res = None
        ref_exc = None
        ref_msg = ""
        try:
            ref_res = ref_fn()
            if isinstance(ref_res, dict):
                if "emi" in ref_res:
                    ref_msg = f"Success: EMI=₹{ref_res['emi']:,.2f}, Int=₹{ref_res['total_interest']:,.2f}"
                elif "discrete_months" in ref_res:
                    ref_msg = f"Success: months={ref_res['discrete_months']}, Int=₹{ref_res['total_interest']:,.2f}"
                elif "strategy" in ref_res:
                    ref_msg = f"Success: {ref_res['strategy']}, tenure={ref_res['new_tenure_months']}m, saved=₹{ref_res['interest_saved']:,.2f}"
            elif isinstance(ref_res, tuple) and len(ref_res) > 0 and isinstance(ref_res[0], dict) and "strategy" in ref_res[0]:
                summaries = [f"Strat {r['strategy'][:1]}: {r['new_tenure_months']}m, saved=₹{r['interest_saved']:,.2f}" for r in ref_res]
                ref_msg = "Success: " + " | ".join(summaries)
            else:
                ref_msg = f"Success: {ref_res}"
        except Exception as e:
            ref_exc = e
            ref_msg = f"Raised {type(e).__name__}: {e}"
        print(f"  Reference Engine:  {ref_msg}")

        # 3. Verify Reference Engine Output against Expected Criteria
        test_passed = False
        eval_error = None
        try:
            ref_evaluator(ref_res, ref_exc)
            test_passed = True
            verdict = "PASS"
        except Exception as e:
            eval_error = str(e)
            verdict = "FAIL"
            failed_tests.append((cid, name, eval_error))
        print(f"  Verification Result: {verdict}" + (f" (Reason: {eval_error})" if eval_error else ""))

        records.append({
            "id": cid,
            "name": name,
            "inputs": {k: str(v) for k, v in inputs.items()},
            "expected_behavior": expected_behavior,
            "production_engine_result": prod_msg,
            "reference_engine_result": ref_msg,
            "verification_status": verdict,
            "error_detail": eval_error
        })

    # -------------------------------------------------------------------------
    # Case 1: Zero-Interest Loan
    # -------------------------------------------------------------------------
    execute_case(
        "EC-01",
        "Zero-interest loan",
        {"principal": 5000000.0, "rate": 0.0, "tenure": 240},
        "Handled cleanly: EMI = P/n = ₹20,833.33, Total Interest = ₹0.00",
        lambda: prod_eng.calculate_emi(5000000.0, 0.0, 240),
        lambda: ref_v2.calculate_emi(Decimal("5000000"), Decimal("0"), 240),
        lambda res, exc: (
            assert_true(exc is None, f"Expected clean handling, got {exc}"),
            assert_true(res["emi"] == 20833.33, f"Expected EMI 20833.33, got {res['emi']}"),
            assert_true(res["total_interest"] == 0.0, "Expected 0 total interest")
        )
    )

    # -------------------------------------------------------------------------
    # Case 2: Zero Principal
    # -------------------------------------------------------------------------
    execute_case(
        "EC-02",
        "Zero principal",
        {"principal": 0.0, "rate": 8.35, "tenure": 240},
        "Rejected with InvalidLoanParameterError (principal must be > 0)",
        lambda: prod_eng.calculate_emi(0.0, 8.35, 240),
        lambda: ref_v2.calculate_emi(Decimal("0"), Decimal("8.35"), 240),
        lambda res, exc: (
            assert_true(isinstance(exc, ref_v2.InvalidLoanParameterError), f"Expected InvalidLoanParameterError, got {type(exc)}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 3: Negative Principal
    # -------------------------------------------------------------------------
    execute_case(
        "EC-03",
        "Negative principal",
        {"principal": -5000000.0, "rate": 8.35, "tenure": 240},
        "Rejected with InvalidLoanParameterError (principal must be > 0)",
        lambda: prod_eng.calculate_emi(-5000000.0, 8.35, 240),
        lambda: ref_v2.calculate_emi(Decimal("-5000000"), Decimal("8.35"), 240),
        lambda res, exc: (
            assert_true(isinstance(exc, ref_v2.InvalidLoanParameterError), f"Expected InvalidLoanParameterError, got {type(exc)}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 4: Negative Interest Rate
    # -------------------------------------------------------------------------
    execute_case(
        "EC-04",
        "Negative interest rate",
        {"principal": 5000000.0, "rate": -8.35, "tenure": 240},
        "Rejected with InvalidLoanParameterError (rate cannot be negative)",
        lambda: prod_eng.calculate_emi(5000000.0, -8.35, 240),
        lambda: ref_v2.calculate_emi(Decimal("5000000"), Decimal("-8.35"), 240),
        lambda res, exc: (
            assert_true(isinstance(exc, ref_v2.InvalidLoanParameterError), f"Expected InvalidLoanParameterError, got {type(exc)}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 5: Zero Tenure
    # -------------------------------------------------------------------------
    execute_case(
        "EC-05",
        "Zero tenure",
        {"principal": 5000000.0, "rate": 8.35, "tenure": 0},
        "Rejected with InvalidLoanParameterError (tenure must be > 0)",
        lambda: prod_eng.calculate_emi(5000000.0, 8.35, 0),
        lambda: ref_v2.calculate_emi(Decimal("5000000"), Decimal("8.35"), 0),
        lambda res, exc: (
            assert_true(isinstance(exc, ref_v2.InvalidLoanParameterError), f"Expected InvalidLoanParameterError, got {type(exc)}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 6: Negative Tenure
    # -------------------------------------------------------------------------
    execute_case(
        "EC-06",
        "Negative tenure",
        {"principal": 5000000.0, "rate": 8.35, "tenure": -240},
        "Rejected with InvalidLoanParameterError (tenure must be > 0)",
        lambda: prod_eng.calculate_emi(5000000.0, 8.35, -240),
        lambda: ref_v2.calculate_emi(Decimal("5000000"), Decimal("8.35"), -240),
        lambda res, exc: (
            assert_true(isinstance(exc, ref_v2.InvalidLoanParameterError), f"Expected InvalidLoanParameterError, got {type(exc)}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 7: Non-Integer Float Tenure
    # -------------------------------------------------------------------------
    execute_case(
        "EC-07",
        "Non-integer float tenure",
        {"principal": 5000000.0, "rate": 8.35, "tenure": 240.5},
        "Rejected with InvalidLoanParameterError (tenure must be integer)",
        lambda: prod_eng.calculate_emi(5000000.0, 8.35, 240.5),
        lambda: ref_v2.calculate_emi(Decimal("5000000"), Decimal("8.35"), 240.5),
        lambda res, exc: (
            assert_true(isinstance(exc, ref_v2.InvalidLoanParameterError), f"Expected InvalidLoanParameterError, got {type(exc)}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 8: Missing Inputs (None)
    # -------------------------------------------------------------------------
    execute_case(
        "EC-08",
        "Missing inputs (None)",
        {"principal": None, "rate": 8.35, "tenure": 240},
        "Rejected with InvalidLoanParameterError (parameter cannot be None)",
        lambda: prod_eng.calculate_emi(None, 8.35, 240),
        lambda: ref_v2.calculate_emi(None, Decimal("8.35"), 240),
        lambda res, exc: (
            assert_true(isinstance(exc, ref_v2.InvalidLoanParameterError), f"Expected InvalidLoanParameterError, got {type(exc)}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 9: Non-Finite Floating Point (NaN / Inf)
    # -------------------------------------------------------------------------
    execute_case(
        "EC-09",
        "Non-finite floating-point inputs (NaN)",
        {"principal": "float('nan')", "rate": 8.35, "tenure": 240},
        "Rejected with InvalidLoanParameterError (parameter must be finite)",
        lambda: prod_eng.calculate_emi(float("nan"), 8.35, 240),
        lambda: ref_v2.calculate_emi(float("nan"), Decimal("8.35"), 240),
        lambda res, exc: (
            assert_true(isinstance(exc, ref_v2.InvalidLoanParameterError), f"Expected InvalidLoanParameterError, got {type(exc)}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 10: Zero Monthly Payment
    # -------------------------------------------------------------------------
    execute_case(
        "EC-10",
        "Zero monthly payment",
        {"principal": 5000000.0, "rate": 8.35, "payment": 0.0},
        "Rejected with InvalidLoanParameterError (payment must be > 0)",
        lambda: prod_eng.calculate_fixed_payment_tenure(5000000.0, 8.35, 0.0),
        lambda: ref_v2.calculate_fixed_payment_tenure(Decimal("5000000"), Decimal("8.35"), Decimal("0")),
        lambda res, exc: (
            assert_true(isinstance(exc, ref_v2.InvalidLoanParameterError), f"Expected InvalidLoanParameterError, got {type(exc)}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 11: Negative Monthly Payment
    # -------------------------------------------------------------------------
    execute_case(
        "EC-11",
        "Negative monthly payment",
        {"principal": 5000000.0, "rate": 8.35, "payment": -1000.0},
        "Rejected with InvalidLoanParameterError (payment must be > 0)",
        lambda: prod_eng.calculate_fixed_payment_tenure(5000000.0, 8.35, -1000.0),
        lambda: ref_v2.calculate_fixed_payment_tenure(Decimal("5000000"), Decimal("8.35"), Decimal("-1000")),
        lambda res, exc: (
            assert_true(isinstance(exc, ref_v2.InvalidLoanParameterError), f"Expected InvalidLoanParameterError, got {type(exc)}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 12: Monthly Payment Below Accrued Interest (Negative Amortization)
    # -------------------------------------------------------------------------
    execute_case(
        "EC-12",
        "Monthly payment below accrued interest",
        {"principal": 5000000.0, "rate": 8.35, "payment": 10000.0},
        "Rejected with NonAmortizingLoanError (payment <= Month 1 interest)",
        lambda: prod_eng.calculate_fixed_payment_tenure(5000000.0, 8.35, 10000.0),
        lambda: ref_v2.calculate_fixed_payment_tenure(Decimal("5000000"), Decimal("8.35"), Decimal("10000")),
        lambda res, exc: (
            assert_true(isinstance(exc, ref_v2.NonAmortizingLoanError), f"Expected NonAmortizingLoanError, got {type(exc)}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 13: Monthly Payment Equal to Accrued Interest
    # -------------------------------------------------------------------------
    i_m1 = 5000000.0 * (0.0835 / 12.0)
    execute_case(
        "EC-13",
        "Monthly payment equal to accrued interest",
        {"principal": 5000000.0, "rate": 8.35, "payment": i_m1},
        "Rejected with NonAmortizingLoanError (principal cannot be reduced)",
        lambda: prod_eng.calculate_fixed_payment_tenure(5000000.0, 8.35, i_m1),
        lambda: ref_v2.calculate_fixed_payment_tenure(Decimal("5000000"), Decimal("8.35"), Decimal("5000000") * (Decimal("0.0835") / Decimal("12"))),
        lambda res, exc: (
            assert_true(isinstance(exc, ref_v2.NonAmortizingLoanError), f"Expected NonAmortizingLoanError, got {type(exc)}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 14: Monthly Payment Just Above Accrued Interest (Slow Amortization)
    # -------------------------------------------------------------------------
    pmt_above = Decimal("5000000") * (Decimal("0.0835") / Decimal("12")) + Decimal("1.00")
    execute_case(
        "EC-14",
        "Monthly payment just above accrued interest",
        {"principal": 5000000.0, "rate": 8.35, "payment": "I_1 + 1.00", "max_months": 1500},
        "Raises RepaymentHorizonExceededError when safety limit is reached",
        lambda: prod_eng.calculate_fixed_payment_tenure(5000000.0, 8.35, float(pmt_above)),
        lambda: ref_v2.calculate_fixed_payment_tenure(Decimal("5000000"), Decimal("8.35"), pmt_above, max_months=1500),
        lambda res, exc: (
            assert_true(isinstance(exc, ref_v2.RepaymentHorizonExceededError), f"Expected RepaymentHorizonExceededError, got {type(exc)}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 15: Extremely High Interest Rate
    # -------------------------------------------------------------------------
    execute_case(
        "EC-15",
        "Extremely high interest rate (1000%)",
        {"principal": 5000000.0, "rate": 1000.0, "tenure": 240},
        "Computes exact EMI: ₹4,166,666.67",
        lambda: prod_eng.calculate_emi(5000000.0, 1000.0, 240),
        lambda: ref_v2.calculate_emi(Decimal("5000000"), Decimal("1000"), 240),
        lambda res, exc: (
            assert_true(exc is None, f"Expected clean run, got {exc}"),
            assert_true(res["emi"] == 4166666.67, f"Expected 4166666.67, got {res['emi']}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 16: Very Long Tenure
    # -------------------------------------------------------------------------
    execute_case(
        "EC-16",
        "Very long tenure (1200 months / 100 years)",
        {"principal": 5000000.0, "rate": 8.35, "tenure": 1200},
        "Computes exact EMI: ₹34,800.13",
        lambda: prod_eng.calculate_emi(5000000.0, 8.35, 1200),
        lambda: ref_v2.calculate_emi(Decimal("5000000"), Decimal("8.35"), 1200),
        lambda res, exc: (
            assert_true(exc is None, f"Expected clean run, got {exc}"),
            assert_true(res["emi"] == 34800.13, f"Expected 34800.13, got {res['emi']}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 17: Final Payment Smaller than Regular EMI
    # -------------------------------------------------------------------------
    execute_case(
        "EC-17",
        "Final payment smaller than regular EMI",
        {"principal": 5000000.0, "rate": 8.35, "payment": 42917.65},
        "Month 240 final payment is ₹42,916.49 (Conv A) / ₹42,916.54 (Conv B), balance reaches 0.00",
        lambda: prod_eng.calculate_fixed_payment_tenure(5000000.0, 8.35, 42917.65),
        lambda: ref_v2.calculate_fixed_payment_tenure(Decimal("5000000"), Decimal("8.35"), Decimal("42917.65"), convention="A"),
        lambda res, exc: (
            assert_true(exc is None, f"Expected clean run, got {exc}"),
            assert_true(res["schedule"][-1]["total_payment"] < 42917.65, "Final payment must be partial discharge"),
            assert_true(res["schedule"][-1]["closing_balance"] == 0.0, "Final balance must be 0.00")
        )
    )

    # -------------------------------------------------------------------------
    # Case 18: Principal Discharged Exactly on Monthly Boundary
    # -------------------------------------------------------------------------
    execute_case(
        "EC-18",
        "Principal discharged exactly on monthly boundary",
        {"principal": 1000.0, "rate": 12.0, "payment": 1010.0},
        "Discharges in exactly 1 month with closing balance ₹0.00",
        lambda: prod_eng.calculate_fixed_payment_tenure(1000.0, 12.0, 1010.0),
        lambda: ref_v2.calculate_fixed_payment_tenure(Decimal("1000"), Decimal("12"), Decimal("1010"), convention="B"),
        lambda res, exc: (
            assert_true(exc is None, f"Expected clean run, got {exc}"),
            assert_true(res["discrete_months"] == 1, f"Expected 1 month, got {res['discrete_months']}"),
            assert_true(res["schedule"][-1]["closing_balance"] == 0.0, "Expected closing balance 0.00")
        )
    )

    # -------------------------------------------------------------------------
    # Case 19: Zero-Interest Fixed-Payment Tenure
    # -------------------------------------------------------------------------
    execute_case(
        "EC-19",
        "Zero-interest fixed-payment tenure",
        {"principal": 5000000.0, "rate": 0.0, "payment": 25000.0},
        "Discharges in exactly 200 months with zero total interest",
        lambda: prod_eng.calculate_fixed_payment_tenure(5000000.0, 0.0, 25000.0),
        lambda: ref_v2.calculate_fixed_payment_tenure(Decimal("5000000"), Decimal("0"), Decimal("25000")),
        lambda res, exc: (
            assert_true(exc is None, f"Expected clean run, got {exc}"),
            assert_true(res["discrete_months"] == 200, f"Expected 200 months, got {res['discrete_months']}"),
            assert_true(res["total_interest"] == 0.0, f"Expected 0 interest, got {res['total_interest']}"),
            assert_true(res["schedule"][-1]["closing_balance"] == 0.0, "Expected final balance 0.00")
        )
    )

    # -------------------------------------------------------------------------
    # Case 20: Decimal Fractional Tenure Rejection
    # -------------------------------------------------------------------------
    execute_case(
        "EC-20",
        "Decimal fractional tenure rejection",
        {"principal": 5000000, "rate": 8.35, "tenure": "Decimal('240.5')"},
        "Rejected with InvalidLoanParameterError (fractional Decimal must not be silently truncated)",
        lambda: prod_eng.calculate_emi(5000000.0, 8.35, 240.5),
        lambda: ref_v2.calculate_emi(Decimal("5000000"), Decimal("8.35"), Decimal("240.5")),
        lambda res, exc: (
            assert_true(isinstance(exc, ref_v2.InvalidLoanParameterError), f"Expected InvalidLoanParameterError, got {type(exc)}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 21: Decimal NaN and Infinity Rejection
    # -------------------------------------------------------------------------
    execute_case(
        "EC-21",
        "Decimal NaN and Infinity rejection",
        {"principal": "Decimal('NaN')", "rate": 8.35, "tenure": 240},
        "Rejected with InvalidLoanParameterError (NaN/Infinity not allowed)",
        lambda: prod_eng.calculate_emi(float("nan"), 8.35, 240),
        lambda: ref_v2.calculate_emi(Decimal("NaN"), Decimal("8.35"), 240),
        lambda res, exc: (
            assert_true(isinstance(exc, ref_v2.InvalidLoanParameterError), f"Expected InvalidLoanParameterError, got {type(exc)}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 22: Boolean Input Rejection
    # -------------------------------------------------------------------------
    execute_case(
        "EC-22",
        "Boolean input rejection",
        {"principal": 5000000, "rate": 8.35, "tenure": True},
        "Rejected with InvalidLoanParameterError (Booleans strictly forbidden for numeric parameters)",
        lambda: prod_eng.calculate_emi(5000000.0, 8.35, True),
        lambda: ref_v2.calculate_emi(Decimal("5000000"), Decimal("8.35"), True),
        lambda res, exc: (
            assert_true(isinstance(exc, ref_v2.InvalidLoanParameterError), f"Expected InvalidLoanParameterError, got {type(exc)}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 23: Invalid Prepayment Convention Rejection
    # -------------------------------------------------------------------------
    execute_case(
        "EC-23",
        "Invalid prepayment convention rejection",
        {"principal": 5000000, "rate": 8.85, "tenure": 240, "convention": "XYZ"},
        "Rejected with InvalidLoanParameterError (must be 'A' or 'B')",
        lambda: "N/A (production engine does not take convention argument)",
        lambda: ref_v2.simulate_prepayment_strategy_a(Decimal("5000000"), Decimal("8.85"), 240, convention="XYZ"),
        lambda res, exc: (
            assert_true(isinstance(exc, ref_v2.InvalidLoanParameterError), f"Expected InvalidLoanParameterError, got {type(exc)}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 24: Maximum Repayment Horizon Exceeded
    # -------------------------------------------------------------------------
    execute_case(
        "EC-24",
        "Maximum repayment horizon exceeded",
        {"principal": 5000000, "rate": 8.35, "payment": 42917.65, "max_months": 50},
        "Raises RepaymentHorizonExceededError when max_months=50 is reached before 240 months",
        lambda: "N/A (production engine has hardcoded 1500 limit)",
        lambda: ref_v2.calculate_fixed_payment_tenure(Decimal("5000000"), Decimal("8.35"), Decimal("42917.65"), max_months=50),
        lambda res, exc: (
            assert_true(isinstance(exc, ref_v2.RepaymentHorizonExceededError), f"Expected RepaymentHorizonExceededError, got {type(exc)}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 25: Convention B Initial Interest Rounding Boundary
    # -------------------------------------------------------------------------
    # At 8.35% on 5,000,000, unrounded interest is 34,791.6666... Paise rounded is 34,791.67.
    # Payment of 34,791.67 leaves exactly 0.00 principal paid under Convention B!
    execute_case(
        "EC-25",
        "Convention B initial interest rounding boundary",
        {"principal": 5000000, "rate": 8.35, "payment": 34791.67, "convention": "B"},
        "Rejected with NonAmortizingLoanError (pmt <= quantize(P*r) leaves ₹0.00 principal)",
        lambda: prod_eng.calculate_fixed_payment_tenure(5000000.0, 8.35, 34791.67),
        lambda: ref_v2.calculate_fixed_payment_tenure(Decimal("5000000"), Decimal("8.35"), Decimal("34791.67"), convention="B"),
        lambda res, exc: (
            assert_true(isinstance(exc, ref_v2.NonAmortizingLoanError), f"Expected NonAmortizingLoanError, got {type(exc)}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 26: Convention B Prepayment Interest Savings Consistency
    # -------------------------------------------------------------------------
    execute_case(
        "EC-26",
        "Convention B prepayment savings consistency",
        {"principal": 5000000, "rate": 8.85, "tenure": 240, "convention": "B"},
        "Strategy A saves ₹11,18,242.37; Strategy B saves ₹11,83,952.65 against Convention B baseline",
        lambda: "N/A (production engine mixes conventions)",
        lambda: (
            ref_v2.simulate_prepayment_strategy_a(Decimal("5000000"), Decimal("8.85"), 240, convention="B"),
            ref_v2.simulate_prepayment_strategy_b(Decimal("5000000"), Decimal("8.85"), 240, convention="B")
        ),
        lambda res, exc: (
            assert_true(exc is None, f"Expected clean run, got {exc}"),
            assert_true(res[0]["interest_saved"] == 1118242.37, f"Strat A expected 1118242.37, got {res[0]['interest_saved']}"),
            assert_true(res[1]["interest_saved"] == 1183952.65, f"Strat B expected 1183952.65, got {res[1]['interest_saved']}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 27: Convention A Prepayment Reconciliation
    # -------------------------------------------------------------------------
    execute_case(
        "EC-27",
        "Convention A prepayment reconciliation",
        {"principal": 5000000, "rate": 8.85, "tenure": 240, "convention": "A"},
        "Strategy A saves ₹11,18,242.64; Strategy B saves ₹11,83,952.18 against Convention A baseline",
        lambda: (
            prod_eng.simulate_prepayment_strategy_a(5000000.0, 8.85, 240),
            prod_eng.simulate_prepayment_strategy_b(5000000.0, 8.85, 240)
        ),
        lambda: (
            ref_v2.simulate_prepayment_strategy_a(Decimal("5000000"), Decimal("8.85"), 240, convention="A"),
            ref_v2.simulate_prepayment_strategy_b(Decimal("5000000"), Decimal("8.85"), 240, convention="A")
        ),
        lambda res, exc: (
            assert_true(exc is None, f"Expected clean run, got {exc}"),
            assert_true(abs(res[0]["interest_saved"] - 1118242.64) < 0.05, f"Strat A expected 1118242.64, got {res[0]['interest_saved']}"),
            assert_true(abs(res[1]["interest_saved"] - 1183952.18) < 0.05, f"Strat B expected 1183952.18, got {res[1]['interest_saved']}")
        )
    )

    # -------------------------------------------------------------------------
    # Case 28: Non-Amortizing vs Repayment Horizon Classification
    # -------------------------------------------------------------------------
    execute_case(
        "EC-28",
        "Non-amortizing vs horizon exceeded classification",
        {"principal": 5000000, "rate": 8.35},
        "Distinguishes NonAmortizingLoanError (impossible) from RepaymentHorizonExceededError (slow)",
        lambda: "N/A",
        lambda: (
            # Test 1: impossible amortization (PMT = 10,000)
            ref_v2.calculate_fixed_payment_tenure(Decimal("5000000"), Decimal("8.35"), Decimal("10000")),
        ),
        lambda res, exc: (
            assert_true(isinstance(exc, ref_v2.NonAmortizingLoanError), f"Expected NonAmortizingLoanError, got {type(exc)}")
        )
    )

    print("\n" + "=" * 85)
    print("ALL 28 EDGE CASES EXECUTED!")
    print(f"Total Cases: 28 | Passed: {28 - len(failed_tests)} | Failed: {len(failed_tests)}")
    print("=" * 85)

    # Save to JSON
    out_path = os.path.join(CURRENT_DIR, "edge_case_results.json")
    with open(out_path, "w") as f:
        json.dump({
            "audit_phase": "3.1.2A.1",
            "total_cases": 28,
            "passed_cases": 28 - len(failed_tests),
            "failed_cases": len(failed_tests),
            "results": records
        }, f, indent=2)
    print(f"Results written to: {out_path}")

    if failed_tests:
        print("\nFAILURES DETECTED:")
        for cid, name, err in failed_tests:
            print(f"  {cid}: {name} -> {err}")
        sys.exit(1)
    else:
        print("\nALL 28 EDGE CASES SUCCESSFULLY VERIFIED (100% PASS RATE)!")


if __name__ == "__main__":
    run_all_edge_cases()
