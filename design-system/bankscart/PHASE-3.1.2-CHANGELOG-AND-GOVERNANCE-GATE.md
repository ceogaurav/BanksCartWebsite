# BanksCart — Phase 3.1.2 Changelog & Governance Gate

**Document Reference:** `design-system/bankscart/PHASE-3.1.2-CHANGELOG-AND-GOVERNANCE-GATE.md`  
**Phase:** Phase 3.1.2 (Final Numerical, RBI Evidence & Legal Wording Reconciliation)  
**Date of Audit:** November 9, 2026  
**Audited Repository:** `/Users/apple/Downloads/BANKSCART WEBSITE`  
**Reviewing Desks:** Central Banking Data Desk, Financial Engineering Desk & Compliance Gate  
**Overall Project Gate Status:** **NOT READY FOR PUBLICATION OR DISTRIBUTION**

---

## 1. Executive Summary & Controlled Scope Boundary

Phase 3.1.2 was executed as a controlled forensic remediation task. It addressed and resolved the remaining mathematical, legal wording, source evidence, and test matrix defects identified during the review of Phase 3.1.1.

### Governance Boundary Compliance:
- **No Publication or Deployment:** The research monograph remains un-published in local workspace.
- **No Journalist Outreach:** Zero media pitches or communications were dispatched.
- **No Phase 4 Initiation:** Phase 4 remains strictly blocked.
- **No Authentication Changes:** Zero alterations were made to client or backend authentication flows; Mobile OTP remains classified as a demonstration prototype for local preview.
- **Zero Fabrication:** Unverified claims (14,280 portal inquiries, external legal opinions, unextracted DBIE cells) remain explicitly flagged as provisional or unverified.
- **Historical Evidence Preserved:** Historical draft rows and inspection records were not deleted or retroactively modified.

---

## 2. Inventory of Specific Phase 3.1.2 Corrections

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                       PHASE 3.1.2 FORENSIC CORRECTIONS REGISTER                                        │
├────┬─────────────────────────────┬──────────────────────────┬──────────────────────────┬───────────────────────────────┤
│ No │ Category                    │ Prior State (Phase 3.1.1)│ Corrected State (Ph 3.1.2│ Deliverable Reference         │
├────┼─────────────────────────────┼──────────────────────────┼──────────────────────────┼───────────────────────────────┤
│ 1  │ Outstanding WALR Baseline   │ Conflicted: 8.57% (+128) │ Reconciled to 8.74%      │ PHASE-3.1.2-RBI-BASELINE-     │
│    │                             │ vs. 8.74% (+111 bps)     │ (+111 bps); 8.57% rejected│ EVIDENCE-AUDIT.md             │
├────┼─────────────────────────────┼──────────────────────────┼──────────────────────────┼───────────────────────────────┤
│ 2  │ Transmission Efficiency     │ Labeled as "efficiency"  │ Relabeled as "Change     │ PHASE-3.1.2-RBI-BASELINE-     │
│    │ Causal Overstatement        │ claiming >100% trans.    │ rel. to Repo (+250 bps)" │ EVIDENCE-AUDIT.md             │
├────┼─────────────────────────────┼──────────────────────────┼──────────────────────────┼───────────────────────────────┤
│ 3  │ Scenario B Baseline Int.    │ ₹53,00,236.00 (Formula)  │ ₹53,00,234.84 (Schedule  │ PHASE-3.1.2-SCENARIO-B-       │
│    │                             │                          │ with final partial pmt)  │ NUMERICAL-RECONCILIATION.md   │
├────┼─────────────────────────────┼──────────────────────────┼──────────────────────────┼───────────────────────────────┤
│ 4  │ Scenario B Additional Int.  │ ₹33,47,397.67 (mixed)    │ ₹33,47,398.83 (pure      │ PHASE-3.1.2-SCENARIO-B-       │
│    │                             │                          │ schedule subtraction)    │ NUMERICAL-RECONCILIATION.md   │
├────┼─────────────────────────────┼──────────────────────────┼──────────────────────────┼───────────────────────────────┤
│ 5  │ Prepayment Legal Wording    │ "Board-approved policy"  │ "approved policy of RE"; │ PHASE-3.1.2-PREPAYMENT-LEGAL- │
│    │ (Directions, 2025)          │ CC/OD fee cap mistaken   │ CC/OD calculation base   │ WORDING-CORRECTION.md         │
├────┼─────────────────────────────┼──────────────────────────┼──────────────────────────┼───────────────────────────────┤
│ 6  │ Checkpoint ID Collisions    │ CP-4C & CP-4D reused in  │ Disambiguated to unique: │ PHASE-3.1.2-TEST-ASSERTION-   │
│    │                             │ Suite 2 and Suite 4      │ EMI, TEN, INT, REF, PRE  │ TRACEABILITY.md               │
├────┼─────────────────────────────┼──────────────────────────┼──────────────────────────┼───────────────────────────────┤
│ 7  │ Historical Table Arithmetic │ Origin claimed as paste; │ Origin undetermined;     │ PHASE-3.1.2-HISTORICAL-       │
│    │                             │ row math un-inspected    │ M239 (-₹181) & M316 (+₹91│ SCHEDULE-ARITHMETIC-AUDIT.md  │
│    │                             │                          │ internal errors proven   │                               │
├────┼─────────────────────────────┼──────────────────────────┼──────────────────────────┼───────────────────────────────┤
│ 8  │ Test Assertion Traceability │ Disconnected counts      │ 33 AST assert statements │ PHASE-3.1.2-TEST-ASSERTION-   │
│    │                             │ (15 checks vs 18 rows)   │ / 1,310 runtime evals    │ TRACEABILITY.md               │
└────┴─────────────────────────────┴──────────────────────────┴──────────────────────────┴───────────────────────────────┘
```

---

## 3. Evidence Status of RBI Baseline & Terminal Values

```
┌──────────────────────────────────────┬──────────┬──────────┬───────────┬───────────────────────────────────────────────┐
│ Metric Series                        │ Baseline │ Terminal │ Net Delta │ Evidence & Verification Status                │
├──────────────────────────────────────┼──────────┼──────────┼───────────┼───────────────────────────────────────────────┤
│ Policy Repo Rate                     │ 4.00%    │ 6.50%    │ +250 bps  │ VERIFIED (MPC Statements)                     │
│ Fresh Rupee Loan WALR                │ 7.51%    │ 9.37%    │ +186 bps  │ VERIFIED (PR 2022-23/288 & PR 2024-25/222)    │
│ Outstanding Rupee Loan WALR          │ 8.74%    │ 9.85%    │ +111 bps  │ VERIFIED (RBI Annual Report & PR 2024-25/222) │
│   [Draft Value 8.57%]                │ [8.57%]  │ [9.85%]  │ [+128 bps]│ REJECTED / UNVERIFIED                         │
│ Fresh Term Deposit WADTDR            │ 4.04%    │ 6.62%    │ +258 bps  │ PROVISIONAL / REQUIRES PRIMARY DBIE EXTRACT   │
│ Outstanding Term Deposit WADTDR      │ 5.03%    │ 6.88%    │ +185 bps  │ PROVISIONAL / REQUIRES PRIMARY DBIE EXTRACT   │
│ 1-Year Median MCLR                   │ 7.25%    │ 8.85%    │ +160 bps  │ VERIFIED (May 2022 PR & PR 2024-25/222)       │
└──────────────────────────────────────┴──────────┴──────────┴───────────┴───────────────────────────────────────────────┘
```

---

## 4. Summary of Legal Wording Corrections (Circular RBI/2025-26/64)

1. **Paragraph 6 Policy Term:** Reconciled from *"Board-approved policy of the RE"* to the exact statutory term: **`"approved policy of the RE"`**.
2. **Paragraph 6 CC/OD Calculation Base:** Corrected from the erroneous claim that the pre-payment fee itself cannot exceed the limit to the true statutory rule: charges on pre-mature closure **shall be levied on an amount not exceeding the sanctioned limit** (calculation base rule).
3. **Paragraph 9 Disclosures:** Corrected to reflect that the **applicability or otherwise of pre-payment charges** must be clearly disclosed in the sanction letter, loan agreement, and KFS. Clarified that disclosure alone does not make a charge lawful if it violates negative statutory prohibitions or lacks approved policy authorization under Paragraph 6.
4. **Paragraph 5(iii) Source of Funds:** Corrected to state the statutory scope: immunity applies **irrespective of the source of funds and without a minimum lock-in period**. Withdrew unsupported assertions that this paragraph independently bars all operational refusal forms.
5. **Paragraph 8 Lender-Initiated Prepayment:** Quoted exact rule (*"An RE shall not levy any charges where pre-payment is effected at the instance of the RE"*). Illustrative commentary regarding acceleration and restructurings explicitly marked as non-statutory illustrations requiring legal counsel review.
6. **Local Area Banks & NBFC-Base Layer:** Preserved strict three-tier classification:
   - Expressly listed in Paragraph 5(ii)(a) (Zero charges for any amount);
   - Expressly listed in Paragraph 5(ii)(b) (Zero charges up to ₹50 Lakh);
   - Not listed in either (LABs, NBFC-Base Layer, Tier 1/2 UCBs) $\to$ interpreted as falling under Paragraph 6 by exclusion; marked as requiring formal external legal counsel review.

---

## 5. Summary of Numerical Changes & Why They Changed

1. **Outstanding WALR Baseline:**
   - *Previous:* 8.57% (Delta: +128 bps)
   - *Corrected:* **8.74% (Delta: +111 bps)**
   - *Reason:* 8.57% lacked primary table backing in the published SCB series. The RBI Annual Report Structure of Interest Rates tables report 8.74% for end-March/April 2022.
2. **Scenario B Baseline Total Interest:**
   - *Previous:* ₹53,00,236.00
   - *Corrected:* **₹53,00,234.84**
   - *Reason:* ₹53,00,236.00 was computed using $42,917.65 \times 240 - 5,000,000$, which assumed 240 full payments. A discrete monthly reducing-balance schedule with a final partial payment clears the loan at Month 240 with a payment of ₹42,916.49 (₹1.16 less), yielding exact schedule interest of ₹53,00,234.84.
3. **Scenario B Additional Cumulative Interest:**
   - *Previous:* ₹33,47,397.67
   - *Corrected:* **₹33,47,398.83**
   - *Reason:* Computed consistently as revised schedule interest (₹86,47,633.67) minus baseline schedule interest (₹53,00,234.84).
4. **Historical Schedule Row Errors Documented:**
   - *Month 239:* Historical closing balance of ₹25,17,128.91 violated its stated opening balance and principal by **-₹181.87**.
   - *Month 316:* Historical closing balance of ₹84,658.28 violated its stated opening balance and principal by **+₹91.08**.
   - *Status:* Both internal row violations documented; historical table preserved as corrupted evidence; origin declared undetermined.

---

## 6. Actual Test Execution Output

### Python Recurrence Engine Test Suite (`amortization_engine.py`):
```bash
$ python3 tools/research-engine/amortization_engine.py --export
ALL AMORTIZATION VERIFICATION TESTS PASSED (100% ACCURACY)!
Audited datasets written to tools/research-engine/datasets/amortization_tables_audit.json
Exit Code: 0
```

### Dynamic Trace Execution (`sys.settrace`):
- **Static AST Assert Statements:** **33**
- **Runtime Assertion Evaluations:** **1,310** (all passed)

### Full Unit Test Suite (`npm test`):
```bash
$ npm test
Test Files  2 passed (2)
     Tests  12 passed (12)
  Duration  381ms
Exit Code: 0
```

### TypeScript Compilation Check (`npx tsc --noEmit`):
```bash
$ npx tsc --noEmit
Exit Code: 0
```

---

## 7. Files Changed and Files Not Changed

### Files Created in Phase 3.1.2:
1. `design-system/bankscart/PHASE-3.1.2-RBI-BASELINE-EVIDENCE-AUDIT.md`
2. `design-system/bankscart/PHASE-3.1.2-PREPAYMENT-LEGAL-WORDING-CORRECTION.md`
3. `design-system/bankscart/PHASE-3.1.2-SCENARIO-B-NUMERICAL-RECONCILIATION.md`
4. `design-system/bankscart/PHASE-3.1.2-HISTORICAL-SCHEDULE-ARITHMETIC-AUDIT.md`
5. `design-system/bankscart/PHASE-3.1.2-TEST-ASSERTION-TRACEABILITY.md`
6. `design-system/bankscart/PHASE-3.1.2-CROSS-DOCUMENT-AUDIT.md`
7. `design-system/bankscart/PHASE-3.1.2-CHANGELOG-AND-GOVERNANCE-GATE.md`

### Files Modified in Phase 3.1.2:
1. `tools/research-engine/amortization_engine.py` (updated unique checkpoint IDs, added Scenario B baseline tests and metadata export).
2. `tools/research-engine/datasets/amortization_tables_audit.json` (regenerated with Scenario B baseline & elevated full schedules).
3. `design-system/bankscart/PHASE-3-FINAL-MONOGRAPH.md` (Table 1 updated to 8.74% baseline, +111 bps delta, relabeled descriptive column).
4. `design-system/bankscart/PHASE-3.1.1-AMORTIZATION-ROOT-CAUSE-RECONCILIATION.md` (updated Scenario B baseline and additional interest).

### Files Intentionally NOT Changed (Preserved Boundaries):
- All authentication source code (`src/components/auth/LoginModal.tsx`, etc.).
- Historical evidence files (`PHASE-3-FINAL-EVIDENCE-INSPECTION.md`).
- All production React pages, routes, calculators, and blogs.
- No media pitches sent, no public deployments triggered.

---

## 8. Remaining Unresolved Risks

1. **14,280 Portal Inquiries:** Remains **PROVISIONAL / UNVERIFIED**. No raw parquet or SQL dump with provenance exists on disk.
2. **Local Area Bank Statutory Interpretation:** Formal guidance from RBI Department of Regulation or external legal counsel is required to confirm whether LABs are subject to Paragraph 6.
3. **Statutory DPDP Compliance:** Remains **UNCERTIFIED** until legal notice audits and CERT-In empanelled review are performed.
4. **Independent Legal Opinion:** Written opinion by licensed advocate certifying the Pre-payment Charges Matrix remains pending.

---

## 9. Final Governance Gate Determination

```
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   PHASE 3.1.2 GATE DETERMINATION                                 │
├───────────────────────────────┬──────────────────────────────────────────────────────────────────┤
│ Current Project Gate Status   │ NOT READY                                                        │
│ Phase 4 Outreach & Pitches    │ STRICTLY BLOCKED                                                 │
│ Public Website Deployment     │ STRICTLY BLOCKED                                                 │
│ External Press Distribution   │ STRICTLY BLOCKED                                                 │
│ Production Authentication Mod │ STRICTLY BLOCKED                                                 │
│ Next Action                   │ Await Human Review & External Legal Opinion                      │
└───────────────────────────────┴──────────────────────────────────────────────────────────────────┘
```
