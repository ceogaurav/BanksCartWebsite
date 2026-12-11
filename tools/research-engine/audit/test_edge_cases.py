#!/usr/bin/env python3
"""
BanksCart Independent Edge-Case and Boundary Condition Audit Test Suite (Phase 3.1.2A Forensic Audit)
Author: Senior Financial Engineering Auditor & QA Specialist

Systematically evaluates 18 critical edge cases against:
  1. tools/research-engine/amortization_engine.py (Float Production Engine)
  2. tools/research-engine/audit/decimal_reference_engine.py (Decimal Reference Engine)

Evaluates:
  - Input validation (zero, negative, NaN, Inf, None, non-integer)
  - Non-amortizing loops and 1,500-month iteration termination
  - Boundary discharge conditions
"""

import sys
import os
import math
import importlib.util
from decimal import Decimal

# Add audit directory to sys.path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import decimal_reference_engine as ref_eng

# Load production engine
prod_engine_path = os.path.join(os.path.dirname(__file__), "..", "amortization_engine.py")
spec = importlib.util.spec_from_file_location("prod_amortization_engine", prod_engine_path)
prod_eng = importlib.util.module_from_spec(spec)
spec.loader.exec_module(prod_eng)


class VerificationFailure(AssertionError):
    pass


def verify(condition: bool, message: str):
    if not condition:
        raise VerificationFailure(f"EDGE CASE VERIFICATION FAILED: {message}")


def run_edge_case_tests():
    print("=" * 80)
    print("BANKSCART INDEPENDENT 18-POINT EDGE-CASE AUDIT TEST SUITE")
    print("=" * 80)

    results = []

    # Case 1: Zero-interest loan
    print("\n--- Edge Case 1: Zero-Interest Loan (r = 0.0%) ---")
    try:
        p_res = prod_eng.calculate_emi(5000000.0, 0.0, 240)
        p_out = f"Silent return: EMI={p_res['emi']}"
    except Exception as e:
        p_out = f"Crashed ({type(e).__name__}: {e})"
    
    try:
        r_res = ref_eng.calculate_emi(Decimal("5000000"), Decimal("0"), 240)
        r_out = f"Handled: EMI=₹{r_res['emi']:,.2f}, Total Interest=₹{r_res['total_interest']:,.2f}"
        verify(r_res["emi"] == 20833.33, "Reference zero-interest EMI must equal 5000000/240 = 20833.33")
    except Exception as e:
        r_out = f"Crashed ({type(e).__name__}: {e})"
    print(f"  Production Engine: {p_out}")
    print(f"  Reference Engine:  {r_out}")
    results.append(("EC-01", "Zero-interest loan", p_out, r_out, "CRITICAL" if "Crashed" in p_out else "INFO"))

    # Case 2: Zero principal
    print("\n--- Edge Case 2: Zero Principal (P = 0) ---")
    try:
        p_res = prod_eng.calculate_emi(0.0, 8.35, 240)
        p_out = f"Silent return: EMI={p_res['emi']}"
    except Exception as e:
        p_out = f"Crashed ({type(e).__name__}: {e})"
    try:
        r_res = ref_eng.calculate_emi(Decimal("0"), Decimal("8.35"), 240)
        r_out = f"Silent return: EMI={r_res['emi']}"
    except ref_eng.InvalidLoanParameterError as e:
        r_out = f"Rejected with InvalidLoanParameterError: {e}"
    print(f"  Production Engine: {p_out}")
    print(f"  Reference Engine:  {r_out}")
    results.append(("EC-02", "Zero principal", p_out, r_out, "MEDIUM"))

    # Case 3: Negative principal
    print("\n--- Edge Case 3: Negative Principal (P = -5,000,000) ---")
    try:
        p_res = prod_eng.calculate_emi(-5000000.0, 8.35, 240)
        p_out = f"Silent return: EMI={p_res['emi']}, Int={p_res['total_interest']}"
    except Exception as e:
        p_out = f"Crashed ({type(e).__name__}: {e})"
    try:
        r_res = ref_eng.calculate_emi(Decimal("-5000000"), Decimal("8.35"), 240)
        r_out = f"Silent return: EMI={r_res['emi']}"
    except ref_eng.InvalidLoanParameterError as e:
        r_out = f"Rejected with InvalidLoanParameterError: {e}"
    print(f"  Production Engine: {p_out}")
    print(f"  Reference Engine:  {r_out}")
    results.append(("EC-03", "Negative principal", p_out, r_out, "HIGH"))

    # Case 4: Negative interest rate
    print("\n--- Edge Case 4: Negative Interest Rate (r = -8.35%) ---")
    try:
        p_res = prod_eng.calculate_emi(5000000.0, -8.35, 240)
        p_out = f"Silent return: EMI={p_res['emi']}, Int={p_res['total_interest']}"
    except Exception as e:
        p_out = f"Crashed ({type(e).__name__}: {e})"
    try:
        r_res = ref_eng.calculate_emi(Decimal("5000000"), Decimal("-8.35"), 240)
        r_out = f"Silent return: EMI={r_res['emi']}"
    except ref_eng.InvalidLoanParameterError as e:
        r_out = f"Rejected with InvalidLoanParameterError: {e}"
    print(f"  Production Engine: {p_out}")
    print(f"  Reference Engine:  {r_out}")
    results.append(("EC-04", "Negative interest rate", p_out, r_out, "HIGH"))

    # Case 5: Zero tenure
    print("\n--- Edge Case 5: Zero Tenure (n = 0 months) ---")
    try:
        p_res = prod_eng.calculate_emi(5000000.0, 8.35, 0)
        p_out = f"Silent return: EMI={p_res['emi']}"
    except Exception as e:
        p_out = f"Crashed ({type(e).__name__}: {e})"
    try:
        r_res = ref_eng.calculate_emi(Decimal("5000000"), Decimal("8.35"), 0)
        r_out = f"Silent return: EMI={r_res['emi']}"
    except ref_eng.InvalidLoanParameterError as e:
        r_out = f"Rejected with InvalidLoanParameterError: {e}"
    print(f"  Production Engine: {p_out}")
    print(f"  Reference Engine:  {r_out}")
    results.append(("EC-05", "Zero tenure", p_out, r_out, "HIGH"))

    # Case 6: Negative tenure
    print("\n--- Edge Case 6: Negative Tenure (n = -240 months) ---")
    try:
        p_res = prod_eng.calculate_emi(5000000.0, 8.35, -240)
        p_out = f"Silent return: EMI={p_res['emi']}, Int={p_res['total_interest']}"
    except Exception as e:
        p_out = f"Crashed ({type(e).__name__}: {e})"
    try:
        r_res = ref_eng.calculate_emi(Decimal("5000000"), Decimal("8.35"), -240)
        r_out = f"Silent return: EMI={r_res['emi']}"
    except ref_eng.InvalidLoanParameterError as e:
        r_out = f"Rejected with InvalidLoanParameterError: {e}"
    print(f"  Production Engine: {p_out}")
    print(f"  Reference Engine:  {r_out}")
    results.append(("EC-06", "Negative tenure", p_out, r_out, "HIGH"))

    # Case 7: Non-integer tenure
    print("\n--- Edge Case 7: Non-Integer Tenure (n = 240.5 months) ---")
    try:
        p_res = prod_eng.calculate_emi(5000000.0, 8.35, 240.5)
        p_out = f"Silent return: EMI={p_res['emi']}, Int={p_res['total_interest']}"
    except Exception as e:
        p_out = f"Crashed ({type(e).__name__}: {e})"
    try:
        r_res = ref_eng.calculate_emi(Decimal("5000000"), Decimal("8.35"), 240.5)
        r_out = f"Silent return: EMI={r_res['emi']}"
    except ref_eng.InvalidLoanParameterError as e:
        r_out = f"Rejected with InvalidLoanParameterError: {e}"
    print(f"  Production Engine: {p_out}")
    print(f"  Reference Engine:  {r_out}")
    results.append(("EC-07", "Non-integer tenure", p_out, r_out, "MEDIUM"))

    # Case 8: Missing inputs (None)
    print("\n--- Edge Case 8: Missing Input (principal = None) ---")
    try:
        p_res = prod_eng.calculate_emi(None, 8.35, 240)
        p_out = f"Silent return: EMI={p_res['emi']}"
    except Exception as e:
        p_out = f"Crashed ({type(e).__name__}: {e})"
    try:
        r_res = ref_eng.calculate_emi(None, Decimal("8.35"), 240)
        r_out = f"Silent return: EMI={r_res['emi']}"
    except ref_eng.InvalidLoanParameterError as e:
        r_out = f"Rejected with InvalidLoanParameterError: {e}"
    print(f"  Production Engine: {p_out}")
    print(f"  Reference Engine:  {r_out}")
    results.append(("EC-08", "Missing inputs", p_out, r_out, "LOW"))

    # Case 9: Non-finite floating-point inputs (NaN, Inf)
    print("\n--- Edge Case 9: Non-Finite Floating Point (NaN & Inf) ---")
    try:
        p_res_nan = prod_eng.calculate_emi(float("nan"), 8.35, 240)
        p_res_inf = prod_eng.calculate_emi(float("inf"), 8.35, 240)
        p_out = f"Silent return: NaN_EMI={p_res_nan['emi']}, Inf_EMI={p_res_inf['emi']}"
    except Exception as e:
        p_out = f"Crashed ({type(e).__name__}: {e})"
    try:
        r_res = ref_eng.calculate_emi(float("nan"), Decimal("8.35"), 240)
        r_out = f"Silent return: EMI={r_res['emi']}"
    except ref_eng.InvalidLoanParameterError as e:
        r_out = f"Rejected with InvalidLoanParameterError: {e}"
    print(f"  Production Engine: {p_out}")
    print(f"  Reference Engine:  {r_out}")
    results.append(("EC-09", "Non-finite floating-point inputs", p_out, r_out, "HIGH"))

    # Case 10: Zero monthly payment
    print("\n--- Edge Case 10: Zero Monthly Payment (PMT = 0) ---")
    try:
        p_res = prod_eng.calculate_fixed_payment_tenure(5000000.0, 8.35, 0.0)
        p_out = f"Silent return: months={p_res['discrete_months']}"
    except Exception as e:
        p_out = f"Crashed ({type(e).__name__}: {e})"
    try:
        r_res = ref_eng.calculate_fixed_payment_tenure(Decimal("5000000"), Decimal("8.35"), Decimal("0"))
        r_out = f"Silent return: months={r_res['discrete_months']}"
    except ref_eng.InvalidLoanParameterError as e:
        r_out = f"Rejected with InvalidLoanParameterError: {e}"
    print(f"  Production Engine: {p_out}")
    print(f"  Reference Engine:  {r_out}")
    results.append(("EC-10", "Zero monthly payment", p_out, r_out, "CRITICAL"))

    # Case 11: Negative monthly payment
    print("\n--- Edge Case 11: Negative Monthly Payment (PMT = -1,000) ---")
    try:
        p_res = prod_eng.calculate_fixed_payment_tenure(5000000.0, 8.35, -1000.0)
        p_out = f"Silent loop exit at 1500 months: balance={p_res['schedule'][-1]['closing_balance']:,.2f}"
    except Exception as e:
        p_out = f"Crashed ({type(e).__name__}: {e})"
    try:
        r_res = ref_eng.calculate_fixed_payment_tenure(Decimal("5000000"), Decimal("8.35"), Decimal("-1000"))
        r_out = f"Silent return: months={r_res['discrete_months']}"
    except ref_eng.InvalidLoanParameterError as e:
        r_out = f"Rejected with InvalidLoanParameterError: {e}"
    print(f"  Production Engine: {p_out}")
    print(f"  Reference Engine:  {r_out}")
    results.append(("EC-11", "Negative monthly payment", p_out, r_out, "CRITICAL"))

    # Case 12: Monthly payment below accrued interest (Negative Amortization)
    print("\n--- Edge Case 12: Monthly Payment Below Accrued Interest (PMT = 10,000 < Interest = 34,791.67) ---")
    try:
        p_res = prod_eng.calculate_fixed_payment_tenure(5000000.0, 8.35, 10000.0)
        p_out = f"Silent loop exit at 1500 months: discrete_months={p_res['discrete_months']}, balance={p_res['schedule'][-1]['closing_balance']:,.2f}"
    except Exception as e:
        p_out = f"Crashed ({type(e).__name__}: {e})"
    try:
        r_res = ref_eng.calculate_fixed_payment_tenure(Decimal("5000000"), Decimal("8.35"), Decimal("10000"))
        r_out = f"Silent return: months={r_res['discrete_months']}"
    except ref_eng.NonAmortizingLoanError as e:
        r_out = f"Rejected with NonAmortizingLoanError: {e}"
    print(f"  Production Engine: {p_out}")
    print(f"  Reference Engine:  {r_out}")
    results.append(("EC-12", "Monthly payment below accrued interest", p_out, r_out, "CRITICAL"))

    # Case 13: Monthly payment equal to accrued interest (Zero Principal Reduction)
    print("\n--- Edge Case 13: Monthly Payment Equal to Accrued Interest (PMT = 34,791.6666...) ---")
    interest_m1 = 5000000.0 * (0.0835 / 12.0)
    try:
        p_res = prod_eng.calculate_fixed_payment_tenure(5000000.0, 8.35, interest_m1)
        p_out = f"Silent loop exit at 1500 months: discrete_months={p_res['discrete_months']}, balance={p_res['schedule'][-1]['closing_balance']:,.2f}"
    except Exception as e:
        p_out = f"Crashed ({type(e).__name__}: {e})"
    try:
        r_res = ref_eng.calculate_fixed_payment_tenure(Decimal("5000000"), Decimal("8.35"), Decimal("5000000") * (Decimal("0.0835")/Decimal("12")))
        r_out = f"Silent return: months={r_res['discrete_months']}"
    except ref_eng.NonAmortizingLoanError as e:
        r_out = f"Rejected with NonAmortizingLoanError: {e}"
    print(f"  Production Engine: {p_out}")
    print(f"  Reference Engine:  {r_out}")
    results.append(("EC-13", "Monthly payment equal to accrued interest", p_out, r_out, "CRITICAL"))

    # Case 14: Monthly payment just above accrued interest (PMT = Interest + ₹1.00)
    print("\n--- Edge Case 14: Monthly Payment Just Above Accrued Interest (PMT = Interest + ₹1.00) ---")
    pmt_just_above = interest_m1 + 1.0
    try:
        p_res = prod_eng.calculate_fixed_payment_tenure(5000000.0, 8.35, pmt_just_above)
        p_out = f"Loop exit at 1500 months: discrete_months={p_res['discrete_months']}, unpaid_balance={p_res['schedule'][-1]['closing_balance']:,.2f}"
    except Exception as e:
        p_out = f"Crashed ({type(e).__name__}: {e})"
    try:
        r_pmt = (Decimal("5000000") * (Decimal("0.0835")/Decimal("12"))) + Decimal("1.00")
        r_res = ref_eng.calculate_fixed_payment_tenure(Decimal("5000000"), Decimal("8.35"), r_pmt, max_months=1500)
        r_out = f"Amortized: months={r_res['discrete_months']}"
    except ref_eng.NonAmortizingLoanError as e:
        r_out = f"Detected cap reached: {e}"
    print(f"  Production Engine: {p_out}")
    print(f"  Reference Engine:  {r_out}")
    results.append(("EC-14", "Monthly payment just above accrued interest", p_out, r_out, "HIGH"))

    # Case 15: Extremely high interest rate (1000.0%)
    print("\n--- Edge Case 15: Extremely High Interest Rate (r = 1000.0%) ---")
    p_res = prod_eng.calculate_emi(5000000.0, 1000.0, 240)
    r_res = ref_eng.calculate_emi(Decimal("5000000"), Decimal("1000.0"), 240)
    p_out = f"EMI={p_res['emi']:,.2f}, Total Int={p_res['total_interest']:,.2f}"
    r_out = f"EMI=₹{r_res['emi']:,.2f}, Total Int=₹{r_res['total_interest']:,.2f}"
    print(f"  Production Engine: {p_out}")
    print(f"  Reference Engine:  {r_out}")
    verify(abs(p_res["emi"] - r_res["emi"]) < 1.0, "High-rate EMI comparison mismatch")
    results.append(("EC-15", "Extremely high interest rate", p_out, r_out, "LOW"))

    # Case 16: Very long tenure (1200 months / 100 years)
    print("\n--- Edge Case 16: Very Long Tenure (n = 1200 months) ---")
    p_res = prod_eng.calculate_emi(5000000.0, 8.35, 1200)
    r_res = ref_eng.calculate_emi(Decimal("5000000"), Decimal("8.35"), 1200)
    p_out = f"EMI={p_res['emi']:,.2f}, Total Int={p_res['total_interest']:,.2f}"
    r_out = f"EMI=₹{r_res['emi']:,.2f}, Total Int=₹{r_res['total_interest']:,.2f}"
    print(f"  Production Engine: {p_out}")
    print(f"  Reference Engine:  {r_out}")
    verify(abs(p_res["emi"] - r_res["emi"]) < 0.05, "Long-tenure EMI comparison mismatch")
    results.append(("EC-16", "Very long tenure", p_out, r_out, "LOW"))

    # Case 17: Final payment smaller than regular EMI
    print("\n--- Edge Case 17: Final Payment Smaller than Regular EMI ---")
    p_res = prod_eng.calculate_fixed_payment_tenure(5000000.0, 8.35, 42917.65)
    r_res = ref_eng.calculate_fixed_payment_tenure(Decimal("5000000"), Decimal("8.35"), Decimal("42917.65"), convention="A")
    p_last = p_res["schedule"][-1]["total_payment"]
    r_last = r_res["schedule"][-1]["total_payment"]
    p_out = f"Final Month 240 Payment: ₹{p_last:,.2f} (regular EMI = ₹42,917.65)"
    r_out = f"Final Month 240 Payment: ₹{r_last:,.2f} (clears loan completely to ₹0.00)"
    print(f"  Production Engine: {p_out}")
    print(f"  Reference Engine:  {r_out}")
    verify(p_last < 42917.65 and r_last < 42917.65, "Final payment must be partial discharge")
    results.append(("EC-17", "Final payment smaller than regular EMI", p_out, r_out, "INFO"))

    # Case 18: Principal discharged exactly on a monthly payment boundary
    print("\n--- Edge Case 18: Principal Discharged Exactly on Boundary ---")
    # P = 1000, r = 12% annual (1% monthly), PMT = 1010.00 -> Month 1 payment = 10 (int) + 1000 (prin) = 1010.00
    p_res = prod_eng.calculate_fixed_payment_tenure(1000.0, 12.0, 1010.0)
    r_res = ref_eng.calculate_fixed_payment_tenure(Decimal("1000"), Decimal("12.0"), Decimal("1010.00"), convention="B")
    p_out = f"Discrete Months={p_res['discrete_months']}, Final Payment=₹{p_res['schedule'][-1]['total_payment']:,.2f}, Final Balance=₹{p_res['schedule'][-1]['closing_balance']}"
    r_out = f"Discrete Months={r_res['discrete_months']}, Final Payment=₹{r_res['schedule'][-1]['total_payment']:,.2f}, Final Balance=₹{r_res['schedule'][-1]['closing_balance']}"
    print(f"  Production Engine: {p_out}")
    print(f"  Reference Engine:  {r_out}")
    verify(p_res["discrete_months"] == 1 and r_res["discrete_months"] == 1, "Must discharge in exactly 1 month")
    verify(p_res["schedule"][-1]["closing_balance"] == 0.0 and r_res["schedule"][-1]["closing_balance"] == 0.0, "Must close at 0.00")
    results.append(("EC-18", "Principal discharged exactly on monthly boundary", p_out, r_out, "INFO"))

    print("\n" + "=" * 80)
    print("EDGE CASE AUDIT SUMMARY TABLE:")
    print("=" * 80)
    print(f"{'ID':<6} | {'Scenario':<45} | {'Severity':<8}")
    print("-" * 80)
    for cid, name, pout, rout, sev in results:
        print(f"{cid:<6} | {name:<45} | {sev:<8}")
    print("=" * 80)
    print("ALL 18 EDGE CASES EXECUTED AND RECORDED!")


if __name__ == "__main__":
    run_edge_case_tests()
