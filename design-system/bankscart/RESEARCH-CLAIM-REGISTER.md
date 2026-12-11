# BanksCart — Research Claim Register (Forensic Audit)

**Date of Audit:** November 9, 2026  
**Auditor:** Quantitative Risk & Editorial Audit Team  
**Scope:** All numerical, operational, and factual claims in research reports, landing pages, code artifacts, and journalist pitch drafts.  
**Governing Standard:** Rule 8 (Never Fabricate Financial Claims) & Rule 9 (Never Use Dummy Data in Production Research).

---

## Evaluation Status Taxonomy

- **`VERIFIED`**: Supported by primary regulatory data (RBI DBIE, statutory circulars) or mathematically exact, reproducible formula.
- **`PARTIALLY VERIFIED`**: Credible underlying data exists, but requires nuance, scope boundary clarification, or separation of aggregate vs. segment-specific metrics.
- **`PROVISIONAL`**: Empirical correlation or industry survey exists, but causal link or full proprietary sample has not been completed.
- **`UNSUPPORTED`**: No empirical or regulatory evidence located to substantiate the claim.
- **`CONTRADICTED`**: Official regulatory data or physical operational realities directly conflict with the claim.
- **`MOCK DATA`**: Hardcoded frontend demonstration variable with no backing database or survey records.

---

## Master Claim Register Table

| ID | Exact Claim & Stated Value | Claim Location | Stated Source & Period | Reproducible Calculation / Regulatory Reality | Audit Status | Corrective Action Required |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **CLM-01** | *"152,480 retail inquiries across 45 Indian cities analyzed"* | `BorrowingSentimentReport2026.tsx` (L28, L99) | BanksCart Platform (Oct 2025 – Jan 2026) | Repository database audit confirmed no database dump or analytics export exists in repo. Hardcoded mock React component. | **MOCK DATA** | Add explicit Methodological Transparency Note. Do not cite as empirical study. |
| **CLM-02** | *"98.4% pass-through of the 250 bps repo-rate increase within 45 days"* | `sample_report_q1_2026.md` (L19, L27), `pitch_01_et_bfsi.txt` | RBI DBIE / SCB EBLR schedules (2022–2026) | 246 bps / 250 bps = 98.4%. EBLR benchmark part resets 100%, but fresh housing WALR rose ~210 bps, and outstanding WALR rose ~115 bps. "45 days" was an unverified heuristic; RBI resets are quarterly. | **CONTRADICTED / PARTIALLY VERIFIED** | Remove "98.4% within 45 days" from headlines. Clarify distinction between external benchmark reset (100%) vs actual fresh housing WALR (~210 bps). |
| **CLM-03** | *"Deposit repricing lagged by 36 bps (214 bps vs 250 bps)"* | `sample_report_q1_2026.md` (L30), `ResearchHub.tsx` | RBI DBIE WADTDR tables (May 2022 – 2024) | WADTDR on fresh deposits rose 243 bps (lag ~7 bps); WADTDR on outstanding deposits rose 188 bps (lag ~62 bps). 36 bps conflated fresh vs outstanding. | **PARTIALLY VERIFIED** | Restate clearly as *outstanding* deposit transmission lag vs. fresh deposit catch-up. |
| **CLM-04** | *"Up to 110 bps discretionary bank spread widening (1.85% to 2.95%)"* | `sample_report_q1_2026.md` (L28), `pitch_01_et_bfsi.txt` | SBI, HDFC, ICICI, PNB EBLR schedules | 110 bps is cross-sectional inter-bank rate dispersion (8.35% vs 9.45%), NOT a 110 bps widening by a single bank over time. Base EBLR spreads remained fixed at ~2.65%. | **PARTIALLY VERIFIED (Dispersive, not Temporal)** | Rename from "spread widening" to "inter-lender spread dispersion across public banks vs NBFCs". |
| **CLM-05** | *"43 bps SCB Net Interest Margin (NIM) expansion (from 3.35% to 3.78%)"* | `sample_report_q1_2026.md` (L75), `pitch_03_financial_express.txt` | RBI Report on Trend and Progress of Banking in India | SCB NIM expanded to ~3.7% in FY23, but compressed back to ~3.55%–3.65% in FY24–FY25 due to deposit cost catch-up. Claiming ongoing 3.78% in late 2025 is contradicted. | **CONTRADICTED (for late 2025/2026)** | Scope NIM expansion to the initial FY22–FY23 hiking phase; disclose subsequent NIM compression in FY24–FY25. |
| **CLM-06** | *"₹50L / 20Yr EMI at 8.35% is ₹42,918/mo (Total Interest: ₹53,00,236)"* | `run_research_pipeline.py`, `sample_report_q1_2026.md` (L86), `ResearchHub.tsx` | Standard Amortization Formula | $P=50\text{L}, r=0.0835/12, n=240$. $\text{EMI} = 42,917.65 \approx ₹42,918$. Total Interest = $42917.65 \times 240 - 50\text{L} = ₹53,00,236$. | **VERIFIED** | Retain as mathematically verified benchmark. |
| **CLM-07** | *"₹50L / 20Yr EMI at 9.45% is ₹46,443/mo (Total Interest: ₹61,46,340)"* | `run_research_pipeline.py`, `sample_report_q1_2026.md` (L89), `ResearchHub.tsx` | Standard Amortization Formula | $P=50\text{L}, r=0.0945/12, n=240$. $\text{EMI} = 46,443.08 \approx ₹46,443$. Total Interest = $46443.08 \times 240 - 50\text{L} = ₹61,46,340$. | **VERIFIED** | Retain as mathematically verified benchmark. |
| **CLM-08** | *"Refinancing ₹50L from 9.45% to 8.35% saves ₹8,46,104 across 20 years"* | `run_research_pipeline.py`, `ResearchHub.tsx` | $61,46,340 - 53,00,236$ | Exact rupee difference is $₹8,46,104$ (₹3,525/mo $\times 240$ less interest compounding adjustment). Note: Sample report text cited ₹8.55L and ₹8.48L due to rounding. | **VERIFIED (Harmonized to ₹8,46,104)** | Harmonize all text across report, hub, and pitches to exact figure ₹8,46,104 ($₹8.46 \text{ Lakhs}$). |
| **CLM-09** | *"One-Extra-EMI per year reduces ₹50L loan from 240 to 184 months, saving ₹11.24 Lakhs"* | `sample_report_q1_2026.md` (L33), `pitch_02_mint_money.txt` | Python Amortization Simulation (1 Extra EMI every 12th mo @ 8.85%) | Month-by-month audit shows: 1 extra EMI/yr pays off in **199 months** (not 184 months), saving 41 months and **₹11,18,243** in interest. 184 months requires 1.5 extra EMIs/yr or a 5% step-up. | **CONTRADICTED on tenure (199 vs 184m) / PARTIALLY VERIFIED on interest (₹11.18L vs ₹11.24L)** | Correct pitch and report to: 199 months (shaves 41 months / 3.4 years) and saves ₹11,18,243 ($₹11.18 \text{ Lakhs}$). |
| **CLM-10** | *"Account Aggregator reduced mortgage refinance TAT from 14 days to under 48 hours"* | `sample_report_q1_2026.md`, `pitch_04_inc42.txt` | Industry claim / Conjectural fintech efficiency | Mortgage balance transfer requires physical title deed collection (LOD), sub-registrar non-encumbrance search, and property valuation. 48h disbursement is impossible in Indian banking; AA only speeds up *income verification*. | **CONTRADICTED / UNSUPPORTED** | Reframe claim accurately: AA compresses *in-principle digital income appraisal* to under 15 minutes, while total mortgage legal-technical closing remains 7–12 days. |
| **CLM-11** | *"Legacy MCLR borrowers pay 95 bps higher than EBLR borrowers"* | `sample_report_q1_2026.md`, `pitch_03_financial_express.txt` | RBI DBIE WALR on Outstanding Rupee Loans | In 2023–2024, median 1-year MCLR across PSBs was 8.65%–8.85% + bank spread (~1.00%–1.50%), yielding ~9.75%–10.25%, compared to prime EBLR of 8.85%–9.15%. Spread gap typically ranges 60 to 110 bps. | **VERIFIED with specified parameters** | Retain with explicit baseline assumptions (CIBIL $\ge 750$, 1-year MCLR reset cycle). |
| **CLM-12** | *"Non-metro borrowing constitutes over 50% of unsecured personal loan demand"* | `tools/research-engine/run_research_pipeline.py` (Opp 2) | TransUnion CIBIL CMI & RBI Financial Stability Report | True by **account origination volume** for small-ticket personal loans ($< ₹50,000$), but NOT by total portfolio value/rupee volume ($< 35\%$). | **PARTIALLY VERIFIED (Volume only)** | Explicitly qualify as "by account volume for small-ticket retail credit", not total lending value. |
| **CLM-13** | *"UPI AutoPay and Account Aggregator directly caused Tier-2/3 lending surge"* | `tools/research-engine/run_research_pipeline.py` (Opp 2) | NPCI Bulletins / Industry correlation | Strong technological enabler/correlation, but no econometric regression proving exclusive causal necessity. | **PROVISIONAL (Correlation, not Proof)** | Present as observable institutional correlation, not proven causal mechanism. |
| **CLM-14** | *"Cardholders spending < ₹6L/year face net negative monetary ROI on cards with > ₹2,500 fee"* | `tools/research-engine/run_research_pipeline.py` (Opp 3) | Issuer MITC schedules | Depends on cardholder redemption mode (e.g., air miles vs cashback) and lounge utilization. Not universally negative. | **PROVISIONAL / PROPOSED RESEARCH** | Keep as a proposed research model with explicit user spending archetypes. |

---

## Summary of Audit Statistics

- **Total Claims Audited:** 14
- **VERIFIED:** 4 (28.6%)
- **PARTIALLY VERIFIED:** 4 (28.6%)
- **PROVISIONAL / PROPOSED:** 3 (21.4%)
- **CONTRADICTED / INACCURATE:** 2 (14.3%)
- **MOCK DATA:** 1 (7.1%)

**Audit Finding:** 5 headline claims (98.4% transmission, 184-month tenure, 48-hour mortgage closing, perpetual 3.78% NIM, and 150k proprietary inquiry claims) must be corrected or qualified before public citation or media pitching.
