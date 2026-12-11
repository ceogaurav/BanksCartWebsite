#!/usr/bin/env python3
"""
BanksCart Independent Decimal Reference Test Suite (Version 2 - Phase 3.1.2A.1)
Author: Independent QA & Test Automation Specialist

100% Self-Contained Reference Test Suite:
  - Zero imports from tools/research-engine/amortization_engine.py.
  - Strict Decimal quantization (no floating-point round() for financial assertions).
  - Explicit test assertions (remains active under python3 -O).
  - Validates Convention A and Convention B benchmarks.
  - Tests both ROUND_HALF_UP and ROUND_HALF_EVEN modes.
  - Validates row-by-row accounting conservation, continuity, and complete discharge.
  - Validates same-convention baseline interest reconciliation for prepayment strategies.
"""

import sys
import os
from decimal import Decimal, ROUND_HALF_UP, ROUND_HALF_EVEN, Context

CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, CURRENT_DIR)
import decimal_reference_engine_v2 as ref_v2

PAISE = Decimal("0.01")
P = Decimal("5000000.00")
N = 240


class VerificationError(AssertionError):
    """Custom assertion error that remains active under python -O."""
    pass


def assert_eq(actual, expected, msg: str):
    if actual != expected:
        raise VerificationError(f"{msg} -> Expected: {expected}, Actual: {actual}")


def assert_close_decimal(actual: Decimal, expected: Decimal, tol: Decimal, msg: str):
    diff = abs(actual - expected)
    if diff > tol:
        raise VerificationError(f"{msg} -> Expected: {expected}, Actual: {actual}, Diff: {diff} > Tol: {tol}")


def run_reference_suite():
    print("=" * 85)
    print("BANKSCART PURE DECIMAL REFERENCE TEST SUITE V2 (PHASE 3.1.2A.1)")
    print(f"Python Optimization Mode (__debug__): {__debug__}")
    if not __debug__:
        print("NOTICE: Executing under python -O. Explicit verification asserts remain active.")
    print("=" * 85)

    test_count = 0

    # -------------------------------------------------------------------------
    # SUITE 1: Closed-Form French Amortization & Rounding Mode Invariance
    # -------------------------------------------------------------------------
    print("\n[Suite 1] Closed-Form French Amortization Benchmarks & Rounding Modes:")
    benchmark_rates = {
        Decimal("8.35"): (Decimal("42917.65"), Decimal("5300235.55")),
        Decimal("8.85"): (Decimal("44505.08"), Decimal("5681219.14")),
        Decimal("9.15"): (Decimal("45469.78"), Decimal("5912746.53")),
        Decimal("9.45"): (Decimal("46443.43"), Decimal("6146422.51")),
        Decimal("10.25"): (Decimal("49082.17"), Decimal("6779720.64")),
    }

    for rate, (exp_emi, exp_int) in benchmark_rates.items():
        for r_mode, r_name in [(ROUND_HALF_UP, "ROUND_HALF_UP"), (ROUND_HALF_EVEN, "ROUND_HALF_EVEN")]:
            res = ref_v2.calculate_emi(P, rate, N, rounding_mode=r_mode)
            emi_dec = res["decimal_emi_rounded"]
            tot_int_dec = res["decimal_total_interest"].quantize(PAISE, rounding=r_mode)
            
            assert_eq(emi_dec, exp_emi, f"Rate {rate}% ({r_name}) EMI mismatch")
            assert_eq(tot_int_dec, exp_int, f"Rate {rate}% ({r_name}) Total Interest mismatch")
            test_count += 2
        print(f"  Rate {rate:5.2f}%: EMI = ₹{exp_emi:,.2f} | Total Interest = ₹{exp_int:,.2f} [PASS across HALF_UP & HALF_EVEN]")

    # -------------------------------------------------------------------------
    # SUITE 2: Scenario A Benchmarks (Continuous Mathematical EMI Recurrence)
    # -------------------------------------------------------------------------
    print("\n[Suite 2] Scenario A Benchmarks (Full-precision monthly reducing-balance recurrence):")
    emi_835_exact = ref_v2.calculate_emi(P, Decimal("8.35"), N)["decimal_emi_exact"]
    
    # 9.45% Elevated Scenario A
    scen_a_res = ref_v2.calculate_fixed_payment_tenure(P, Decimal("9.45"), emi_835_exact, convention="A")
    sched_a = scen_a_res["schedule"]
    
    assert_eq(scen_a_res["discrete_months"], 318, "Scenario A tenure must be 318 months")
    assert_eq(scen_a_res["total_interest_str"], "8647635.73", "Scenario A elevated interest must be 86,47,635.73")
    
    # Baseline interest
    base_int_a = Decimal("5300235.55")
    elev_int_a = Decimal("8647635.73")
    addl_int_a = elev_int_a - base_int_a
    assert_eq(addl_int_a, Decimal("3347400.18"), "Scenario A additional interest mismatch")
    
    # Month 240 unpaid balance and Month 318 final payment
    m240_bal_a = sched_a[239]["closing_balance_str"]
    m318_pmt_a = sched_a[-1]["total_payment_str"]
    assert_eq(m240_bal_a, "2494033.65", "Scenario A Month 240 unpaid balance must be 24,94,033.65")
    assert_eq(m318_pmt_a, "42741.27", "Scenario A Month 318 final payment must be 42,741.27")
    
    # Raw mathematical balance conservation check on Scenario A
    for i, row in enumerate(sched_a):
        raw_op = row["_raw_opening"]
        raw_prin = row["_raw_principal"]
        raw_cl = row["_raw_closing"]
        assert_close_decimal(raw_cl, raw_op - raw_prin, Decimal("1e-18"), f"Scenario A raw balance invariant month {row['month']}")
        test_count += 1
        
    print(f"  Scenario A Discrete Months: {scen_a_res['discrete_months']} [PASS]")
    print(f"  Scenario A Total Interest: ₹{scen_a_res['total_interest_str']} [PASS]")
    print(f"  Scenario A Additional Interest: ₹{addl_int_a:,.2f} [PASS]")
    print(f"  Scenario A Month 240 Unpaid Balance: ₹{m240_bal_a} [PASS]")
    print(f"  Scenario A Month 318 Final Payment: ₹{m318_pmt_a} [PASS]")
    test_count += 5

    # -------------------------------------------------------------------------
    # SUITE 3: Scenario B Benchmarks (Convention A & ₹33,47,398.82 vs ₹33,47,398.83)
    # -------------------------------------------------------------------------
    print("\n[Suite 3] Scenario B Convention A Benchmarks (Fixed Payment = ₹42,917.65):")
    fixed_pmt = Decimal("42917.65")
    
    scen_b_835_a = ref_v2.calculate_fixed_payment_tenure(P, Decimal("8.35"), fixed_pmt, convention="A")
    scen_b_945_a = ref_v2.calculate_fixed_payment_tenure(P, Decimal("9.45"), fixed_pmt, convention="A")
    
    raw_int_835 = scen_b_835_a["decimal_total_interest"]
    raw_int_945 = scen_b_945_a["decimal_total_interest"]
    
    # Display totals
    disp_835 = scen_b_835_a["total_interest_str"]
    disp_945 = scen_b_945_a["total_interest_str"]
    assert_eq(disp_835, "5300234.84", "Scenario B Conv A baseline interest must be 53,00,234.84")
    assert_eq(disp_945, "8647633.67", "Scenario B Conv A elevated interest must be 86,47,633.67")
    
    # Mathematical Proof of Method 1 vs Method 2:
    raw_diff = raw_int_945 - raw_int_835
    method_1_diff = raw_diff.quantize(PAISE, rounding=ROUND_HALF_UP)
    method_2_diff = Decimal(disp_945) - Decimal(disp_835)
    
    assert_eq(method_1_diff, Decimal("3347398.82"), "Method 1 raw continuous difference must round to ₹33,47,398.82")
    assert_eq(method_2_diff, Decimal("3347398.83"), "Method 2 difference of displayed totals must equal ₹33,47,398.83")
    
    # Final payments and balances
    assert_eq(scen_b_835_a["schedule"][-1]["total_payment_str"], "42916.49", "Scenario B Conv A baseline final payment must be 42,916.49")
    assert_eq(scen_b_945_a["discrete_months"], 318, "Scenario B Conv A elevated tenure must be 318")
    assert_eq(scen_b_945_a["schedule"][239]["closing_balance_str"], "2494032.32", "Scenario B Conv A Month 240 balance must be 24,94,032.32")
    assert_eq(scen_b_945_a["schedule"][-1]["total_payment_str"], "42738.62", "Scenario B Conv A Month 318 final payment must be 42,738.62")
    
    print(f"  Method 1 (Round of raw continuous difference):    ₹{method_1_diff:,.2f} [PASS - PROVED ₹33,47,398.82]")
    print(f"  Method 2 (Difference of displayed 2-dec totals):  ₹{method_2_diff:,.2f} [PASS - PROVED ₹33,47,398.83]")
    print(f"  Baseline Month 240 Final Payment: ₹{scen_b_835_a['schedule'][-1]['total_payment_str']} [PASS]")
    print(f"  Elevated Month 240 Closing Balance: ₹{scen_b_945_a['schedule'][239]['closing_balance_str']} [PASS]")
    print(f"  Elevated Month 318 Final Payment: ₹{scen_b_945_a['schedule'][-1]['total_payment_str']} [PASS]")
    test_count += 7

    # -------------------------------------------------------------------------
    # SUITE 4: Scenario B Benchmarks (Convention B - Monthly Paise Ledger)
    # -------------------------------------------------------------------------
    print("\n[Suite 4] Scenario B Convention B Benchmarks (Monthly paise-quantized ledger recurrence):")
    scen_b_835_b = ref_v2.calculate_fixed_payment_tenure(P, Decimal("8.35"), fixed_pmt, convention="B")
    scen_b_945_b = ref_v2.calculate_fixed_payment_tenure(P, Decimal("9.45"), fixed_pmt, convention="B")
    
    # Headline figures
    assert_eq(scen_b_835_b["total_interest_str"], "5300234.89", "Conv B baseline interest must be 53,00,234.89")
    assert_eq(scen_b_945_b["total_interest_str"], "8647633.26", "Conv B elevated interest must be 86,47,633.26")
    conv_b_addl = Decimal(scen_b_945_b["total_interest_str"]) - Decimal(scen_b_835_b["total_interest_str"])
    assert_eq(conv_b_addl, Decimal("3347398.37"), "Conv B additional interest must be 33,47,398.37")
    
    assert_eq(scen_b_835_b["schedule"][-1]["total_payment_str"], "42916.54", "Conv B baseline final payment must be 42,916.54")
    assert_eq(scen_b_945_b["discrete_months"], 318, "Conv B elevated tenure must be 318")
    assert_eq(scen_b_945_b["schedule"][239]["closing_balance_str"], "2494032.10", "Conv B Month 240 balance must be 24,94,032.10")
    assert_eq(scen_b_945_b["schedule"][-1]["total_payment_str"], "42738.21", "Conv B Month 318 final payment must be 42,738.21")
    
    print(f"  Convention B Baseline Total Interest: ₹{scen_b_835_b['total_interest_str']} [PASS]")
    print(f"  Convention B Elevated Total Interest: ₹{scen_b_945_b['total_interest_str']} [PASS]")
    print(f"  Convention B Additional Interest: ₹{conv_b_addl:,.2f} [PASS]")
    print(f"  Convention B Baseline Final Payment: ₹{scen_b_835_b['schedule'][-1]['total_payment_str']} [PASS]")
    print(f"  Convention B Month 240 Closing Balance: ₹{scen_b_945_b['schedule'][239]['closing_balance_str']} [PASS]")
    print(f"  Convention B Month 318 Final Payment: ₹{scen_b_945_b['schedule'][-1]['total_payment_str']} [PASS]")
    test_count += 7

    # -------------------------------------------------------------------------
    # SUITE 5: Row-by-Row 318-Month Accounting Conservation (Convention B)
    # -------------------------------------------------------------------------
    print("\n[Suite 5] Rigorous Invariant Verification on Convention B Schedule (318 rows):")
    sched_b = scen_b_945_b["schedule"]
    r_monthly_945 = (Decimal("0.0945") / Decimal("12"))
    tot_prin_b = Decimal("0")
    tot_int_b = Decimal("0")
    
    assert_eq(len(sched_b), 318, "Schedule row count must equal exactly 318")
    
    for i, row in enumerate(sched_b):
        m = row["month"]
        op = Decimal(row["opening_balance_str"])
        intr = Decimal(row["interest_str"])
        prin = Decimal(row["principal_paid_str"])
        pmt = Decimal(row["total_payment_str"])
        cl = Decimal(row["closing_balance_str"])
        
        # 1. Month sequence
        assert_eq(m, i + 1, f"Month sequence mismatch at row {i}")
        
        # 2. Opening continuity
        if i == 0:
            assert_eq(op, P, "Month 1 opening balance must equal initial principal")
        else:
            prev_cl = Decimal(sched_b[i-1]["closing_balance_str"])
            assert_eq(op, prev_cl, f"Discontinuity at month {m}: op {op} != prev_cl {prev_cl}")
            
        # 3. Monthly interest calculation: quantize(op * r)
        expected_intr = (op * r_monthly_945).quantize(PAISE, rounding=ROUND_HALF_UP)
        assert_eq(intr, expected_intr, f"Interest accrual error at month {m}: {intr} != {expected_intr}")
        
        # 4. Payment decomposition: pmt == prin + intr
        assert_eq(pmt, prin + intr, f"Payment decomposition failure at month {m}: {pmt} != {prin} + {intr}")
        
        # 5. Principal reduction: cl == op - prin
        assert_eq(cl, op - prin, f"Principal reduction failure at month {m}: {cl} != {op} - {prin}")
        
        # 6. Regular monthly payment before final discharge
        if m < 318:
            assert_eq(pmt, fixed_pmt, f"Regular payment mismatch at month {m}: {pmt} != {fixed_pmt}")
        else:
            # Final month discharge
            assert_eq(cl, Decimal("0.00"), f"Month 318 closing balance must be 0.00, got {cl}")
            assert_eq(prin, op, f"Month 318 principal paid must equal opening balance: {prin} != {op}")
            assert_eq(pmt, Decimal("42738.21"), f"Month 318 final payment must be 42,738.21, got {pmt}")
            
        tot_prin_b += prin
        tot_int_b += intr
        test_count += 6
        
    assert_eq(tot_prin_b, P, f"Cumulative principal must equal exactly ₹50,00,000.00, got {tot_prin_b}")
    assert_eq(tot_int_b, Decimal("8647633.26"), f"Cumulative interest must equal exactly ₹86,47,633.26, got {tot_int_b}")
    test_count += 2
    print(f"  All 318 rows passed 100% strict mathematical equality invariants (tolerance = 0.000000 paise) [PASS]")

    # -------------------------------------------------------------------------
    # SUITE 6: Prepayment Strategy Reconciliation & Same-Convention Baseline
    # -------------------------------------------------------------------------
    print("\n[Suite 6] Prepayment Strategy Reconciliation & Baseline Consistency:")
    # 6.1 Convention A Prepayments
    strat_a_conv_a = ref_v2.simulate_prepayment_strategy_a(P, Decimal("8.85"), N, convention="A")
    strat_b_conv_a = ref_v2.simulate_prepayment_strategy_b(P, Decimal("8.85"), N, convention="A")
    
    assert_eq(strat_a_conv_a["new_tenure_months"], 199, "Strat A Conv A tenure must be 199")
    assert_close_decimal(strat_a_conv_a["decimal_interest_saved"], Decimal("1118242.64"), Decimal("0.05"), "Strat A Conv A savings")
    assert_eq(strat_a_conv_a["schedule"][-1]["closing_balance_str"], "0.00", "Strat A Conv A complete discharge")
    
    assert_eq(strat_b_conv_a["new_tenure_months"], 197, "Strat B Conv A tenure must be 197")
    assert_close_decimal(strat_b_conv_a["decimal_interest_saved"], Decimal("1183952.18"), Decimal("0.05"), "Strat B Conv A savings")
    assert_eq(strat_b_conv_a["schedule"][-1]["closing_balance_str"], "0.00", "Strat B Conv A complete discharge")
    test_count += 6
    
    # 6.2 Convention B Prepayments (Same-Convention Recalculation)
    strat_a_conv_b = ref_v2.simulate_prepayment_strategy_a(P, Decimal("8.85"), N, convention="B")
    strat_b_conv_b = ref_v2.simulate_prepayment_strategy_b(P, Decimal("8.85"), N, convention="B")
    
    assert_eq(strat_a_conv_b["new_tenure_months"], 199, "Strat A Conv B tenure must be 199")
    assert_eq(strat_a_conv_b["baseline_interest_str"], "5681218.76", "Strat A Conv B baseline interest must be 56,81,218.76")
    assert_eq(strat_a_conv_b["strategy_interest_str"], "4562976.39", "Strat A Conv B strategy interest must be 45,62,976.39")
    assert_eq(strat_a_conv_b["interest_saved_str"], "1118242.37", "Strat A Conv B interest saved must be 11,18,242.37")
    assert_eq(strat_a_conv_b["schedule"][-1]["closing_balance_str"], "0.00", "Strat A Conv B complete discharge")
    
    assert_eq(strat_b_conv_b["new_tenure_months"], 197, "Strat B Conv B tenure must be 197")
    assert_eq(strat_b_conv_b["baseline_interest_str"], "5681218.76", "Strat B Conv B baseline interest must be 56,81,218.76")
    assert_eq(strat_b_conv_b["strategy_interest_str"], "4497266.11", "Strat B Conv B strategy interest must be 44,97,266.11")
    assert_eq(strat_b_conv_b["interest_saved_str"], "1183952.65", "Strat B Conv B interest saved must be 11,83,952.65")
    assert_eq(strat_b_conv_b["schedule"][-1]["closing_balance_str"], "0.00", "Strat B Conv B complete discharge")
    test_count += 10
    
    print(f"  Convention A Strat A Savings: ₹{strat_a_conv_a['interest_saved_str']} (tenure 199m) [PASS]")
    print(f"  Convention A Strat B Savings: ₹{strat_b_conv_a['interest_saved_str']} (tenure 197m) [PASS]")
    print(f"  Convention B Strat A Savings: ₹{strat_a_conv_b['interest_saved_str']} (same-conv base ₹56,81,218.76) [PASS]")
    print(f"  Convention B Strat B Savings: ₹{strat_b_conv_b['interest_saved_str']} (same-conv base ₹56,81,218.76) [PASS]")

    print("\n" + "=" * 85)
    print(f"ALL TESTS PASSED! Total Assertions Verified: {test_count} (100% SUCCESS)")
    print("=" * 85)


if __name__ == "__main__":
    run_reference_suite()
