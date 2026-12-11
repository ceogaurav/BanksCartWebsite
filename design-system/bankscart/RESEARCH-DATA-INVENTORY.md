# BanksCart – Research Data Inventory & Source Audit
**Version:** 1.0.0  
**Audit Date:** November 9, 2026  
**Auditor:** Autonomous Digital PR & Financial Research Engine  
**Project:** BanksCart (`https://www.bankscart.com`)

---

## 1. Executive Summary & Integrity Audit

This document establishes the factual inventory of internal and external data assets available for original financial research at BanksCart. In compliance with **Rule 8 & 9 of the BanksCart Master Agent Rules**, BanksCart prohibits the fabrication of data, artificial sample sizes, or unsubstantiated empirical claims.

### Audit of `src/pages/research/BorrowingSentimentReport2026.tsx`
- **Claimed in UI Component:** "Empirical Analysis of 152,480 Retail Credit Inquiries Across 45 Indian Cities (Oct 1, 2025 – Jan 15, 2026)."
- **Physical Codebase Audit Result:** **NO RAW OR AGGREGATED DATASET OF 152,480 INQUIRIES EXISTS IN THE REPOSITORY OR CONNECTED BACKEND.**
- **Classification:** The figures in `BorrowingSentimentReport2026.tsx` represent hardcoded demonstration copy created for design and presentation purposes rather than an exportable empirical database.
- **Remediation Directive:** Moving forward, any report published under the BanksCart banner must be based on:
  1. Real, observed aggregate platform metrics (with clear disclosure of sample size limitations), OR
  2. Synthesized public datasets from statutory regulatory authorities (RBI, NPCI, MOSPI, SEBI) cross-referenced against BanksCart's proprietary calculation models.

---

## 2. Internal Data Assets & Availability Status

| Asset / Source | Current State | Time Period | Fields Available | Privacy & Legal Classification | Usable for Research? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Loan Applications (`loanApplications`)** | Prototype seed records (`SEED_APPLICATIONS`) in `AdminApplicationsPage.tsx`. | Dev / Seed Mode | Loan type, desired amount, city, employment type, monthly income, tenure. | PII present (Name, phone, email). Must be stripped prior to any aggregation. | ⚠️ **Limited / Low Sample** (Seed data only; cannot be cited as national survey). |
| **CIBIL Score Checks (`cibilScoreChecks`)** | Local diagnostic form submissions. | Active User Sessions | Score tier, bureau provider, city, pin code. | PII present (PAN, Phone). Protected under DPDP Act 2023. | ⚠️ **Anonymized Tiers Only** (Minimum group size $N \ge 100$ per demographic slice). |
| **Calculator Interactions** | Client-side stateless math engines (44 calculators). | Real-time sessions | Principal amount requested, tenure selected, interest rate queried. | **Non-PII**. Pure mathematical parameter queries. | ✅ **High Potential** (Aggregated slider query distributions can be tracked safely). |
| **Rate Comparison Registry (`seoRegistry.ts` / Live Bank Tables)** | Verified benchmark rates from 30+ scheduled commercial banks. | Live & Current (2026) | Minimum & maximum APR, processing fees, loan-to-value (LTV), tenure limits. | **Public Commercial Disclosures**. | ✅ **100% Usable** (Authoritative benchmark for interest rate transmission studies). |

---

## 3. Authoritative External Data Sources (Primary Research Anchors)

To ensure zero fabrication and bulletproof credibility with journalists, BanksCart utilizes the following public regulatory data sources:

### 3.1 Reserve Bank of India (RBI)
- **Database on Indian Economy (DBIE):** `https://dbie.rbi.org.in`
  - *Dataset:* Sectoral Deployment of Bank Credit (Monthly).
  - *Dataset:* Weighted Average Lending Rate (WALR) and Marginal Cost of Funds based Lending Rate (MCLR).
  - *Dataset:* External Benchmark Lending Rate (EBLR) linked to Repo Rate.
- **Financial Stability Report (FSR):** Semi-annual regulatory health report on retail lending delinquency, asset quality, and unsecured credit expansion.
- **Monetary Policy Committee (MPC) Minutes:** Bi-monthly decisions, inflation projections, and liquidity targets.

### 3.2 National Payments Corporation of India (NPCI)
- **UPI Product Statistics:** `https://www.npci.org.in`
  - Monthly transaction volume, value, and average ticket size.
  - UPI AutoPay recurring mandate adoption (crucial indicator of micro-loan repayment automation).

### 3.3 Ministry of Statistics and Programme Implementation (MOSPI)
- **Consumer Price Index (CPI):** Monthly retail inflation releases (Housing, Fuel, and Core inflation).
- **Periodic Labour Force Survey (PLFS):** Wage and employment indices across urban and rural zones.

### 3.4 TransUnion CIBIL & Credit Bureau Public Disclosures
- **CIBIL Market Insights & Credit Market Indicator (CMI):**
  - Public quarterly publications tracking retail credit demand, inquiry volumes, and approval rates across score bands (<650, 650–749, 750+).

---

## 4. Ethical Data Governance & Privacy Safeguards (DPDP Act 2023)

When handling any internal user data for research purposes, BanksCart enforces the following non-negotiable boundaries:

1. **Zero Raw PII Ingestion:** No PAN, Aadhaar, full name, phone number, physical address, email, or bank account number may ever enter an analytical dataset or script.
2. **K-Anonymity & Minimum Group Thresholds:** Any demographic slice (e.g., city, income band, age) must include at least **100 distinct inquiries** before an aggregated statistic (average, median, percentage) is calculated or published.
3. **No Fabricated Proxies:** If an inquiry count or regional sample is insufficient, the report must explicitly state: *"Data for this segment is currently statistically non-significant and has been excluded from the analysis."*
4. **Reproducible Formulas:** All calculations (median, CAGR, basis-point spreads, EMI burdens) must be documented in executable Python or JavaScript scripts stored in `tools/research-engine/`.
