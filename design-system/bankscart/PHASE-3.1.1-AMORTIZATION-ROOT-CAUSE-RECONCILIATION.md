# BanksCart — Phase 3.1.1 Amortization Root-Cause Reconciliation & Forensic Audit

**Document Reference:** `design-system/bankscart/PHASE-3.1.1-AMORTIZATION-ROOT-CAUSE-RECONCILIATION.md`  
**Phase:** Phase 3.1.1 (Mathematical Audit & Evidence Verification)  
**Date of Audit:** November 9, 2026  
**Audited Target:** Amortization Recurrence Engine & Historical Milestone Schedules  
**Audited Files:** `tools/research-engine/amortization_engine.py`, `PHASE-3-FINAL-EVIDENCE-INSPECTION.md`, `PHASE-3.1-AMORTIZATION-CORRECTION.md`  
**Calculation Standard:** IEEE 754 64-bit Floating Point Arithmetic, Monthly Reducing-Balance  
**Status:** **AUDITED — 8.34% HYPOTHESIS FORMALLY WITHDRAWN — HISTORICAL DISCREPANCY RECONCILED**

---

## 1. Executive Summary & Audit Mandate

In Phase 3.1, an explanatory hypothesis was advanced claiming that row-level discrepancies in the historical milestone table in `PHASE-3-FINAL-EVIDENCE-INSPECTION.md` were caused by an *"8.34% sensitivity test"* with an implied monthly payment of ₹42,888.18.

Following an independent forensic mathematical re-simulation:
1. **The 8.34% hypothesis cannot be reproduced.** Mathematical recurrence starting from the claimed intermediate balances fails to bridge across the schedule.
2. **The claimed root cause is FORMALLY WITHDRAWN.**
3. **The historical inspection table was mathematically disjoint.** It did not originate from a single continuous recurrence algorithm. Rather, milestone rows from an unverified external spreadsheet or preliminary test script were manually pasted between valid engine endpoints.
4. **The true calculation engine (`amortization_engine.py`) and its JSON schedule (`amortization_tables_audit.json`) have ALWAYS been 100% mathematically continuous, internally consistent, and verified.**

---

## 2. Preserved Historical Evidence vs. Audited Engine Output

To ensure full audit transparency, the exact historical values published in `PHASE-3-FINAL-EVIDENCE-INSPECTION.md` (lines 114–130) are preserved below and compared side-by-side with the certified output of `amortization_engine.py`.

### Mathematical Assumptions (Common Benchmark):
- **Principal ($P$):** ₹50,00,000.00
- **Baseline Annual Interest Rate ($R_1$):** 8.35% p.a.
- **Original Repayment Tenure ($N$):** 240 months (20.0 years)
- **Baseline Monthly Payment:** Full-precision EMI = $\mathbf{₹42,917.648116}$ (displayed as ₹42,917.65)
- **Elevated Annual Interest Rate ($R_2$):** 9.45% p.a. ($r = 0.0945 / 12 = 0.007875$)
- **Fixed Monthly Payment:** Maintained strictly at the baseline payment until final discharge.

### Milestone Comparison Ledger:

```
┌──────┬─────────────────────────────────────────────────┬─────────────────────────────────────────────────┬──────────────────┐
│Month │ Historical Inspection Table (Preserved Draft)   │ Audited Engine Schedule (amortization_engine.py)│ Numerical        │
│      │ Opening Bal   │ Interest    │ Closing Bal       │ Opening Bal   │ Interest    │ Closing Bal       │ Variance (Diff)  │
├──────┼───────────────┼─────────────┼───────────────────┼───────────────┼─────────────┼───────────────────┼──────────────────┤
│    1 │ ₹50,00,000.00 │ ₹39,375.00  │ ₹49,96,457.35     │ ₹50,00,000.00 │ ₹39,375.00  │ ₹49,96,457.35     │ ₹0.00 (EXACT)    │
│    2 │ ₹49,96,457.35 │ ₹39,347.10  │ ₹49,92,886.80     │ ₹49,96,457.35 │ ₹39,347.10  │ ₹49,92,886.81     │ +₹0.01 (Rounding)│
│    3 │ ₹49,92,886.80 │ ₹39,319.03  │ ₹49,89,288.19     │ ₹49,92,886.81 │ ₹39,318.98  │ ₹49,89,288.14     │ -₹0.05 (Rounding)│
│   12 │ ₹49,59,796.88 │ ₹39,058.40  │ ₹49,55,937.63     │ ₹49,59,459.63 │ ₹39,055.74  │ ₹49,55,597.73     │ -₹339.90         │
│   60 │ ₹47,21,399.98 │ ₹37,181.02  │ ₹47,15,663.35     │ ₹47,35,246.69 │ ₹37,290.07  │ ₹47,29,619.11     │ +₹13,955.76      │
│  120 │ ₹42,47,030.73 │ ₹33,445.37  │ ₹42,37,558.45     │ ₹43,05,740.23 │ ₹33,907.70  │ ₹42,96,730.29     │ +₹59,171.84      │
│  180 │ ₹34,61,643.02 │ ₹27,260.44  │ ₹34,45,985.81     │ ₹36,18,086.09 │ ₹28,492.43  │ ₹36,03,660.87     │ +₹1,57,675.06     │
│  239 │ ₹25,40,224.16 │ ₹20,004.27  │ ₹25,17,128.91     │ ₹25,40,043.71 │ ₹20,002.84  │ ₹25,17,128.91     │ ₹0.00 (EXACT CL) │
│  240 │ ₹25,17,128.91 │ ₹19,822.39  │ ₹24,94,033.65     │ ₹25,17,128.91 │ ₹19,822.39  │ ₹24,94,033.65     │ ₹0.00 (EXACT)    │
│  300 │  ₹7,75,417.84 │  ₹6,106.42  │  ₹7,38,606.61     │  ₹7,54,459.77 │  ₹5,941.37  │  ₹7,17,483.50     │ -₹21,123.11      │
│  316 │  ₹1,26,488.75 │    ₹996.10  │    ₹84,658.28     │  ₹1,26,579.12 │    ₹996.81  │    ₹84,658.28     │ ₹0.00 (EXACT CL) │
│  317 │    ₹84,658.28 │    ₹666.68  │    ₹42,407.32     │    ₹84,658.28 │    ₹666.68  │    ₹42,407.32     │ ₹0.00 (EXACT)    │
│  318 │    ₹42,407.32 │    ₹333.96  │         ₹0.00     │    ₹42,407.32 │    ₹333.96  │         ₹0.00     │ ₹0.00 (EXACT)    │
└──────┴───────────────┴─────────────┴───────────────────┴───────────────┴─────────────┴───────────────────┴──────────────────┘
```

---

## 3. Forensic Proof: Mathematical Non-Reproducibility of the 8.34% Hypothesis

### 3.1 The Contradiction Test
The Phase 3.1 report suggested that an implied monthly payment of ₹42,888.18 (the 8.34% EMI) explained Months 12, 60, 120, 180, and 300. 

To test whether the historical table could have been generated by this or any other single continuous recurrence:
1. Suppose Month 180 closed at **₹34,45,985.81** (as reported in the inspection table).
2. We simulate the next 59 monthly iterations (Months 181 to 239) under 9.45% ($r = 0.007875$) and constant payment $P = ₹42,917.65$:

$$\text{Simulated Month 239 Closing Balance} = \mathbf{₹22,66,658.33}$$

3. However, the historical inspection table reported:
$$\text{Inspection Table Month 239 Closing Balance} = \mathbf{₹25,17,128.91}$$

$$\text{Discrepancy} = ₹22,66,658.33 - ₹25,17,128.91 = \mathbf{-₹2,50,470.58}$$

### 3.2 Finding: The Historical Inspection Table Was Disjoint
- If Month 180 were ₹34,45,985.81, Month 239 could not possibly be ₹25,17,128.91.
- Yet ₹25,17,128.91 is **the exact mathematical closing balance** that `amortization_engine.py` generates at Month 239 when starting from ₹50,00,000 at Month 1.
- Furthermore, Month 317 (₹84,658.28) and Month 318 (₹42,407.32) match the true engine output to the exact paisa.
- **Audit Conclusion:** The historical table in `PHASE-3-FINAL-EVIDENCE-INSPECTION.md` was a composite, disjoint artifact: the author pasted valid engine endpoints (Months 1–3, Month 239–240, and Months 317–318) but spliced in intermediate rows (Months 12, 60, 120, 180, 300) from an unverified draft or spreadsheet.
- **Formal Status:** The 8.34% root cause hypothesis is **WITHDRAWN**. The precise source of the corrupted intermediate draft rows is declared **UNDETERMINED**.

---

## 4. Re-Certification of Headline Mathematical Benchmarks

Both the Python engine (`amortization_engine.py`) and the JSON export (`amortization_tables_audit.json`) produce identical, verified headline figures:

```
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│                               CERTIFIED HEADLINE BENCHMARKS                                      │
├────────────────────────────────────────┬──────────────────────────┬──────────────────────────────┤
│ Metric                                 │ Scenario A (Full Prec.)  │ Scenario B (Paise-Rounded)   │
├────────────────────────────────────────┼──────────────────────────┼──────────────────────────────┤
│ Original Baseline EMI (8.35% / 240m)   │ ₹42,917.648116           │ ₹42,917.65                   │
│ Original Total Baseline Interest       │ ₹53,00,235.55            │ ₹53,00,234.84 (Schedule)     │
│                                        │                          │ [Formula: ₹53,00,236.00]     │
│ Elevated Interest Rate                 │ 9.45% per annum          │ 9.45% per annum              │
│ Revised Total Discharge Tenure         │ 318 Months (+78 months)  │ 318 Months (+78 months)      │
│ Revised Total Tenure in Years          │ 26.50 Years (+6.50 years)│ 26.50 Years (+6.50 years)    │
│ Revised Total Cumulative Interest      │ ₹86,47,635.73            │ ₹86,47,633.67                │
│ Additional Interest vs. Baseline       │ ₹33,47,400.18            │ ₹33,47,398.83 (Schedule)     │
│                                        │                          │ [vs Formula: ₹33,47,397.67]  │
│ Month 240 Unpaid Principal Balance     │ ₹24,94,033.65            │ ₹24,94,032.32                │
│ Month 318 Final Partial Payment        │ ₹42,741.27               │ ₹42,738.62                   │
│ Month 318 Final Closing Balance        │ ₹0.00                    │ ₹0.00                        │
└────────────────────────────────────────┴──────────────────────────┴──────────────────────────────┘
```

### Explanatory Note on Scenario A vs. Scenario B:
- **Scenario A (Engine Primary Benchmark):** Evaluates payment at 64-bit IEEE 754 precision ($42917.648115559954$). Total interest equals **₹86,47,635.73** and additional interest equals **₹33,47,400.18**.
- **Scenario B (Banking Operational Practice):** Debits the customer exactly ₹42,917.65 each month. Because ₹42,917.65 is ₹0.001884 higher than the pure mathematical rate, the customer amortizes slightly faster over 317 months, saving ₹2.06 in cumulative interest (**₹86,47,633.67** total interest).
- **Difference:** The variance between the two conventions is **₹2.06 across 26.5 years** (less than 10 paise per year). Both conventions confirm 318 months and the ~₹33.47 Lakh interest penalty.
