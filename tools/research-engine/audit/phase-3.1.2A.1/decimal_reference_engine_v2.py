#!/usr/bin/env python3
"""
BanksCart Independent Decimal Financial Reference Engine (Version 2 - Phase 3.1.2A.1)
Author: Senior Financial Engineering Auditor & Numerical Computation Specialist

Standards:
  - Strict financial computation using Python's decimal.Decimal.
  - Isolated execution context (50-digit precision) to prevent side-effects on caller's global context.
  - Dual mathematically defined calculation conventions:
      * Convention A: Full-precision monthly reducing-balance recurrence with display rounding.
      * Convention B: Monthly paise-quantized ledger recurrence.
  - Clear separation of:
      1. NonAmortizingLoanError (mathematically impossible amortization).
      2. RepaymentHorizonExceededError (slow amortization exceeding configured safety horizon).
  - Explicit handling of zero-interest loans across all methods.
  - Strict input validation rejecting booleans, non-integer tenures, NaNs, infinities, and invalid conventions.
  - Consistent same-convention baseline interest reconciliation for prepayment strategies.
  - Comprehensive monetary representations: presentation floats, Decimal objects, string representations, and integer paise.
"""

from decimal import Decimal, ROUND_HALF_UP, ROUND_HALF_EVEN, InvalidOperation, Context, localcontext
import math
from typing import Dict, Any, List, Optional, Tuple, Union

# Module-level isolated precision context
DECIMAL_CONTEXT = Context(prec=50)

PAISE = Decimal("0.01")
ZERO = Decimal("0")
ONE = Decimal("1")
TWELVE = Decimal("12")
HUNDRED = Decimal("100")


class FinancialEngineError(Exception):
    """Base exception for all financial reference engine errors."""
    pass


class InvalidLoanParameterError(FinancialEngineError, ValueError):
    """Raised when loan input parameters fail boundary, type, or integrity validation."""
    pass


class NonAmortizingLoanError(FinancialEngineError, ValueError):
    """Raised when monthly payment cannot reduce principal (payment <= monthly interest)."""
    pass


class RepaymentHorizonExceededError(FinancialEngineError, RuntimeError):
    """Raised when loan amortizes but fails to discharge within configured maximum months."""
    pass


def _to_decimal(val: Any, param_name: str, context: Context = DECIMAL_CONTEXT) -> Decimal:
    """Safely converts an input to Decimal within an isolated context, strictly rejecting Booleans, NaN, Inf, and None."""
    if val is None:
        raise InvalidLoanParameterError(f"Missing required parameter: '{param_name}' cannot be None")
    
    # Python bool is an instance of int, so check bool explicitly first
    if isinstance(val, bool):
        raise InvalidLoanParameterError(f"Invalid type for '{param_name}': Boolean values are not allowed")
        
    try:
        if isinstance(val, float):
            if math.isnan(val) or math.isinf(val):
                raise InvalidLoanParameterError(f"Parameter '{param_name}' must be finite, got {val}")
            d = context.create_decimal(str(val))
        elif isinstance(val, (int, str)):
            d = context.create_decimal(str(val))
        elif isinstance(val, Decimal):
            d = context.create_decimal(val)
        else:
            raise InvalidLoanParameterError(f"Unsupported type for '{param_name}': {type(val).__name__}")
            
        if d.is_nan() or d.is_infinite():
            raise InvalidLoanParameterError(f"Parameter '{param_name}' cannot be NaN or Infinite")
        return d
    except (InvalidOperation, TypeError) as e:
        raise InvalidLoanParameterError(f"Cannot convert '{param_name}'={val} to Decimal: {e}")


def _validate_tenure_months(tenure_months: Any, context: Context = DECIMAL_CONTEXT) -> int:
    """Validates tenure months, strictly rejecting booleans, non-integers, and non-positive values."""
    if tenure_months is None:
        raise InvalidLoanParameterError("Missing required parameter: 'tenure_months' cannot be None")
    if isinstance(tenure_months, bool):
        raise InvalidLoanParameterError("Invalid type for 'tenure_months': Boolean values are not allowed")
    
    if isinstance(tenure_months, float):
        if not tenure_months.is_integer():
            raise InvalidLoanParameterError(f"'tenure_months' must be an integer, got non-integer float: {tenure_months}")
        n_int = int(tenure_months)
    elif isinstance(tenure_months, Decimal):
        if tenure_months.is_nan() or tenure_months.is_infinite():
            raise InvalidLoanParameterError(f"'tenure_months' cannot be NaN or Infinite: {tenure_months}")
        if tenure_months != tenure_months.to_integral_value(context=context):
            raise InvalidLoanParameterError(f"'tenure_months' must be an integer, got fractional Decimal: {tenure_months}")
        n_int = int(tenure_months)
    elif isinstance(tenure_months, str):
        try:
            d = context.create_decimal(tenure_months)
            if d != d.to_integral_value(context=context):
                raise InvalidLoanParameterError(f"'tenure_months' must be an integer, got fractional string: {tenure_months}")
            n_int = int(d)
        except InvalidOperation:
            raise InvalidLoanParameterError(f"Cannot parse 'tenure_months' string '{tenure_months}' as integer")
    elif isinstance(tenure_months, int):
        n_int = tenure_months
    else:
        raise InvalidLoanParameterError(f"Unsupported type for 'tenure_months': {type(tenure_months).__name__}")
        
    if n_int <= 0:
        raise InvalidLoanParameterError(f"'tenure_months' must be strictly positive (> 0), got {n_int}")
    return n_int


def _validate_convention(convention: str) -> str:
    """Validates amortization convention ('A' or 'B')."""
    if not isinstance(convention, str):
        raise InvalidLoanParameterError(f"Amortization convention must be a string ('A' or 'B'), got {type(convention).__name__}")
    c = convention.strip().upper()
    if c not in ("A", "B"):
        raise InvalidLoanParameterError(f"Invalid amortization convention '{convention}'. Must be 'A' or 'B'")
    return c


def _validate_max_months(max_months: Any, context: Context = DECIMAL_CONTEXT) -> int:
    """Validates maximum months horizon limit."""
    if isinstance(max_months, bool):
        raise InvalidLoanParameterError("Boolean values not allowed for 'max_months'")
    if isinstance(max_months, float):
        if not max_months.is_integer():
            raise InvalidLoanParameterError(f"'max_months' must be integer, got float {max_months}")
        m = int(max_months)
    elif isinstance(max_months, Decimal):
        if max_months != max_months.to_integral_value(context=context):
            raise InvalidLoanParameterError(f"'max_months' must be integer, got Decimal {max_months}")
        m = int(max_months)
    elif isinstance(max_months, int):
        m = max_months
    else:
        raise InvalidLoanParameterError(f"Unsupported type for 'max_months': {type(max_months).__name__}")
    if m <= 0:
        raise InvalidLoanParameterError(f"'max_months' must be strictly positive, got {m}")
    return m


def _format_monetary(d: Decimal, rounding_mode=ROUND_HALF_UP, context: Context = DECIMAL_CONTEXT) -> Dict[str, Any]:
    """Helper to return monetary values with presentation float, exact Decimal, string, and integer paise."""
    quant = d.quantize(PAISE, rounding=rounding_mode, context=context)
    paise_int = int(quant * HUNDRED)
    return {
        "float": float(quant),
        "decimal": quant,
        "raw_decimal": d,
        "str": f"{quant:.2f}",
        "paise_int": paise_int
    }


def calculate_emi(
    principal: Any,
    annual_rate_pct: Any,
    tenure_months: Any,
    rounding_mode=ROUND_HALF_UP
) -> Dict[str, Any]:
    """
    Standard French amortization closed-form calculation:
      EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
      For r == 0: EMI = P / n
    """
    with localcontext(DECIMAL_CONTEXT) as ctx:
        P = _to_decimal(principal, "principal", ctx)
        if P <= ZERO:
            raise InvalidLoanParameterError(f"Principal must be strictly positive (> 0), got {P}")
            
        rate = _to_decimal(annual_rate_pct, "annual_rate_pct", ctx)
        if rate < ZERO:
            raise InvalidLoanParameterError(f"Annual interest rate cannot be negative, got {rate}")
            
        n = _validate_tenure_months(tenure_months, ctx)
        
        if rate == ZERO:
            raw_emi = P / Decimal(n)
            emi_fmt = _format_monetary(raw_emi, rounding_mode, ctx)
            tot_rep_fmt = _format_monetary(P, rounding_mode, ctx)
            tot_int_fmt = _format_monetary(ZERO, rounding_mode, ctx)
            return {
                "principal": float(P),
                "annual_rate_pct": float(rate),
                "tenure_months": n,
                "monthly_rate": 0.0,
                "emi": emi_fmt["float"],
                "total_interest": 0.0,
                "total_repayment": tot_rep_fmt["float"],
                "raw_emi": float(raw_emi),
                "raw_total_interest": 0.0,
                "raw_total_repayment": float(P),
                "decimal_emi_exact": raw_emi,
                "decimal_emi_rounded": emi_fmt["decimal"],
                "decimal_total_interest": ZERO,
                "decimal_total_repayment": P,
                "emi_str": emi_fmt["str"],
                "total_interest_str": "0.00",
                "total_repayment_str": tot_rep_fmt["str"],
                "emi_paise": emi_fmt["paise_int"],
                "total_interest_paise": 0,
                "total_repayment_paise": tot_rep_fmt["paise_int"]
            }
            
        r = (rate / HUNDRED) / TWELVE
        factor = (ONE + r) ** Decimal(n)
        raw_emi = (P * r * factor) / (factor - ONE)
        raw_total_repayment = raw_emi * Decimal(n)
        raw_total_interest = raw_total_repayment - P
        
        emi_fmt = _format_monetary(raw_emi, rounding_mode, ctx)
        tot_int_fmt = _format_monetary(raw_total_interest, rounding_mode, ctx)
        tot_rep_fmt = _format_monetary(raw_total_repayment, rounding_mode, ctx)
        
        return {
            "principal": float(P),
            "annual_rate_pct": float(rate),
            "tenure_months": n,
            "monthly_rate": float(r),
            "emi": emi_fmt["float"],
            "total_interest": tot_int_fmt["float"],
            "total_repayment": tot_rep_fmt["float"],
            "raw_emi": float(raw_emi),
            "raw_total_interest": float(raw_total_interest),
            "raw_total_repayment": float(raw_total_repayment),
            "decimal_emi_exact": raw_emi,
            "decimal_emi_rounded": emi_fmt["decimal"],
            "decimal_total_interest": raw_total_interest,
            "decimal_total_repayment": raw_total_repayment,
            "emi_str": emi_fmt["str"],
            "total_interest_str": tot_int_fmt["str"],
            "total_repayment_str": tot_rep_fmt["str"],
            "emi_paise": emi_fmt["paise_int"],
            "total_interest_paise": tot_int_fmt["paise_int"],
            "total_repayment_paise": tot_rep_fmt["paise_int"]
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
    Computes exact months and schedule to repay loan when monthly payment is fixed.
    
    Conventions:
      - 'A': Full-precision monthly reducing-balance recurrence with display rounding.
      - 'B': Monthly paise-quantized ledger recurrence.
    """
    with localcontext(DECIMAL_CONTEXT) as ctx:
        P = _to_decimal(principal, "principal", ctx)
        if P <= ZERO:
            raise InvalidLoanParameterError(f"Principal must be strictly positive (> 0), got {P}")
            
        rate = _to_decimal(annual_rate_pct, "annual_rate_pct", ctx)
        if rate < ZERO:
            raise InvalidLoanParameterError(f"Annual interest rate cannot be negative, got {rate}")
            
        pmt = _to_decimal(fixed_monthly_payment, "fixed_monthly_payment", ctx)
        if pmt <= ZERO:
            raise InvalidLoanParameterError(f"Monthly payment must be strictly positive (> 0), got {pmt}")
            
        conv = _validate_convention(convention)
        max_m = _validate_max_months(max_months, ctx)
        
        # Zero-interest handling
        if rate == ZERO:
            analytical_n = float(P / pmt)
            schedule = []
            balance = P
            months = 0
            while balance > ZERO and months < max_m:
                months += 1
                op_bal = balance
                if pmt >= balance:
                    final_pmt = balance
                    schedule.append({
                        "month": months,
                        "opening_balance": float(op_bal),
                        "interest": 0.0,
                        "principal_paid": float(op_bal),
                        "total_payment": float(final_pmt),
                        "closing_balance": 0.0,
                        "opening_balance_str": f"{op_bal:.2f}",
                        "interest_str": "0.00",
                        "principal_paid_str": f"{op_bal:.2f}",
                        "total_payment_str": f"{final_pmt:.2f}",
                        "closing_balance_str": "0.00",
                        "_raw_opening": op_bal,
                        "_raw_interest": ZERO,
                        "_raw_principal": op_bal,
                        "_raw_payment": final_pmt,
                        "_raw_closing": ZERO
                    })
                    balance = ZERO
                    break
                else:
                    balance -= pmt
                    schedule.append({
                        "month": months,
                        "opening_balance": float(op_bal),
                        "interest": 0.0,
                        "principal_paid": float(pmt),
                        "total_payment": float(pmt),
                        "closing_balance": float(balance),
                        "opening_balance_str": f"{op_bal:.2f}",
                        "interest_str": "0.00",
                        "principal_paid_str": f"{pmt:.2f}",
                        "total_payment_str": f"{pmt:.2f}",
                        "closing_balance_str": f"{balance:.2f}",
                        "_raw_opening": op_bal,
                        "_raw_interest": ZERO,
                        "_raw_principal": pmt,
                        "_raw_payment": pmt,
                        "_raw_closing": balance
                    })
            if balance > ZERO:
                raise RepaymentHorizonExceededError(
                    f"Zero-interest loan did not amortize within {max_m} months. Unpaid balance remains ₹{balance:.2f}"
                )
            pmt_fmt = _format_monetary(pmt, rounding_mode, ctx)
            p_fmt = _format_monetary(P, rounding_mode, ctx)
            return {
                "convention": conv,
                "rounding_mode": str(rounding_mode),
                "principal": float(P),
                "annual_rate_pct": 0.0,
                "fixed_monthly_payment": pmt_fmt["float"],
                "discrete_months": months,
                "analytical_months": round(analytical_n, 2),
                "total_interest": 0.0,
                "total_repayment": p_fmt["float"],
                "raw_total_interest": 0.0,
                "raw_total_repayment": float(P),
                "decimal_total_interest": ZERO,
                "decimal_total_repayment": P,
                "total_interest_str": "0.00",
                "total_repayment_str": p_fmt["str"],
                "schedule": schedule
            }
            
        r = (rate / HUNDRED) / TWELVE
        
        # Amortization feasibility check
        if conv == "A":
            monthly_interest_m1 = P * r
            is_non_amortizing = (pmt <= monthly_interest_m1)
        else:  # Conv B
            monthly_interest_m1 = (P * r).quantize(PAISE, rounding=rounding_mode, context=ctx)
            pmt_paise = pmt.quantize(PAISE, rounding=rounding_mode, context=ctx)
            is_non_amortizing = (pmt_paise <= monthly_interest_m1)
            
        if is_non_amortizing:
            msg = (
                f"Loan is non-amortizing: monthly payment (₹{pmt:.2f}) <= Month 1 interest (₹{monthly_interest_m1:.2f}). "
                f"Principal reduction is impossible."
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
            analytical_n = -math.log(float(val)) / math.log(1.0 + float(r))
        else:
            analytical_n = float("inf")
            
        schedule = []
        balance = P
        months = 0
        total_interest = ZERO
        
        if conv == "A":
            while balance > Decimal("1e-9") and months < max_m:
                months += 1
                interest = balance * r
                total_interest += interest
                principal_payment = pmt - interest
                
                if principal_payment >= balance:
                    final_payment = balance + interest
                    op_fmt = _format_monetary(balance, rounding_mode, ctx)
                    int_fmt = _format_monetary(interest, rounding_mode, ctx)
                    fin_fmt = _format_monetary(final_payment, rounding_mode, ctx)
                    schedule.append({
                        "month": months,
                        "opening_balance": op_fmt["float"],
                        "interest": int_fmt["float"],
                        "principal_paid": op_fmt["float"],
                        "total_payment": fin_fmt["float"],
                        "closing_balance": 0.0,
                        "opening_balance_str": op_fmt["str"],
                        "interest_str": int_fmt["str"],
                        "principal_paid_str": op_fmt["str"],
                        "total_payment_str": fin_fmt["str"],
                        "closing_balance_str": "0.00",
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
                    op_fmt = _format_monetary(op_bal, rounding_mode, ctx)
                    int_fmt = _format_monetary(interest, rounding_mode, ctx)
                    prin_fmt = _format_monetary(principal_payment, rounding_mode, ctx)
                    pmt_fmt = _format_monetary(pmt, rounding_mode, ctx)
                    cl_fmt = _format_monetary(balance, rounding_mode, ctx)
                    schedule.append({
                        "month": months,
                        "opening_balance": op_fmt["float"],
                        "interest": int_fmt["float"],
                        "principal_paid": prin_fmt["float"],
                        "total_payment": pmt_fmt["float"],
                        "closing_balance": cl_fmt["float"],
                        "opening_balance_str": op_fmt["str"],
                        "interest_str": int_fmt["str"],
                        "principal_paid_str": prin_fmt["str"],
                        "total_payment_str": pmt_fmt["str"],
                        "closing_balance_str": cl_fmt["str"],
                        "_raw_opening": op_bal,
                        "_raw_interest": interest,
                        "_raw_principal": principal_payment,
                        "_raw_payment": pmt,
                        "_raw_closing": balance
                    })
        else:  # Conv B: Monthly paise-quantized ledger recurrence
            pmt_paise = pmt.quantize(PAISE, rounding=rounding_mode, context=ctx)
            balance_paise = P.quantize(PAISE, rounding=rounding_mode, context=ctx)
            
            while balance_paise > ZERO and months < max_m:
                months += 1
                op_bal = balance_paise
                interest_paise = (op_bal * r).quantize(PAISE, rounding=rounding_mode, context=ctx)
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
                        "opening_balance_str": f"{balance_paise:.2f}",
                        "interest_str": f"{interest_paise:.2f}",
                        "principal_paid_str": f"{balance_paise:.2f}",
                        "total_payment_str": f"{final_payment:.2f}",
                        "closing_balance_str": "0.00",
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
                        "opening_balance_str": f"{op_bal:.2f}",
                        "interest_str": f"{interest_paise:.2f}",
                        "principal_paid_str": f"{principal_paid:.2f}",
                        "total_payment_str": f"{pmt_paise:.2f}",
                        "closing_balance_str": f"{balance_paise:.2f}",
                        "_raw_opening": op_bal,
                        "_raw_interest": interest_paise,
                        "_raw_principal": principal_paid,
                        "_raw_payment": pmt_paise,
                        "_raw_closing": balance_paise
                    })
            balance = balance_paise
            
        if balance > Decimal("1e-6"):
            raise RepaymentHorizonExceededError(
                f"Loan amortizes but did not complete repayment within configured maximum horizon ({max_m} months). "
                f"Unpaid balance remains ₹{balance:.2f}."
            )
            
        tot_rep = P + total_interest
        tot_int_fmt = _format_monetary(total_interest, rounding_mode, ctx)
        tot_rep_fmt = _format_monetary(tot_rep, rounding_mode, ctx)
        pmt_fmt = _format_monetary(pmt, rounding_mode, ctx)
        
        return {
            "convention": conv,
            "rounding_mode": str(rounding_mode),
            "principal": float(P),
            "annual_rate_pct": float(rate),
            "fixed_monthly_payment": pmt_fmt["float"],
            "discrete_months": months,
            "analytical_months": round(analytical_n, 2),
            "total_interest": tot_int_fmt["float"],
            "total_repayment": tot_rep_fmt["float"],
            "raw_total_interest": float(total_interest),
            "raw_total_repayment": float(tot_rep),
            "decimal_total_interest": total_interest,
            "decimal_total_repayment": tot_rep,
            "total_interest_str": tot_int_fmt["str"],
            "total_repayment_str": tot_rep_fmt["str"],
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
    Baseline interest and interest saved are calculated strictly within the same declared convention.
    """
    with localcontext(DECIMAL_CONTEXT) as ctx:
        P = _to_decimal(principal, "principal", ctx)
        rate = _to_decimal(annual_rate_pct, "annual_rate_pct", ctx)
        n = _validate_tenure_months(tenure_months, ctx)
        conv = _validate_convention(convention)
        r = (rate / HUNDRED) / TWELVE
        
        base_emi_calc = calculate_emi(principal, annual_rate_pct, tenure_months, rounding_mode=rounding_mode)
        base_emi_exact = base_emi_calc["decimal_emi_exact"]
        base_emi_paise = base_emi_calc["decimal_emi_rounded"]
        
        balance = P
        months = 0
        total_interest = ZERO
        schedule = []
        
        if conv == "A":
            # Baseline under Convention A
            baseline_interest = base_emi_calc["decimal_total_interest"]
            
            while balance > Decimal("1e-9") and months < n:
                months += 1
                interest = balance * r
                total_interest += interest
                
                extra = base_emi_exact if (months % 12 == 0) else ZERO
                total_payment = base_emi_exact + extra
                principal_paid = total_payment - interest
                
                if principal_paid >= balance:
                    actual_payment = balance + interest
                    op_fmt = _format_monetary(balance, rounding_mode, ctx)
                    int_fmt = _format_monetary(interest, rounding_mode, ctx)
                    act_fmt = _format_monetary(actual_payment, rounding_mode, ctx)
                    ext_fmt = _format_monetary(max(ZERO, actual_payment - base_emi_exact), rounding_mode, ctx)
                    schedule.append({
                        "month": months,
                        "opening_balance": op_fmt["float"],
                        "interest": int_fmt["float"],
                        "regular_emi": base_emi_calc["emi"],
                        "extra_payment": ext_fmt["float"],
                        "total_payment": act_fmt["float"],
                        "closing_balance": 0.0,
                        "opening_balance_str": op_fmt["str"],
                        "interest_str": int_fmt["str"],
                        "total_payment_str": act_fmt["str"],
                        "closing_balance_str": "0.00"
                    })
                    balance = ZERO
                    break
                else:
                    op_bal = balance
                    balance -= principal_paid
                    op_fmt = _format_monetary(op_bal, rounding_mode, ctx)
                    int_fmt = _format_monetary(interest, rounding_mode, ctx)
                    tot_fmt = _format_monetary(total_payment, rounding_mode, ctx)
                    ext_fmt = _format_monetary(extra, rounding_mode, ctx)
                    cl_fmt = _format_monetary(balance, rounding_mode, ctx)
                    schedule.append({
                        "month": months,
                        "opening_balance": op_fmt["float"],
                        "interest": int_fmt["float"],
                        "regular_emi": base_emi_calc["emi"],
                        "extra_payment": ext_fmt["float"],
                        "total_payment": tot_fmt["float"],
                        "closing_balance": cl_fmt["float"],
                        "opening_balance_str": op_fmt["str"],
                        "interest_str": int_fmt["str"],
                        "total_payment_str": tot_fmt["str"],
                        "closing_balance_str": cl_fmt["str"]
                    })
        else:  # Conv B
            # Baseline under Convention B: evaluate baseline schedule with base_emi_paise
            base_b = calculate_fixed_payment_tenure(
                principal, annual_rate_pct, base_emi_paise, convention="B", rounding_mode=rounding_mode, max_months=n
            )
            baseline_interest = base_b["decimal_total_interest"]
            
            balance_paise = P.quantize(PAISE, rounding=rounding_mode, context=ctx)
            while balance_paise > ZERO and months < n:
                months += 1
                op_bal = balance_paise
                interest_paise = (op_bal * r).quantize(PAISE, rounding=rounding_mode, context=ctx)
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
                        "closing_balance": 0.0,
                        "opening_balance_str": f"{balance_paise:.2f}",
                        "interest_str": f"{interest_paise:.2f}",
                        "total_payment_str": f"{actual_payment:.2f}",
                        "closing_balance_str": "0.00"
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
                        "closing_balance": float(balance_paise),
                        "opening_balance_str": f"{op_bal:.2f}",
                        "interest_str": f"{interest_paise:.2f}",
                        "total_payment_str": f"{total_payment:.2f}",
                        "closing_balance_str": f"{balance_paise:.2f}"
                    })
                    
        interest_saved = baseline_interest - total_interest
        strat_int_fmt = _format_monetary(total_interest, rounding_mode, ctx)
        int_saved_fmt = _format_monetary(interest_saved, rounding_mode, ctx)
        base_int_fmt = _format_monetary(baseline_interest, rounding_mode, ctx)
        
        return {
            "strategy": "A - Annual Extra EMI (Every 12th Month)",
            "convention": conv,
            "principal": float(P),
            "annual_rate_pct": float(rate),
            "original_tenure_months": n,
            "new_tenure_months": months,
            "months_saved": n - months,
            "years_saved": round((n - months) / 12.0, 2),
            "baseline_interest": base_int_fmt["float"],
            "strategy_interest": strat_int_fmt["float"],
            "interest_saved": int_saved_fmt["float"],
            "decimal_baseline_interest": baseline_interest,
            "decimal_strategy_interest": total_interest,
            "decimal_interest_saved": interest_saved,
            "baseline_interest_str": base_int_fmt["str"],
            "strategy_interest_str": strat_int_fmt["str"],
            "interest_saved_str": int_saved_fmt["str"],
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
    Baseline interest and interest saved are calculated strictly within the same declared convention.
    """
    with localcontext(DECIMAL_CONTEXT) as ctx:
        P = _to_decimal(principal, "principal", ctx)
        rate = _to_decimal(annual_rate_pct, "annual_rate_pct", ctx)
        n = _validate_tenure_months(tenure_months, ctx)
        conv = _validate_convention(convention)
        r = (rate / HUNDRED) / TWELVE
        
        base_emi_calc = calculate_emi(principal, annual_rate_pct, tenure_months, rounding_mode=rounding_mode)
        base_emi_exact = base_emi_calc["decimal_emi_exact"]
        base_emi_paise = base_emi_calc["decimal_emi_rounded"]
        
        balance = P
        months = 0
        total_interest = ZERO
        schedule = []
        
        if conv == "A":
            baseline_interest = base_emi_calc["decimal_total_interest"]
            extra_monthly = base_emi_exact / TWELVE
            total_monthly_pmt = base_emi_exact + extra_monthly
            
            while balance > Decimal("1e-9") and months < n:
                months += 1
                interest = balance * r
                total_interest += interest
                principal_paid = total_monthly_pmt - interest
                
                if principal_paid >= balance:
                    actual_payment = balance + interest
                    op_fmt = _format_monetary(balance, rounding_mode, ctx)
                    int_fmt = _format_monetary(interest, rounding_mode, ctx)
                    act_fmt = _format_monetary(actual_payment, rounding_mode, ctx)
                    ext_fmt = _format_monetary(max(ZERO, actual_payment - base_emi_exact), rounding_mode, ctx)
                    schedule.append({
                        "month": months,
                        "opening_balance": op_fmt["float"],
                        "interest": int_fmt["float"],
                        "regular_emi": base_emi_calc["emi"],
                        "extra_payment": ext_fmt["float"],
                        "total_payment": act_fmt["float"],
                        "closing_balance": 0.0,
                        "opening_balance_str": op_fmt["str"],
                        "interest_str": int_fmt["str"],
                        "total_payment_str": act_fmt["str"],
                        "closing_balance_str": "0.00"
                    })
                    balance = ZERO
                    break
                else:
                    op_bal = balance
                    balance -= principal_paid
                    op_fmt = _format_monetary(op_bal, rounding_mode, ctx)
                    int_fmt = _format_monetary(interest, rounding_mode, ctx)
                    tot_fmt = _format_monetary(total_monthly_pmt, rounding_mode, ctx)
                    ext_fmt = _format_monetary(extra_monthly, rounding_mode, ctx)
                    cl_fmt = _format_monetary(balance, rounding_mode, ctx)
                    schedule.append({
                        "month": months,
                        "opening_balance": op_fmt["float"],
                        "interest": int_fmt["float"],
                        "regular_emi": base_emi_calc["emi"],
                        "extra_payment": ext_fmt["float"],
                        "total_payment": tot_fmt["float"],
                        "closing_balance": cl_fmt["float"],
                        "opening_balance_str": op_fmt["str"],
                        "interest_str": int_fmt["str"],
                        "total_payment_str": tot_fmt["str"],
                        "closing_balance_str": cl_fmt["str"]
                    })
        else:  # Conv B
            base_b = calculate_fixed_payment_tenure(
                principal, annual_rate_pct, base_emi_paise, convention="B", rounding_mode=rounding_mode, max_months=n
            )
            baseline_interest = base_b["decimal_total_interest"]
            
            extra_paise = (base_emi_paise / TWELVE).quantize(PAISE, rounding=rounding_mode, context=ctx)
            total_monthly_pmt = base_emi_paise + extra_paise
            balance_paise = P.quantize(PAISE, rounding=rounding_mode, context=ctx)
            
            while balance_paise > ZERO and months < n:
                months += 1
                op_bal = balance_paise
                interest_paise = (op_bal * r).quantize(PAISE, rounding=rounding_mode, context=ctx)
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
                        "closing_balance": 0.0,
                        "opening_balance_str": f"{balance_paise:.2f}",
                        "interest_str": f"{interest_paise:.2f}",
                        "total_payment_str": f"{actual_payment:.2f}",
                        "closing_balance_str": "0.00"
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
                        "closing_balance": float(balance_paise),
                        "opening_balance_str": f"{op_bal:.2f}",
                        "interest_str": f"{interest_paise:.2f}",
                        "total_payment_str": f"{total_monthly_pmt:.2f}",
                        "closing_balance_str": f"{balance_paise:.2f}"
                    })
                    
        interest_saved = baseline_interest - total_interest
        strat_int_fmt = _format_monetary(total_interest, rounding_mode, ctx)
        int_saved_fmt = _format_monetary(interest_saved, rounding_mode, ctx)
        base_int_fmt = _format_monetary(baseline_interest, rounding_mode, ctx)
        
        return {
            "strategy": "B - Monthly 1/12th Extra EMI Added to Payment",
            "convention": conv,
            "principal": float(P),
            "annual_rate_pct": float(rate),
            "original_tenure_months": n,
            "new_tenure_months": months,
            "months_saved": n - months,
            "years_saved": round((n - months) / 12.0, 2),
            "baseline_interest": base_int_fmt["float"],
            "strategy_interest": strat_int_fmt["float"],
            "interest_saved": int_saved_fmt["float"],
            "decimal_baseline_interest": baseline_interest,
            "decimal_strategy_interest": total_interest,
            "decimal_interest_saved": interest_saved,
            "baseline_interest_str": base_int_fmt["str"],
            "strategy_interest_str": strat_int_fmt["str"],
            "interest_saved_str": int_saved_fmt["str"],
            "schedule": schedule
        }
