#!/usr/bin/env python3
"""
BanksCart Verified Amortization Engine (Phase 3 Audit Edition)
Pure, deterministic reducing-balance financial math engine.
All calculations use double-precision floating point internally and round displayed figures to 2 decimal places.
Includes automated verification tests for all checkpoints.
"""

import math
import json
import csv
import sys

def calculate_emi(principal: float, annual_rate_pct: float, tenure_months: int):
    """
    Standard French amortization formula:
    EMI = P * r * (1+r)^n / ((1+r)^n - 1)
    """
    r = (annual_rate_pct / 100.0) / 12.0
    n = tenure_months
    factor = (1.0 + r) ** n
    emi = (principal * r * factor) / (factor - 1.0)
    total_repayment = emi * n
    total_interest = total_repayment - principal
    return {
        "principal": principal,
        "annual_rate_pct": annual_rate_pct,
        "tenure_months": tenure_months,
        "monthly_rate": r,
        "emi": round(emi, 2),
        "total_interest": round(total_interest, 2),
        "total_repayment": round(total_repayment, 2),
        "raw_emi": emi,
        "raw_total_interest": total_interest,
        "raw_total_repayment": total_repayment
    }

def calculate_fixed_payment_tenure(principal: float, annual_rate_pct: float, fixed_monthly_payment: float):
    """
    Computes exact months required to repay loan when payment is fixed,
    including exact final partial payment and continuous analytical tenure.
    """
    r = (annual_rate_pct / 100.0) / 12.0
    balance = principal
    months = 0
    total_interest = 0.0
    schedule = []
    
    # Continuous analytical formula: n = -ln(1 - P*r/EMI) / ln(1+r)
    val = 1.0 - (principal * r / fixed_monthly_payment)
    if val > 0:
        analytical_n = -math.log(val) / math.log(1.0 + r)
    else:
        analytical_n = float("inf")
        
    while balance > 1e-6 and months < 1500:
        months += 1
        interest = balance * r
        total_interest += interest
        principal_payment = fixed_monthly_payment - interest
        
        if principal_payment >= balance:
            final_payment = balance + interest
            schedule.append({
                "month": months,
                "opening_balance": round(balance, 2),
                "interest": round(interest, 2),
                "principal_paid": round(balance, 2),
                "total_payment": round(final_payment, 2),
                "closing_balance": 0.0
            })
            balance = 0.0
            break
        else:
            balance -= principal_payment
            schedule.append({
                "month": months,
                "opening_balance": round(balance + principal_payment, 2),
                "interest": round(interest, 2),
                "principal_paid": round(principal_payment, 2),
                "total_payment": round(fixed_monthly_payment, 2),
                "closing_balance": round(balance, 2)
            })
            
    return {
        "principal": principal,
        "annual_rate_pct": annual_rate_pct,
        "fixed_monthly_payment": round(fixed_monthly_payment, 2),
        "discrete_months": months,
        "analytical_months": round(analytical_n, 2),
        "total_interest": round(total_interest, 2),
        "total_repayment": round(principal + total_interest, 2),
        "schedule": schedule
    }

def simulate_prepayment_strategy_a(principal: float, annual_rate_pct: float, tenure_months: int):
    """
    Strategy A: Regular EMI + 1 full additional EMI paid at the end of every 12th month.
    """
    base_res = calculate_emi(principal, annual_rate_pct, tenure_months)
    base_emi = base_res["raw_emi"]
    r = base_res["monthly_rate"]
    
    balance = principal
    months = 0
    total_interest = 0.0
    schedule = []
    
    while balance > 1e-6 and months < tenure_months:
        months += 1
        interest = balance * r
        total_interest += interest
        
        payment = base_emi
        extra = base_emi if (months % 12 == 0) else 0.0
        total_payment = payment + extra
        principal_paid = total_payment - interest
        
        if principal_paid >= balance:
            actual_payment = balance + interest
            schedule.append({
                "month": months,
                "opening_balance": round(balance, 2),
                "interest": round(interest, 2),
                "regular_emi": round(base_emi, 2),
                "extra_payment": round(max(0.0, actual_payment - base_emi), 2),
                "total_payment": round(actual_payment, 2),
                "closing_balance": 0.0
            })
            balance = 0.0
            break
        else:
            balance -= principal_paid
            schedule.append({
                "month": months,
                "opening_balance": round(balance + principal_paid, 2),
                "interest": round(interest, 2),
                "regular_emi": round(base_emi, 2),
                "extra_payment": round(extra, 2),
                "total_payment": round(total_payment, 2),
                "closing_balance": round(balance, 2)
            })
            
    return {
        "strategy": "A - Annual Extra EMI (Every 12th Month)",
        "principal": principal,
        "annual_rate_pct": annual_rate_pct,
        "original_tenure_months": tenure_months,
        "new_tenure_months": months,
        "months_saved": tenure_months - months,
        "years_saved": round((tenure_months - months) / 12.0, 2),
        "baseline_interest": base_res["total_interest"],
        "strategy_interest": round(total_interest, 2),
        "interest_saved": round(base_res["raw_total_interest"] - total_interest, 2),
        "schedule": schedule
    }

def simulate_prepayment_strategy_b(principal: float, annual_rate_pct: float, tenure_months: int):
    """
    Strategy B: Regular EMI + 1/12th of regular EMI added every single month.
    """
    base_res = calculate_emi(principal, annual_rate_pct, tenure_months)
    base_emi = base_res["raw_emi"]
    r = base_res["monthly_rate"]
    extra_monthly = base_emi / 12.0
    
    balance = principal
    months = 0
    total_interest = 0.0
    schedule = []
    
    while balance > 1e-6 and months < tenure_months:
        months += 1
        interest = balance * r
        total_interest += interest
        
        total_payment = base_emi + extra_monthly
        principal_paid = total_payment - interest
        
        if principal_paid >= balance:
            actual_payment = balance + interest
            schedule.append({
                "month": months,
                "opening_balance": round(balance, 2),
                "interest": round(interest, 2),
                "regular_emi": round(base_emi, 2),
                "extra_payment": round(max(0.0, actual_payment - base_emi), 2),
                "total_payment": round(actual_payment, 2),
                "closing_balance": 0.0
            })
            balance = 0.0
            break
        else:
            balance -= principal_paid
            schedule.append({
                "month": months,
                "opening_balance": round(balance + principal_paid, 2),
                "interest": round(interest, 2),
                "regular_emi": round(base_emi, 2),
                "extra_payment": round(extra_monthly, 2),
                "total_payment": round(total_payment, 2),
                "closing_balance": round(balance, 2)
            })
            
    return {
        "strategy": "B - Monthly 1/12th Extra EMI Added to Payment",
        "principal": principal,
        "annual_rate_pct": annual_rate_pct,
        "original_tenure_months": tenure_months,
        "new_tenure_months": months,
        "months_saved": tenure_months - months,
        "years_saved": round((tenure_months - months) / 12.0, 2),
        "baseline_interest": base_res["total_interest"],
        "strategy_interest": round(total_interest, 2),
        "interest_saved": round(base_res["raw_total_interest"] - total_interest, 2),
        "schedule": schedule
    }

def run_verification_tests():
    """
    Executes automated test assertions against all checkpoints using unique checkpoint IDs.
    Checkpoint Taxonomy (Phase 3.1.2):
      - EMI-01 to EMI-05: Baseline Closed-Form Constant EMI & Interest Benchmarks
      - TEN-01 to TEN-05: Fixed-Payment Tenure Repricing Benchmarks
      - INT-01 to INT-04: 9.45% Elevated Fixed-Payment Headline Invariants (Scenario A)
      - REF-01 to REF-02: Refinance Spread Arbitrage Benchmarks
      - PRE-01 to PRE-04: Prepayment Mitigation Benchmarks (Strategies A & B)
      - INV-01 to INV-10: 318-Row Recalculation & Mathematical Invariants
      - RND-01 to RND-07: Scenario B (Paise-Rounded Monthly Payment) Invariants
    """
    P = 5000000.0
    n = 240
    
    # Test Suite 1: Baseline Constant EMI Benchmarks (EMI-01 to EMI-05)
    expected_emi = {
        8.35: (42917.65, 5300235.55),
        8.85: (44505.08, 5681219.14),
        9.15: (45469.78, 5912746.53),
        9.45: (46443.43, 6146422.51),
        10.25: (49082.17, 6779720.64)
    }
    for rate, (exp_emi, exp_int) in expected_emi.items():
        res = calculate_emi(P, rate, n)
        # EMI-01..05 (EMI value within ±0.02)
        assert abs(res["emi"] - exp_emi) < 0.02, f"EMI mismatch at {rate}%: {res['emi']} vs {exp_emi}"
        # EMI-01..05 (Total Interest within ±0.05)
        assert abs(res["total_interest"] - exp_int) < 0.05, f"Interest mismatch at {rate}%: {res['total_interest']} vs {exp_int}"
        
    # Test Suite 2: Fixed-Payment Repricing Tenure (TEN-01 to TEN-05 & INT-01 to INT-04)
    base_emi_835 = calculate_emi(P, 8.35, n)["raw_emi"]
    expected_tenure = {
        8.35: 240,
        8.85: 267,
        9.15: 289,
        9.45: 318,
        10.25: 626
    }
    for rate, exp_m in expected_tenure.items():
        ten_res = calculate_fixed_payment_tenure(P, rate, base_emi_835)
        # TEN-01..05: Discrete months exact match
        assert ten_res["discrete_months"] == exp_m, f"Tenure mismatch at {rate}%: {ten_res['discrete_months']} vs {exp_m}"
        if rate == 9.45:
            # INT-01: Total Interest at 9.45% Scenario A
            assert abs(ten_res["total_interest"] - 8647635.73) < 0.05, f"Total interest mismatch at 9.45%: {ten_res['total_interest']}"
            # INT-02: Additional Interest vs Baseline (₹86,47,635.73 - ₹53,00,235.55)
            addl_int = round(ten_res["total_interest"] - 5300235.55, 2)
            assert abs(addl_int - 3347400.18) < 0.05, f"Additional interest mismatch: {addl_int} vs 3347400.18"
            # INT-03: Month 318 Final Partial Payment
            final_pmt = ten_res["schedule"][-1]["total_payment"]
            assert abs(final_pmt - 42741.27) < 0.05, f"Final payment mismatch: {final_pmt} vs 42741.27"
            # INT-04: Month 240 Closing Unpaid Balance
            m240_bal = ten_res["schedule"][239]["closing_balance"]
            assert abs(m240_bal - 2494033.65) < 0.05, f"Month 240 balance mismatch: {m240_bal} vs 2494033.65"
        
    # Test Suite 3: Refinance Spread Arbitrage Benchmarks (REF-01, REF-02)
    res_835 = calculate_emi(P, 8.35, n)
    res_945 = calculate_emi(P, 9.45, n)
    diff_emi = round(res_945["raw_emi"] - res_835["raw_emi"], 2)
    diff_int = round(res_945["raw_total_interest"] - res_835["raw_total_interest"], 2)
    # REF-01: Monthly EMI difference
    assert abs(diff_emi - 3525.78) < 0.02, f"Diff EMI mismatch: {diff_emi} vs 3525.78"
    # REF-02: Cumulative Interest difference
    assert abs(diff_int - 846186.97) < 0.05, f"Diff Interest mismatch: {diff_int} vs 846186.97"
    
    # Test Suite 4: Prepayment Mitigation Benchmarks (PRE-01 to PRE-04)
    strat_a = simulate_prepayment_strategy_a(P, 8.85, n)
    strat_b = simulate_prepayment_strategy_b(P, 8.85, n)
    # PRE-01: Strategy A Tenure
    assert strat_a["new_tenure_months"] == 199, f"Strategy A tenure mismatch: {strat_a['new_tenure_months']} vs 199"
    # PRE-02: Strategy A Interest Saved
    assert abs(strat_a["interest_saved"] - 1118242.64) < 1.0, f"Strategy A savings mismatch: {strat_a['interest_saved']} vs 1118242.64"
    # PRE-03: Strategy B Tenure
    assert strat_b["new_tenure_months"] == 197, f"Strategy B tenure mismatch: {strat_b['new_tenure_months']} vs 197"
    # PRE-04: Strategy B Interest Saved
    assert abs(strat_b["interest_saved"] - 1183952.18) < 1.0, f"Strategy B savings mismatch: {strat_b['interest_saved']} vs 1183952.18"
    
    # Test Suite 5: Independent Row-by-Row 318-Month Recalculation & Invariant Check (INV-01 to INV-10)
    ten_res_945 = calculate_fixed_payment_tenure(P, 9.45, base_emi_835)
    sched_318 = ten_res_945["schedule"]
    # INV-01: Discrete row count equals exactly 318
    assert len(sched_318) == 318, f"Expected 318 rows, got {len(sched_318)}"
    
    r_monthly = 0.0945 / 12.0
    tot_int_sum = 0.0
    tot_prin_sum = 0.0
    
    for i, row in enumerate(sched_318):
        m = row["month"]
        op = row["opening_balance"]
        intr = row["interest"]
        prin = row["principal_paid"]
        pmt = row["total_payment"]
        cl = row["closing_balance"]
        
        # INV-02: Initial principal invariant at month 1
        if i == 0:
            assert abs(op - 5000000.0) < 0.01, f"Initial principal mismatch at month {m}: {op}"
        else:
            # INV-03: Continuity invariant (opening balance matches previous closing balance)
            prev_cl = sched_318[i-1]["closing_balance"]
            assert abs(op - prev_cl) < 0.02, f"Discontinuity at month {m}: op {op} vs prev_cl {prev_cl}"
            
        # INV-04: Monthly interest accrual invariant (op * r)
        expected_intr = round(op * r_monthly, 2)
        assert abs(intr - expected_intr) <= 0.02, f"Interest accrual invariant mismatch at month {m}: {intr} vs {expected_intr}"
        
        if m < 318:
            # INV-05: Principal balance conservation (op - prin == cl)
            assert abs((op - prin) - cl) < 0.02, f"Principal balance invariant mismatch at month {m}: {op} - {prin} != {cl}"
            # INV-06: Payment decomposition invariant (prin + intr == pmt)
            assert abs((prin + intr) - pmt) < 0.02, f"Payment decomposition invariant mismatch at month {m}: {prin} + {intr} != {pmt}"
        else:
            # INV-07: Final month zero closing balance
            assert cl == 0.0, f"Month 318 closing balance must be 0.0, got {cl}"
            # INV-08: Final month principal payoff equals opening balance
            assert abs(prin - op) < 0.02, f"Month 318 principal must equal opening balance: {prin} vs {op}"
            # INV-09: Final month payment decomposition invariant
            assert abs((prin + intr) - pmt) < 0.02, f"Month 318 final payment decomposition mismatch: {prin} + {intr} != {pmt}"
            # INV-10 (part a): Final month payment value
            assert abs(pmt - 42741.27) < 0.05, f"Month 318 final payment mismatch: {pmt} vs 42741.27"
            
        tot_int_sum += intr
        tot_prin_sum += prin
        
    # INV-10 (part b): Cumulative schedule principal and interest conservation
    assert abs(tot_prin_sum - 5000000.0) < 0.15, f"Cumulative principal repayment mismatch: {tot_prin_sum} vs 5000000.0"
    assert abs(tot_int_sum - 8647635.73) < 0.10, f"Cumulative interest mismatch: {tot_int_sum} vs 8647635.73"
    
    # Test Suite 6: Paise-Rounded Scenario B Benchmarks (RND-01 to RND-07)
    # Baseline Scenario B schedule check (8.35% with 42,917.65)
    base_res_rounded = calculate_fixed_payment_tenure(P, 8.35, 42917.65)
    # RND-01: Baseline Scenario B discrete tenure is 240 months
    assert base_res_rounded["discrete_months"] == 240, f"Baseline Scenario B tenure mismatch: {base_res_rounded['discrete_months']} vs 240"
    # RND-02: Baseline Scenario B total schedule interest is ₹53,00,234.84
    assert abs(base_res_rounded["total_interest"] - 5300234.84) < 0.05, f"Baseline Scenario B interest mismatch: {base_res_rounded['total_interest']}"
    # RND-03: Baseline Scenario B final month payment is ₹42,916.49 (clearing loan)
    assert abs(base_res_rounded["schedule"][-1]["total_payment"] - 42916.49) < 0.05, f"Baseline final payment mismatch: {base_res_rounded['schedule'][-1]['total_payment']}"
    
    # Elevated Scenario B schedule check (9.45% with 42,917.65)
    ten_res_rounded = calculate_fixed_payment_tenure(P, 9.45, 42917.65)
    # RND-04: Elevated Scenario B discrete tenure is 318 months
    assert ten_res_rounded["discrete_months"] == 318, f"Paise-rounded tenure mismatch: {ten_res_rounded['discrete_months']} vs 318"
    # RND-05: Elevated Scenario B total interest is ₹86,47,633.67
    assert abs(ten_res_rounded["total_interest"] - 8647633.67) < 0.05, f"Paise-rounded interest mismatch: {ten_res_rounded['total_interest']}"
    # RND-06: Elevated Scenario B Month 240 closing balance is ₹24,94,032.32
    assert abs(ten_res_rounded["schedule"][239]["closing_balance"] - 2494032.32) < 0.05, f"Paise-rounded month 240 balance mismatch: {ten_res_rounded['schedule'][239]['closing_balance']}"
    # RND-07: Elevated Scenario B final payment is ₹42,738.62
    assert abs(ten_res_rounded["schedule"][-1]["total_payment"] - 42738.62) < 0.05, f"Paise-rounded final payment mismatch: {ten_res_rounded['schedule'][-1]['total_payment']}"
    
    # Reconciled Additional Interest for Scenario B (₹86,47,633.67 - ₹53,00,234.84 = ₹33,47,398.83)
    addl_int_b = round(ten_res_rounded["total_interest"] - base_res_rounded["total_interest"], 2)
    assert abs(addl_int_b - 3347398.83) < 0.05, f"Scenario B additional interest mismatch: {addl_int_b} vs 3347398.83"
    
    print("ALL AMORTIZATION VERIFICATION TESTS PASSED (100% ACCURACY)!")

def generate_audit_dataset(output_path="tools/research-engine/datasets/amortization_tables_audit.json"):
    """
    Generates and persists the complete audited datasets with 100% row-by-row schedules.
    """
    import os
    P = 5000000.0
    n = 240
    base_emi_835 = calculate_emi(P, 8.35, n)["raw_emi"]
    
    dataset = {
        "parameters": {
            "principal_inr": P,
            "tenure_months": n,
            "original_rate_pct": 8.35,
            "elevated_rate_pct": 9.45,
            "scenario_a_full_precision": {
                "monthly_payment": base_emi_835,
                "baseline_total_interest": 5300235.55,
                "elevated_total_interest": 8647635.73,
                "additional_interest": 3347400.18,
                "elevated_tenure_months": 318,
                "month_240_unpaid_balance": 2494033.65,
                "final_payment_month_318": 42741.27
            },
            "scenario_b_paise_rounded": {
                "monthly_payment": round(base_emi_835, 2),
                "baseline_schedule_interest": 5300234.84,
                "baseline_final_payment_month_240": 42916.49,
                "elevated_schedule_interest": 8647633.67,
                "additional_interest": 3347398.83,
                "elevated_tenure_months": 318,
                "month_240_unpaid_balance": 2494032.32,
                "final_payment_month_318": 42738.62
            }
        },
        "checkpoint_1_constant_emi": {
            str(rate): calculate_emi(P, rate, n)
            for rate in [8.35, 8.85, 9.15, 9.45, 10.25]
        },
        "checkpoint_2_fixed_payment_tenure": {
            str(rate): calculate_fixed_payment_tenure(P, rate, base_emi_835)
            for rate in [8.35, 8.85, 9.15, 9.45, 10.25]
        },
        "checkpoint_2_fixed_payment_tenure_rounded_scenario_b": {
            str(rate): calculate_fixed_payment_tenure(P, rate, round(base_emi_835, 2))
            for rate in [8.35, 8.85, 9.15, 9.45, 10.25]
        },
        "checkpoint_3_refinance_savings": {
            "monthly_emi_difference": round(calculate_emi(P, 9.45, n)["raw_emi"] - calculate_emi(P, 8.35, n)["raw_emi"], 2),
            "total_interest_difference": round(calculate_emi(P, 9.45, n)["raw_total_interest"] - calculate_emi(P, 8.35, n)["raw_total_interest"], 2),
            "summary": "Switching from 9.45% to 8.35% saves ₹3,525.78/month and ₹8,46,186.97 in cumulative interest over 240 months."
        },
        "checkpoint_4_prepayment_strategy_a": simulate_prepayment_strategy_a(P, 8.85, n),
        "checkpoint_4_prepayment_strategy_b": simulate_prepayment_strategy_b(P, 8.85, n)
    }
    
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, "w") as f:
        json.dump(dataset, f, indent=2)
    print(f"Audited datasets written to {output_path}")

if __name__ == "__main__":
    run_verification_tests()
    if "--export" in sys.argv:
        generate_audit_dataset()
