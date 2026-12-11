# BanksCart – Research Methodology & Analytical Standards
**Version:** 1.0.0  
**Effective Date:** November 9, 2026  
**Auditor:** Autonomous Digital PR & Financial Research Engine  
**Project:** BanksCart (`https://www.bankscart.com`)

---

## 1. Core Principles of Research Integrity

BanksCart adheres to Tier-1 financial research standards comparable to central banking bulletins and institutional equity research:

1. **Empirical Grounding:** Every claim, statistic, percentage, and chart must be derived from verified primary source data or mathematically reproducible models.
2. **Methodological Transparency:** Readers, journalists, and peer researchers must be able to reproduce every figure using the documented data inputs and formulas.
3. **Distribution Rigor:** Because financial income and loan inquiry distributions in India are heavily right-skewed, **median values and interquartile ranges (IQR)** must be reported alongside or in place of simple arithmetic means.
4. **Clear Attribution & Source Disclosures:** All third-party data points (RBI, MOSPI, NPCI, CIBIL) must cite the exact publication title, release table, and date of access.

---

## 2. Standard Mathematical & Financial Formulas

### 2.1 Reducing-Balance Loan Amortization Formula
The standard reducing-balance monthly installment ($E$) used across all loan analysis is:

$$E = P \cdot \frac{r(1+r)^n}{(1+r)^n - 1}$$

Where:
- $P$ = Principal loan amount
- $r$ = Monthly interest rate ($\text{Annual APR} / 12 / 100$)
- $n$ = Total repayment tenure in months

### 2.2 External Benchmark Lending Rate (EBLR) Transmission Spread
To evaluate how quickly RBI repo rate revisions transfer to retail mortgage borrowers:

$$\Delta_{\text{transmission}} = \text{WALR}_{\text{floating}} - \text{Repo Rate}_{\text{RBI}}$$

Where:
- $\text{WALR}_{\text{floating}}$ = Weighted Average Lending Rate on outstanding floating home loans.
- A widening $\Delta_{\text{transmission}}$ indicates margin expansion by commercial banks; a narrowing spread indicates margin compression and consumer rate relief.

### 2.3 Net Annual Credit Card Reward ROI Index
To assess real consumer value after mandatory annual fees:

$$\text{ROI}_{\text{net}} = \frac{\sum(\text{Annual Spend}_i \times \text{Reward Rate}_i) + \text{Vouchers}_{\text{milestone}} - \text{Annual Fee} - \text{GST}_{\text{fee}}}{\text{Annual Spend}_{\text{total}}} \times 100$$

Where:
- GST on credit card annual fees is fixed at $18\%$.
- Expired or unredeemable reward points are discounted at a statutory $30\%$ breakage rate.

---

## 3. The 5-Agent Autonomous Research Workflow

```mermaid
sequenceDiagram
    autonumber
    actor PR_Lead as Human PR Lead
    participant Planner as Agent 1: Research Planner
    participant Collector as Agent 2: Research Collector
    participant Analyst as Agent 3: Data Analyst
    participant FactChecker as Agent 4: Fact Checker
    participant Writer as Agent 5: Research Writer

    PR_Lead->>Planner: Request quarterly research pipeline
    Planner->>Collector: Dispatch target research hypothesis & indicators
    Collector->>Analyst: Deliver verified source extracts (RBI, NPCI, Bank tables)
    Analyst->>FactChecker: Deliver calculated tables, formulas & distributions
    FactChecker->>Analyst: Review verification audit (Reject / Approve claims)
    FactChecker->>Writer: Hand over verified dataset & statistical boundaries
    Writer->>PR_Lead: Deliver draft research report & press briefing
    PR_Lead-->>Writer: Human approval to publish & pitch
```

### Stage Responsibilities:
- **Agent 1 (Research Planner):** Evaluates macro financial cycles, consumer search demand, and news agendas to formulate hypotheses with high public utility.
- **Agent 2 (Research Collector):** Gathers structured data exclusively from authenticated regulatory databases, statutory filings, and verified live rate registries. Records timestamped source URLs and archive snapshots.
- **Agent 3 (Data Analyst):** Computes descriptive statistics, trend analysis, CAGR, and correlations. Generates SVG/JSON visualization payloads.
- **Agent 4 (Fact Checker):** Verifies that sample sizes meet minimum thresholds ($N \ge 100$), tests calculation consistency, ensures no misleading extrapolations are made, and checks counter-evidence.
- **Agent 5 (Research Writer):** Drafts academic-grade, publication-ready research reports containing executive summaries, methodologies, charts, limitations, and press contacts.

---

## 4. Limitations & Boundary Disclosures

Every BanksCart research release must include an explicit **Limitations Section** acknowledging:
- **Sample Selection Bias:** Online loan comparison users typically skew slightly younger, more digitally literate, and more urban than the overall Indian borrowing populace.
- **Regulatory Jurisdiction:** Interest rate regulations, EBLR mandates, and foreclosure penalty exemptions cited apply strictly to the Republic of India under RBI oversight.
- **Non-Lender Role:** Reiteration that BanksCart operates as an independent digital marketplace and lending service provider (LSP), not a balance-sheet underwriter.
