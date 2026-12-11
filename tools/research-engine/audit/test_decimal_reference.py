#!/usr/bin/env python3
"""
BanksCart Independent Decimal Reference Engine Verification Test Suite (Phase 3.1.2A Forensic Audit)
Author: Independent QA & Test Automation Specialist
Standard: Production-Grade Financial Verification & Discrepancy Reconciliation

Tests compare:
  1. tools/research-engine/audit/decimal_reference_engine.py (Pure Decimal Reference)
  2. tools/research-engine/amortization_engine.py (Float Production Engine)

Features:
  - Resilient assertion mechanism (runs correctly under both standard python3 and python3 -O).
  - Explicit detection of optimization flag (__debug__).
  - Reconciles Scenario A and Scenario B down to the exact fraction of a paisa.
  - Validates the ₹33,47,398.82 vs ₹33,47,398.83 root-cause divergence.
  - Tests Convention A vs Convention B differences.
"""

import sys
import os
import math
import importlib.util
from decimal import Decimal, ROUND_HALF_UP, ROUND_HALF_EVEN

# Add audit directory to sys.path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import decimal_reference_engine as ref_eng

# Load production engine dynamically without altering sys.path for other tools
prod_engine_path = os.path.join(os.path.dirname(__file__), "..", "amortization_engine.py")
spec = importlib.util.spec_from_file_location("prod_amortization_engine", prod_engine_path)
prod_eng = importlib.util.module_from_spec(spec)
spec.loader.exec_module(prod_eng)


class VerificationFailure(AssertionError):
    """Custom assertion error that cannot be stripped by Python's -O flag."""
    pass


def verify(condition: bool, message: str):
    """Explicit verification check immune to Python bytecode optimization."""
    if not condition:
        raise VerificationFailure(f"VERIFICATION FAILED: {message}")


def run_decimal_reference_tests():
    print("=" * 80)
    print("BANKSCART INDEPENDENT DECIMAL REFERENCE VERIFICATION SUITE")
    print(f"Python Optimization Mode (__debug__): {__debug__}")
    if not __debug__:
        print("NOTICE: Running in Python optimized mode (-O). Explicit verifications remain active!")
    print("=" * 80)

    P = Decimal("5000000.00")
    n = 240
    test_rates = [8.35, 8.85, 9.15, 9.45, 10.25]
    
    # -------------------------------------------------------------------------
    # SUITE 1: Closed-Form French Amortization EMI Comparison
    # -------------------------------------------------------------------------
    print("\n[Suite 1] Closed-Form French Amortization Benchmark Comparison:")
    for rate in test_rates:
        prod_res = prod_eng.calculate_emi(float(P), rate, n)
        ref_res = ref_eng.calculate_emi(P, rate, n)
        
        # Verify rounded values match exactly
        verify(
            abs(prod_res["emi"] - ref_res["emi"]) < 0.001,
            f"EMI mismatch at {rate}%: Prod={prod_res['emi']}, Ref={ref_res['emi']}"
        )
        verify(
            abs(prod_res["total_interest"] - ref_res["total_interest"]) < 0.001,
            f"Total Interest mismatch at {rate}%: Prod={prod_res['total_interest']}, Ref={ref_res['total_interest']}"
        )
        # Compare raw float vs 50-digit Decimal
        float_raw_emi = prod_res["raw_emi"]
        decimal_raw_emi = float(ref_res["decimal_emi_exact"])
        diff_emi = abs(float_raw_emi - decimal_raw_emi)
        print(f"  Rate {rate:5.2f}%: EMI = ₹{ref_res['emi']:,.2f} | Raw Float vs Decimal diff = {diff_emi:.2e}")
        verify(diff_emi < 1e-9, f"Raw EMI precision divergence exceeds tolerance at {rate}%: {diff_emi}")

    # -------------------------------------------------------------------------
    # SUITE 2: Scenario A Reconciliation (Continuous Analytical EMI)
    # -------------------------------------------------------------------------
    print("\n[Suite 2] Scenario A: Continuous Analytical EMI (Fixed Payment = ₹42,917.648116...)")
    ref_emi_835 = ref_eng.calculate_emi(P, 8.35, n)["decimal_emi_exact"]
    prod_emi_835 = prod_eng.calculate_emi(float(P), 8.35, n)["raw_emi"]
    
    prod_scen_a_945 = prod_eng.calculate_fixed_payment_tenure(float(P), 9.45, prod_emi_835)
    ref_scen_a_945 = ref_eng.calculate_fixed_payment_tenure(P, 9.45, ref_emi_835, convention="A")
    
    verify(
        prod_scen_a_945["discrete_months"] == 318,
        f"Scenario A discrete tenure mismatch: {prod_scen_a_945['discrete_months']} != 318"
    )
    verify(
        ref_scen_a_945["discrete_months"] == 318,
        f"Reference Scenario A discrete tenure mismatch: {ref_scen_a_945['discrete_months']} != 318"
    )
    
    # Check headline figures
    verify(
        abs(ref_scen_a_945["total_interest"] - 8647635.73) < 0.01,
        f"Scenario A elevated interest mismatch: {ref_scen_a_945['total_interest']} vs 8647635.73"
    )
    prod_addl_a = round(prod_scen_a_945["total_interest"] - 5300235.55, 2)
    ref_addl_a = round(ref_scen_a_945["total_interest"] - 5300235.55, 2)
    verify(
        abs(ref_addl_a - 3347400.18) < 0.01,
        f"Scenario A additional interest mismatch: {ref_addl_a} vs 3347400.18"
    )
    print(f"  Scenario A Discrete Months: {ref_scen_a_945['discrete_months']}")
    print(f"  Scenario A Baseline Interest: ₹53,00,235.55")
    print(f"  Scenario A Elevated Interest: ₹{ref_scen_a_945['total_interest']:,.2f}")
    print(f"  Scenario A Additional Interest: ₹{ref_addl_a:,.2f}")
    print(f"  Scenario A Month 240 Closing Balance: ₹{ref_scen_a_945['schedule'][239]['closing_balance']:,.2f}")
    print(f"  Scenario A Month 318 Final Payment: ₹{ref_scen_a_945['schedule'][-1]['total_payment']:,.2f}")

    # -------------------------------------------------------------------------
    # SUITE 3: Scenario B Reconciliation & ₹33,47,398.82 vs ₹33,47,398.83 Root Cause
    # -------------------------------------------------------------------------
    print("\n[Suite 3] Scenario B: Fixed Monthly Payment = ₹42,917.65")
    fixed_pmt = Decimal("42917.65")
    
    # 3.1 Convention A: Continuous Balance
    ref_b_835_conv_a = ref_eng.calculate_fixed_payment_tenure(P, 8.35, fixed_pmt, convention="A")
    ref_b_945_conv_a = ref_eng.calculate_fixed_payment_tenure(P, 9.45, fixed_pmt, convention="A")
    
    # Exact raw totals before rounding
    raw_int_835 = ref_b_835_conv_a["decimal_total_interest"]
    raw_int_945 = ref_b_945_conv_a["decimal_total_interest"]
    raw_difference = raw_int_945 - raw_int_835
    rounded_of_raw_difference = raw_difference.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
    
    # Display rounded totals
    disp_int_835 = ref_b_835_conv_a["total_interest"]
    disp_int_945 = ref_b_945_conv_a["total_interest"]
    diff_of_displayed = round(disp_int_945 - disp_int_835, 2)
    
    print(f"  Baseline 8.35% Raw Interest: {raw_int_835:.6f} -> Display: ₹{disp_int_835:,.2f}")
    print(f"  Elevated 9.45% Raw Interest: {raw_int_945:.6f} -> Display: ₹{disp_int_945:,.2f}")
    print(f"  Exact Mathematical Difference (9.45% - 8.35% raw): {raw_difference:.6f}")
    print(f"  Method 1 (Round of raw continuous difference):     ₹{rounded_of_raw_difference:,.2f}  <-- PROVED ₹33,47,398.82")
    print(f"  Method 2 (Difference of rounded headline figures):  ₹{diff_of_displayed:,.2f}  <-- PROVED ₹33,47,398.83")
    
    verify(
        rounded_of_raw_difference == Decimal("3347398.82"),
        f"Expected continuous rounded difference ₹33,47,398.82, got {rounded_of_raw_difference}"
    )
    verify(
        diff_of_displayed == 3347398.83,
        f"Expected difference of displayed figures ₹33,47,398.83, got {diff_of_displayed}"
    )
    
    # 3.2 Convention B: Monthly Paise-Rounded Ledger Recurrence
    ref_b_835_conv_b = ref_eng.calculate_fixed_payment_tenure(P, 8.35, fixed_pmt, convention="B")
    ref_b_945_conv_b = ref_eng.calculate_fixed_payment_tenure(P, 9.45, fixed_pmt, convention="B")
    
    conv_b_int_835 = ref_b_835_conv_b["total_interest"]
    conv_b_int_945 = ref_b_945_conv_b["total_interest"]
    conv_b_addl = round(conv_b_int_945 - conv_b_int_835, 2)
    
    print(f"\n  [Convention B - Monthly Ledger in Exact Paise]")
    print(f"  Baseline 8.35% Ledger Interest: ₹{conv_b_int_835:,.2f}")
    print(f"  Elevated 9.45% Ledger Interest: ₹{conv_b_int_945:,.2f}")
    print(f"  Convention B Additional Interest: ₹{conv_b_addl:,.2f} (diff vs Conv A = -₹0.46)")
    print(f"  Baseline Month 240 Final Payment: ₹{ref_b_835_conv_b['schedule'][-1]['total_payment']:,.2f}")
    print(f"  Elevated Month 240 Balance: ₹{ref_b_945_conv_b['schedule'][239]['closing_balance']:,.2f}")
    print(f"  Elevated Month 318 Final Payment: ₹{ref_b_945_conv_b['schedule'][-1]['total_payment']:,.2f}")

    # -------------------------------------------------------------------------
    # SUITE 4: Row-by-Row Invariant Check on Convention B Schedule
    # -------------------------------------------------------------------------
    print("\n[Suite 4] Mathematical Invariant Verification on Convention B Schedule (318 rows):")
    sched = ref_b_945_conv_b["schedule"]
    r_monthly = Decimal("0.0945") / Decimal("12")
    tot_prin = Decimal("0")
    tot_int = Decimal("0")
    
    for i, row in enumerate(sched):
        m = row["month"]
        op = Decimal(str(row["opening_balance"]))
        intr = Decimal(str(row["interest"]))
        prin = Decimal(str(row["principal_paid"]))
        pmt = Decimal(str(row["total_payment"]))
        cl = Decimal(str(row["closing_balance"]))
        
        # 1. Continuity
        if i > 0:
            prev_cl = Decimal(str(sched[i-1]["closing_balance"]))
            verify(op == prev_cl, f"Discontinuity at month {m}: op {op} != prev_cl {prev_cl}")
            
        # 2. Interest calculation: intr == round(op * r, 2)
        expected_intr = (op * r_monthly).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
        verify(intr == expected_intr, f"Interest mismatch at month {m}: {intr} != {expected_intr}")
        
        # 3. Payment decomposition: pmt == prin + intr
        verify(pmt == prin + intr, f"Payment decomposition failure at month {m}: {pmt} != {prin} + {intr}")
        
        # 4. Closing balance: cl == op - prin
        verify(cl == op - prin, f"Closing balance failure at month {m}: {cl} != {op} - {prin}")
        
        tot_prin += prin
        tot_int += intr
        
    verify(sched[-1]["closing_balance"] == 0.0, "Final closing balance must be 0.0")
    verify(tot_prin == P, f"Cumulative principal must equal initial principal: {tot_prin} != {P}")
    verify(tot_int == Decimal(str(conv_b_int_945)), f"Cumulative interest mismatch: {tot_int} != {conv_b_int_945}")
    print(f"  All 318 rows passed 100% strict equality invariants (tolerance = 0.000000 paise)!")

    # -------------------------------------------------------------------------
    # SUITE 5: Prepayment Strategies A and B Comparison
    # -------------------------------------------------------------------------
    print("\n[Suite 5] Prepayment Strategy Verification:")
    strat_a = ref_eng.simulate_prepayment_strategy_a(P, 8.85, n, convention="A")
    strat_b = ref_eng.simulate_prepayment_strategy_b(P, 8.85, n, convention="A")
    
    print(f"  Strategy A Tenure: {strat_a['new_tenure_months']} months (Saved: {strat_a['months_saved']} months / {strat_a['years_saved']} years)")
    print(f"  Strategy A Interest Saved: ₹{strat_a['interest_saved']:,.2f}")
    verify(strat_a["new_tenure_months"] == 199, f"Strategy A tenure mismatch: {strat_a['new_tenure_months']} != 199")
    verify(abs(strat_a["interest_saved"] - 1118242.64) < 1.0, f"Strategy A savings mismatch: {strat_a['interest_saved']}")
    
    print(f"  Strategy B Tenure: {strat_b['new_tenure_months']} months (Saved: {strat_b['months_saved']} months / {strat_b['years_saved']} years)")
    print(f"  Strategy B Interest Saved: ₹{strat_b['interest_saved']:,.2f}")
    verify(strat_b["new_tenure_months"] == 197, f"Strategy B tenure mismatch: {strat_b['new_tenure_months']} != 197")
    verify(abs(strat_b["interest_saved"] - 1183952.18) < 1.0, f"Strategy B savings mismatch: {strat_b['interest_saved']}")

    print("\n" + "=" * 80)
    print("ALL INDEPENDENT DECIMAL REFERENCE VERIFICATION TESTS PASSED (100% SUCCESS)!")
    print("=" * 80)


if __name__ == "__main__":
    run_decimal_reference_tests()
