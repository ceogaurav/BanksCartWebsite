#!/usr/bin/env python3
"""
BanksCart Independent Decimal Financial Reference Engine (Phase 3.1.2A Forensic Audit)
Author: Senior Financial Engineering Auditor & Python Numerical Specialist
Architecture: Pure Python decimal.Decimal arithmetic with 50-digit precision context.

Zero dependencies on tools/research-engine/amortization_engine.py.
Implements dual calculation conventions:
  - Convention A: Full-precision continuous balance recurrence with display rounding to paise.
  - Convention B: Discrete monthly ledger recurrence where every transaction is quantized to paise.
Supports both ROUND_HALF_UP and ROUND_HALF_EVEN currency rounding modes.
Enforces rigorous financial input validation and non-amortizing loan guards.
"""

from decimal import Decimal, ROUND_HALF_UP, ROUND_HALF_EVEN, InvalidOperation, getcontext
import math
from typing import Dict, Any, List, Optional, Tuple

# Set global decimal context precision to 50 decimal places
getcontext().prec = 50

PAISE = Decimal("0.01")
ZERO = Decimal("0")
ONE = Decimal("1")
TWELVE = Decimal("12")
HUNDRED = Decimal("100")


class FinancialEngineError(Exception):
    """Base exception for financial reference engine."""
    pass


class InvalidLoanParameterError(FinancialEngineError, ValueError):
    """Raised when loan input parameters fail boundary validation."""
    pass


class NonAmortizingLoanError(FinancialEngineError, ValueError):
    """Raised when repayment cannot amortize the principal balance."""
    pass


def to_decimal(val: Any, param_name: str = "value") -> Decimal:
    """Safely convert numeric input to Decimal, rejecting NaN, Inf, and None."""
    if val is None:
        raise InvalidLoanParameterError(f"Missing required parameter: {param_name}")
    try:
        if isinstance(val, float):
            if math.isnan(val) or math.isinf(val):
                raise InvalidLoanParameterError(f"Parameter '{param_name}' must be finite, got {val}")
            d = Decimal(str(val))
        elif isinstance(val, (int, str)):
            d = Decimal(str(val))
        elif isinstance(val, Decimal):
            d = val
        else:
            raise InvalidLoanParameterError(f"Unsupported type for '{param_name}': {type(val)}")
            
        if d.is_nan() or d.is_infinite():
            raise InvalidLoanParameterError(f"Parameter '{param_name}' cannot be NaN or Infinite")
        return d
    except (InvalidOperation, TypeError) as e:
        raise InvalidLoanParameterError(f"Cannot convert '{param_name}'={val} to Decimal: {e}")


def validate_loan_inputs(principal: Any, annual_rate_pct: Any, tenure_months: Optional[Any] = None) -> Tuple[Decimal, Decimal, Optional[int]]:
    """Validate core financial loan parameters."""
    P = to_decimal(principal, "principal")
    if P <= ZERO:
        raise InvalidLoanParameterError(f"Principal must be strictly positive, got {P}")
        
    rate = to_decimal(annual_rate_pct, "annual_rate_pct")
    if rate < ZERO:
        raise InvalidLoanParameterError(f"Annual interest rate cannot be negative, got {rate}")
        
    n_int = None
    if tenure_months is not None:
        if isinstance(tenure_months, float) and not tenure_months.is_integer():
            raise InvalidLoanParameterError(f"Tenure months must be an integer, got {tenure_months}")
        try:
            n_int = int(tenure_months)
        except (ValueError, TypeError):
            raise InvalidLoanParameterError(f"Invalid tenure months: {tenure_months}")
        if n_int <= 0:
            raise InvalidLoanParameterError(f"Tenure months must be strictly positive, got {n_int}")
            
    return P, rate, n_int


def calculate_emi(principal: Any, annual_rate_pct: Any, tenure_months: Any, rounding_mode=ROUND_HALF_UP) -> Dict[str, Any]:
    """
    Independent standard French amortization closed-form calculation:
      EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
      For r == 0: EMI = P / n
    """
    P, rate, n = validate_loan_inputs(principal, annual_rate_pct, tenure_months)
    
    if rate == ZERO:
        # Zero-interest loan
        raw_emi = P / Decimal(n)
        emi_rounded = raw_emi.quantize(PAISE, rounding=rounding_mode)
        raw_total_rep = P
        raw_total_int = ZERO
        return {
            "principal": float(P),
            "annual_rate_pct": float(rate),
            "tenure_months": n,
            "monthly_rate": 0.0,
            "emi": float(emi_rounded),
            "total_interest": 0.0,
            "total_repayment": float(P),
            "raw_emi": float(raw_emi),
            "raw_total_interest": 0.0,
            "raw_total_repayment": float(raw_total_rep),
            "decimal_emi_exact": raw_emi,
            "decimal_emi_rounded": emi_rounded,
            "decimal_total_interest": raw_total_int,
            "decimal_total_repayment": raw_total_rep
        }
        
    r = (rate / HUNDRED) / TWELVE
    factor = (ONE + r) ** Decimal(n)
    raw_emi = (P * r * factor) / (factor - ONE)
    emi_rounded = raw_emi.quantize(PAISE, rounding=rounding_mode)
    
    raw_total_repayment = raw_emi * Decimal(n)
    raw_total_interest = raw_total_repayment - P
    
    return {
        "principal": float(P),
        "annual_rate_pct": float(rate),
        "tenure_months": n,
        "monthly_rate": float(r),
        "emi": float(emi_rounded),
        "total_interest": float(raw_total_interest.quantize(PAISE, rounding=rounding_mode)),
        "total_repayment": float(raw_total_repayment.quantize(PAISE, rounding=rounding_mode)),
        "raw_emi": float(raw_emi),
        "raw_total_interest": float(raw_total_interest),
        "raw_total_repayment": float(raw_total_repayment),
        "decimal_emi_exact": raw_emi,
        "decimal_emi_rounded": emi_rounded,
        "decimal_total_interest": raw_total_interest,
        "decimal_total_repayment": raw_total_repayment
    }


def calculate_fixed_payment_tenure(
    principal: Any,
    annual_rate_pct: Any,
    fixed_monthly_payment: Any,
    convention: str = "A",
    rounding_mode=ROUND_HALF_UP,
    max_months: int = 1500,
    raise_on_non_amortizing: bool = True
) -> Dict[str, Any]:
    """
    Computes exact months and row-by-row schedule to repay loan when monthly payment is fixed.
    
    Conventions:
      - 'A': Continuous full-precision recurrence. Balance and interest are unrounded internally;
             displayed table figures are rounded to paise.
      - 'B': Discrete monthly ledger recurrence. Interest is quantized to paise each month,
             principal repaid = payment - interest, closing balance = opening - principal repaid.
             All table entries are exact paise numbers without display drift.
    """
    P, rate, _ = validate_loan_inputs(principal, annual_rate_pct)
    pmt = to_decimal(fixed_monthly_payment, "fixed_monthly_payment")
    
    if pmt <= ZERO:
        raise InvalidLoanParameterError(f"Monthly payment must be strictly positive, got {pmt}")
        
    r = (rate / HUNDRED) / TWELVE
    
    # Check non-amortizing condition
    monthly_interest_due_m1 = P * r
    if pmt <= monthly_interest_due_m1:
        msg = (
            f"Loan is non-amortizing: monthly payment (₹{pmt}) <= initial month interest (₹{monthly_interest_due_m1.quantize(PAISE, rounding=rounding_mode)}). "
            f"Balance will stagnate or grow indefinitely."
        )
        if raise_on_non_amortizing:
            raise NonAmortizingLoanError(msg)
        else:
            return {
                "error": "NON_AMORTIZING_LOAN",
                "message": msg,
                "principal": float(P),
                "annual_rate_pct": float(rate),
                "fixed_monthly_payment": float(pmt),
                "discrete_months": None,
                "analytical_months": float("inf")
            }
            
    # Analytical continuous tenure: n = -ln(1 - P*r/PMT) / ln(1+r)
    val = ONE - (P * r / pmt)
    if val > ZERO:
        val_float = float(val)
        r_float = float(r)
        analytical_n = -math.log(val_float) / math.log(1.0 + r_float)
    else:
        analytical_n = float("inf")
        
    schedule = []
    balance = P
    months = 0
    total_interest = ZERO
    
    if convention.upper() == "A":
        # Continuous full-precision recurrence
        while balance > Decimal("1e-9") and months < max_months:
            months += 1
            interest = balance * r
            total_interest += interest
            principal_payment = pmt - interest
            
            if principal_payment >= balance:
                final_payment = balance + interest
                schedule.append({
                    "month": months,
                    "opening_balance": float(balance.quantize(PAISE, rounding=rounding_mode)),
                    "interest": float(interest.quantize(PAISE, rounding=rounding_mode)),
                    "principal_paid": float(balance.quantize(PAISE, rounding=rounding_mode)),
                    "total_payment": float(final_payment.quantize(PAISE, rounding=rounding_mode)),
                    "closing_balance": 0.0,
                    "_raw_opening": balance,
                    "_raw_interest": interest,
                    "_raw_principal": balance,
                    "_raw_payment": final_payment,
                    "_raw_closing": ZERO
                })
                balance = ZERO
                break
            else:
                op_bal = balance
                balance -= principal_payment
                schedule.append({
                    "month": months,
                    "opening_balance": float(op_bal.quantize(PAISE, rounding=rounding_mode)),
                    "interest": float(interest.quantize(PAISE, rounding=rounding_mode)),
                    "principal_paid": float(principal_payment.quantize(PAISE, rounding=rounding_mode)),
                    "total_payment": float(pmt.quantize(PAISE, rounding=rounding_mode)),
                    "closing_balance": float(balance.quantize(PAISE, rounding=rounding_mode)),
                    "_raw_opening": op_bal,
                    "_raw_interest": interest,
                    "_raw_principal": principal_payment,
                    "_raw_payment": pmt,
                    "_raw_closing": balance
                })
    elif convention.upper() == "B":
        # Discrete paise-rounded ledger recurrence
        pmt_paise = pmt.quantize(PAISE, rounding=rounding_mode)
        balance_paise = P.quantize(PAISE, rounding=rounding_mode)
        
        while balance_paise > ZERO and months < max_months:
            months += 1
            op_bal = balance_paise
            interest_paise = (op_bal * r).quantize(PAISE, rounding=rounding_mode)
            total_interest += interest_paise
            principal_paid = pmt_paise - interest_paise
            
            if principal_paid >= balance_paise:
                final_payment = balance_paise + interest_paise
                schedule.append({
                    "month": months,
                    "opening_balance": float(balance_paise),
                    "interest": float(interest_paise),
                    "principal_paid": float(balance_paise),
                    "total_payment": float(final_payment),
                    "closing_balance": 0.0,
                    "_raw_opening": balance_paise,
                    "_raw_interest": interest_paise,
                    "_raw_principal": balance_paise,
                    "_raw_payment": final_payment,
                    "_raw_closing": ZERO
                })
                balance_paise = ZERO
                break
            else:
                balance_paise -= principal_paid
                schedule.append({
                    "month": months,
                    "opening_balance": float(op_bal),
                    "interest": float(interest_paise),
                    "principal_paid": float(principal_paid),
                    "total_payment": float(pmt_paise),
                    "closing_balance": float(balance_paise),
                    "_raw_opening": op_bal,
                    "_raw_interest": interest_paise,
                    "_raw_principal": principal_paid,
                    "_raw_payment": pmt_paise,
                    "_raw_closing": balance_paise
                })
        balance = balance_paise
    else:
        raise ValueError(f"Unknown convention: {convention}. Use 'A' or 'B'.")
        
    if balance > Decimal("1e-6"):
        # Hit max_months limit without discharge
        raise NonAmortizingLoanError(
            f"Loan did not amortize within {max_months} months. Unpaid balance remains ₹{balance:.2f}."
        )
        
    tot_rep = P + total_interest
    return {
        "convention": convention.upper(),
        "rounding_mode": str(rounding_mode),
        "principal": float(P),
        "annual_rate_pct": float(rate),
        "fixed_monthly_payment": float(pmt.quantize(PAISE, rounding=rounding_mode)),
        "discrete_months": months,
        "analytical_months": round(analytical_n, 2),
        "total_interest": float(total_interest.quantize(PAISE, rounding=rounding_mode)),
        "total_repayment": float(tot_rep.quantize(PAISE, rounding=rounding_mode)),
        "raw_total_interest": float(total_interest),
        "raw_total_repayment": float(tot_rep),
        "decimal_total_interest": total_interest,
        "decimal_total_repayment": tot_rep,
        "schedule": schedule
    }


def simulate_prepayment_strategy_a(
    principal: Any,
    annual_rate_pct: Any,
    tenure_months: Any,
    convention: str = "A",
    rounding_mode=ROUND_HALF_UP
) -> Dict[str, Any]:
    """
    Strategy A: Regular EMI + 1 full additional EMI paid at the end of every 12th month.
    """
    base_res = calculate_emi(principal, annual_rate_pct, tenure_months, rounding_mode=rounding_mode)
    base_emi = base_res["decimal_emi_exact"]
    P, rate, n = validate_loan_inputs(principal, annual_rate_pct, tenure_months)
    r = (rate / HUNDRED) / TWELVE
    
    balance = P
    months = 0
    total_interest = ZERO
    schedule = []
    
    if convention.upper() == "A":
        while balance > Decimal("1e-9") and months < n:
            months += 1
            interest = balance * r
            total_interest += interest
            
            payment = base_emi
            extra = base_emi if (months % 12 == 0) else ZERO
            total_payment = payment + extra
            principal_paid = total_payment - interest
            
            if principal_paid >= balance:
                actual_payment = balance + interest
                schedule.append({
                    "month": months,
                    "opening_balance": float(balance.quantize(PAISE, rounding=rounding_mode)),
                    "interest": float(interest.quantize(PAISE, rounding=rounding_mode)),
                    "regular_emi": float(base_emi.quantize(PAISE, rounding=rounding_mode)),
                    "extra_payment": float(max(ZERO, actual_payment - base_emi).quantize(PAISE, rounding=rounding_mode)),
                    "total_payment": float(actual_payment.quantize(PAISE, rounding=rounding_mode)),
                    "closing_balance": 0.0
                })
                balance = ZERO
                break
            else:
                op_bal = balance
                balance -= principal_paid
                schedule.append({
                    "month": months,
                    "opening_balance": float(op_bal.quantize(PAISE, rounding=rounding_mode)),
                    "interest": float(interest.quantize(PAISE, rounding=rounding_mode)),
                    "regular_emi": float(base_emi.quantize(PAISE, rounding=rounding_mode)),
                    "extra_payment": float(extra.quantize(PAISE, rounding=rounding_mode)),
                    "total_payment": float(total_payment.quantize(PAISE, rounding=rounding_mode)),
                    "closing_balance": float(balance.quantize(PAISE, rounding=rounding_mode))
                })
    else:  # Convention B
        base_emi_paise = base_emi.quantize(PAISE, rounding=rounding_mode)
        balance_paise = P.quantize(PAISE, rounding=rounding_mode)
        while balance_paise > ZERO and months < n:
            months += 1
            op_bal = balance_paise
            interest_paise = (op_bal * r).quantize(PAISE, rounding=rounding_mode)
            total_interest += interest_paise
            extra_paise = base_emi_paise if (months % 12 == 0) else ZERO
            total_payment = base_emi_paise + extra_paise
            principal_paid = total_payment - interest_paise
            
            if principal_paid >= balance_paise:
                actual_payment = balance_paise + interest_paise
                schedule.append({
                    "month": months,
                    "opening_balance": float(balance_paise),
                    "interest": float(interest_paise),
                    "regular_emi": float(base_emi_paise),
                    "extra_payment": float(max(ZERO, actual_payment - base_emi_paise)),
                    "total_payment": float(actual_payment),
                    "closing_balance": 0.0
                })
                balance_paise = ZERO
                break
            else:
                balance_paise -= principal_paid
                schedule.append({
                    "month": months,
                    "opening_balance": float(op_bal),
                    "interest": float(interest_paise),
                    "regular_emi": float(base_emi_paise),
                    "extra_payment": float(extra_paise),
                    "total_payment": float(total_payment),
                    "closing_balance": float(balance_paise)
                })
                
    interest_saved = base_res["decimal_total_interest"] - total_interest
    return {
        "strategy": "A - Annual Extra EMI (Every 12th Month)",
        "convention": convention.upper(),
        "principal": float(P),
        "annual_rate_pct": float(rate),
        "original_tenure_months": n,
        "new_tenure_months": months,
        "months_saved": n - months,
        "years_saved": round((n - months) / 12.0, 2),
        "baseline_interest": base_res["total_interest"],
        "strategy_interest": float(total_interest.quantize(PAISE, rounding=rounding_mode)),
        "interest_saved": float(interest_saved.quantize(PAISE, rounding=rounding_mode)),
        "decimal_strategy_interest": total_interest,
        "decimal_interest_saved": interest_saved,
        "schedule": schedule
    }


def simulate_prepayment_strategy_b(
    principal: Any,
    annual_rate_pct: Any,
    tenure_months: Any,
    convention: str = "A",
    rounding_mode=ROUND_HALF_UP
) -> Dict[str, Any]:
    """
    Strategy B: Regular EMI + 1/12th of regular EMI added every single month.
    """
    base_res = calculate_emi(principal, annual_rate_pct, tenure_months, rounding_mode=rounding_mode)
    base_emi = base_res["decimal_emi_exact"]
    P, rate, n = validate_loan_inputs(principal, annual_rate_pct, tenure_months)
    r = (rate / HUNDRED) / TWELVE
    extra_monthly = base_emi / TWELVE
    
    balance = P
    months = 0
    total_interest = ZERO
    schedule = []
    
    if convention.upper() == "A":
        while balance > Decimal("1e-9") and months < n:
            months += 1
            interest = balance * r
            total_interest += interest
            
            total_payment = base_emi + extra_monthly
            principal_paid = total_payment - interest
            
            if principal_paid >= balance:
                actual_payment = balance + interest
                schedule.append({
                    "month": months,
                    "opening_balance": float(balance.quantize(PAISE, rounding=rounding_mode)),
                    "interest": float(interest.quantize(PAISE, rounding=rounding_mode)),
                    "regular_emi": float(base_emi.quantize(PAISE, rounding=rounding_mode)),
                    "extra_payment": float(max(ZERO, actual_payment - base_emi).quantize(PAISE, rounding=rounding_mode)),
                    "total_payment": float(actual_payment.quantize(PAISE, rounding=rounding_mode)),
                    "closing_balance": 0.0
                })
                balance = ZERO
                break
            else:
                op_bal = balance
                balance -= principal_paid
                schedule.append({
                    "month": months,
                    "opening_balance": float(op_bal.quantize(PAISE, rounding=rounding_mode)),
                    "interest": float(interest.quantize(PAISE, rounding=rounding_mode)),
                    "regular_emi": float(base_emi.quantize(PAISE, rounding=rounding_mode)),
                    "extra_payment": float(extra_monthly.quantize(PAISE, rounding=rounding_mode)),
                    "total_payment": float(total_payment.quantize(PAISE, rounding=rounding_mode)),
                    "closing_balance": float(balance.quantize(PAISE, rounding=rounding_mode))
                })
    else:  # Convention B
        base_emi_paise = base_emi.quantize(PAISE, rounding=rounding_mode)
        extra_paise = (base_emi / TWELVE).quantize(PAISE, rounding=rounding_mode)
        total_monthly_pmt = base_emi_paise + extra_paise
        balance_paise = P.quantize(PAISE, rounding=rounding_mode)
        
        while balance_paise > ZERO and months < n:
            months += 1
            op_bal = balance_paise
            interest_paise = (op_bal * r).quantize(PAISE, rounding=rounding_mode)
            total_interest += interest_paise
            principal_paid = total_monthly_pmt - interest_paise
            
            if principal_paid >= balance_paise:
                actual_payment = balance_paise + interest_paise
                schedule.append({
                    "month": months,
                    "opening_balance": float(balance_paise),
                    "interest": float(interest_paise),
                    "regular_emi": float(base_emi_paise),
                    "extra_payment": float(max(ZERO, actual_payment - base_emi_paise)),
                    "total_payment": float(actual_payment),
                    "closing_balance": 0.0
                })
                balance_paise = ZERO
                break
            else:
                balance_paise -= principal_paid
                schedule.append({
                    "month": months,
                    "opening_balance": float(op_bal),
                    "interest": float(interest_paise),
                    "regular_emi": float(base_emi_paise),
                    "extra_payment": float(extra_paise),
                    "total_payment": float(total_monthly_pmt),
                    "closing_balance": float(balance_paise)
                })
                
    interest_saved = base_res["decimal_total_interest"] - total_interest
    return {
        "strategy": "B - Monthly 1/12th Extra EMI Added to Payment",
        "convention": convention.upper(),
        "principal": float(P),
        "annual_rate_pct": float(rate),
        "original_tenure_months": n,
        "new_tenure_months": months,
        "months_saved": n - months,
        "years_saved": round((n - months) / 12.0, 2),
        "baseline_interest": base_res["total_interest"],
        "strategy_interest": float(total_interest.quantize(PAISE, rounding=rounding_mode)),
        "interest_saved": float(interest_saved.quantize(PAISE, rounding=rounding_mode)),
        "decimal_strategy_interest": total_interest,
        "decimal_interest_saved": interest_saved,
        "schedule": schedule
    }
