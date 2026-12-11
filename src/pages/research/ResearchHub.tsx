import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { 
  FileText, 
  TrendingUp, 
  BarChart3, 
  ShieldCheck, 
  ArrowUpRight, 
  Copy, 
  Check, 
  Download, 
  Share2, 
  BookOpen, 
  Calendar, 
  Layers, 
  ExternalLink,
  Code2,
  Sparkles,
  Building2,
  PieChart
} from 'lucide-react';

export const ResearchHub: React.FC = () => {
  const [copiedCitation, setCopiedCitation] = useState(false);
  const [selectedLoanAmount, setSelectedLoanAmount] = useState<number>(5000000); // 50 Lakhs default

  const citationHtml = `<a href="https://www.bankscart.com/research" target="_blank" rel="noopener">BanksCart Financial Research Division (2026)</a>`;

  const copyCitation = () => {
    navigator.clipboard.writeText(citationHtml);
    setCopiedCitation(true);
    setTimeout(() => setCopiedCitation(false), 2500);
  };

  // Mathematical Amortization for ₹P / 20 Years
  const calculateEMI = (P: number, annualRatePct: number, years: number = 20) => {
    const r = (annualRatePct / 100) / 12;
    const n = years * 12;
    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = emi * n;
    return {
      emi: Math.round(emi),
      totalInterest: Math.round(totalPayment - P),
      totalPayment: Math.round(totalPayment)
    };
  };

  const modelLow = calculateEMI(selectedLoanAmount, 8.35); // 8.35% lowest bank EBLR
  const modelHigh = calculateEMI(selectedLoanAmount, 9.45); // 9.45% high-spread / NBFC
  const monthlySavings = modelHigh.emi - modelLow.emi;
  const totalTenureSavings = modelHigh.totalInterest - modelLow.totalInterest;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://www.bankscart.com/research#webpage",
        "url": "https://www.bankscart.com/research",
        "name": "BanksCart Financial Research & Market Intelligence Hub",
        "description": "Original, empirically verified financial research on Indian retail lending, monetary transmission, credit card economics, and consumer borrowing trends.",
        "publisher": {
          "@type": "Organization",
          "name": "BanksCart",
          "url": "https://www.bankscart.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.bankscart.com/logos/bankscartlogof.jpg"
          }
        }
      },
      {
        "@type": "ResearchOrganization",
        "name": "BanksCart Research & Analytics Division",
        "url": "https://www.bankscart.com/research",
        "areaServed": "IN",
        "knowsAbout": [
          "RBI Monetary Policy",
          "Home Loan Amortization Spreads",
          "Retail Credit Market Trends",
          "Credit Card Reward Economics"
        ]
      }
    ]
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-24 pb-20 font-ibm">
      <Helmet>
        <title>Financial Research & Market Intelligence Hub | BanksCart</title>
        <meta
          name="description"
          content="Original, verifiable research on Indian retail banking, RBI monetary policy transmission, home loan spreads, and retail credit sentiment. Free press citation kit."
        />
        <link rel="canonical" href="https://www.bankscart.com/research" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* 1. HERO BANNER */}
      <section className="bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-slate-900 text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-blue-900 relative overflow-hidden">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold uppercase tracking-wider mb-5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Independent Indian Financial Intelligence
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-5 max-w-4xl">
            BanksCart Financial Research & Market Intelligence
          </h1>

          <p className="text-base sm:text-xl text-blue-100 max-w-3xl leading-relaxed mb-8">
            Empirically verified, data-backed investigations into Indian retail lending, RBI monetary transmission, mortgage spreads, and credit market behaviors. Designed for borrowers, journalists, and financial analysts.
          </p>

          <div className="flex flex-wrap items-center gap-6 text-xs text-blue-200/90 pt-6 border-t border-blue-800/80">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>RBI DBIE & Regulatory Anchors</span>
            </div>
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-amber-400" />
              <span>DPDP Act 2023 Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-300" />
              <span>Creative Commons Attribution 4.0 (CC BY)</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN HUB CONTENT CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">

        {/* STATS OVERVIEW CARDS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200 text-center">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#1E3A8A] font-mono">+215 bps</div>
            <div className="text-xs text-slate-600 font-medium mt-1">Fresh Housing WALR Shift</div>
          </div>
          <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200 text-center">
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-700 font-mono">110 bps</div>
            <div className="text-xs text-slate-600 font-medium mt-1">Inter-Bank EBLR Spread Gap</div>
          </div>
          <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200 text-center">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 font-mono">₹8.46 L</div>
            <div className="text-xs text-slate-600 font-medium mt-1">Avg. 20-Yr Refinance Savings (₹50L)</div>
          </div>
          <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200 text-center">
            <div className="text-2xl sm:text-3xl font-extrabold text-purple-700 font-mono">54.2%</div>
            <div className="text-xs text-slate-600 font-medium mt-1">Tier-2/3 Inquiries (By Volume)</div>
          </div>
        </div>

        {/* 3. FEATURED RESEARCH REPORTS GRID */}
        <div className="mb-14">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Published Research Studies</h2>
              <p className="text-sm text-slate-500 mt-1">Peer-reviewed quantitative reports with public reproducible data</p>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Updated Q1 2026
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* REPORT CARD 1: ASYMMETRIC TRANSMISSION (FLAGSHIP) */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group">
              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                  <span className="font-semibold text-[#1E3A8A] bg-blue-50 px-2.5 py-1 rounded-lg">Macro Lending Policy</span>
                  <span>Feb 2026</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#1E3A8A] transition-colors leading-snug mb-3">
                  Asymmetric Monetary Transmission: Indian Floating Home Loan Spreads vs. Term Deposits (2022–2026)
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  Investigating statutory EBLR resets (+250 bps), fresh housing loan WALR shifts (+215 bps), and inter-lender rate dispersion across public banks vs. NBFCs.
                </p>
                <div className="space-y-1.5 text-xs text-slate-500 border-t border-slate-100 pt-3">
                  <div className="flex justify-between">
                    <span>Benchmark:</span>
                    <strong className="text-slate-700">RBI Repo (6.50%)</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Spread Variance:</span>
                    <strong className="text-slate-700">1.85% to 2.95%</strong>
                  </div>
                </div>
              </div>
              <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <a
                  href="#transmission-model"
                  className="text-xs font-bold text-[#1E3A8A] hover:underline flex items-center gap-1"
                >
                  View Amortization Model <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <span className="text-[11px] text-slate-400 font-mono">11-Sec Reading</span>
              </div>
            </div>

            {/* REPORT CARD 2: BORROWING SENTIMENT 2026 */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group">
              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                  <span className="font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg">Consumer Credit Index</span>
                  <span>Jan 2026</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#1E3A8A] transition-colors leading-snug mb-3">
                  BanksCart Indian Consumer Borrowing & Interest Rate Sentiment Report Q1 2026
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  Multi-city retail borrowing appetite analysis examining Tier 2/3 credit expansion, prime borrower balance transfers, and secured FD-backed credit card adoption.
                </p>
                <div className="space-y-1.5 text-xs text-slate-500 border-t border-slate-100 pt-3">
                  <div className="flex justify-between">
                    <span>Geographic Reach:</span>
                    <strong className="text-slate-700">45 Urban & Emerging Hubs</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Data Governance:</span>
                    <strong className="text-slate-700">DPDP Act 2023</strong>
                  </div>
                </div>
              </div>
              <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <Link
                  to="/research/borrowing-sentiment-report-q1-2026"
                  className="text-xs font-bold text-[#1E3A8A] hover:underline flex items-center gap-1"
                >
                  Read Full Report <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-[11px] text-slate-400 font-mono">8 Min Read</span>
              </div>
            </div>

            {/* REPORT CARD 3: CREDIT CARD REWARD ROI INDEX */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group">
              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                  <span className="font-semibold text-purple-800 bg-purple-50 px-2.5 py-1 rounded-lg">Cards & Loyalty</span>
                  <span>Q2 2026 Preview</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#1E3A8A] transition-colors leading-snug mb-3">
                  Credit Card Annual Fee vs. Real Reward ROI Index (2025–2026)
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  Evaluating the net financial yield of premium Indian credit cards following widespread lounge access caps and reward point redemption devaluations.
                </p>
                <div className="space-y-1.5 text-xs text-slate-500 border-t border-slate-100 pt-3">
                  <div className="flex justify-between">
                    <span>Issuers Audited:</span>
                    <strong className="text-slate-700">Top 5 Indian Issuers</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Threshold Spend:</span>
                    <strong className="text-slate-700">₹6 Lakhs / Annum</strong>
                  </div>
                </div>
              </div>
              <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md">
                  Under Peer Review
                </span>
                <span className="text-[11px] text-slate-400 font-mono">Coming Soon</span>
              </div>
            </div>

          </div>
        </div>

        {/* 4. INTERACTIVE AMORTIZATION SPREAD CALCULATOR */}
        <section id="transmission-model" className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 sm:p-10 mb-14">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold text-[#1E3A8A] uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
              Empirical Financial Model
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-3 mb-2">
              The Real Cost of Inter-Bank EBLR Spreads (20-Year Horizon)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Select a loan principal amount to model the exact interest difference between the lowest scheduled commercial bank EBLR (8.35%) and a typical high-spread lender (9.45%).
            </p>
          </div>

          {/* Amount Selector Pills */}
          <div className="flex flex-wrap gap-2.5 mb-8">
            {[3000000, 5000000, 7500000, 10000000].map((amt) => (
              <button
                key={amt}
                onClick={() => setSelectedLoanAmount(amt)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedLoanAmount === amt
                    ? 'bg-[#1E3A8A] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                ₹{(amt / 100000).toFixed(0)} Lakhs
              </button>
            ))}
          </div>

          {/* Results Comparison Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-slate-50 rounded-2xl border border-slate-200/80 mb-6">
            <div className="text-center sm:text-left">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Lowest Bank EBLR (8.35%)</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#1E3A8A] font-mono mt-1">₹{modelLow.emi.toLocaleString('en-IN')}<span className="text-xs text-slate-500 font-sans font-normal">/mo</span></div>
              <div className="text-xs text-slate-500 mt-1">Total Interest: <strong className="text-slate-700 font-mono">₹{modelLow.totalInterest.toLocaleString('en-IN')}</strong></div>
            </div>

            <div className="text-center sm:text-left">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">High Spread Lender (9.45%)</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-800 font-mono mt-1">₹{modelHigh.emi.toLocaleString('en-IN')}<span className="text-xs text-slate-500 font-sans font-normal">/mo</span></div>
              <div className="text-xs text-slate-500 mt-1">Total Interest: <strong className="text-slate-700 font-mono">₹{modelHigh.totalInterest.toLocaleString('en-IN')}</strong></div>
            </div>

            <div className="bg-emerald-50/80 p-4 rounded-xl border border-emerald-200 text-center sm:text-left">
              <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Potential Refinance Savings</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 font-mono mt-1">₹{totalTenureSavings.toLocaleString('en-IN')}</div>
              <div className="text-xs text-emerald-800 font-semibold mt-1">Saves ₹{monthlySavings.toLocaleString('en-IN')} every single month</div>
            </div>
          </div>

          {/* Embeddable Widget Callout */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl border border-blue-100 bg-blue-50/50 text-xs text-slate-700">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-[#1E3A8A] shrink-0" />
              <span>Are you a financial journalist or blogger? Embed our interactive EMI calculator on your website with free attribution.</span>
            </div>
            <Link
              to="/embed/personal-loan-emi-calculator"
              target="_blank"
              className="text-xs font-bold text-[#1E3A8A] hover:underline whitespace-nowrap flex items-center gap-1 shrink-0"
            >
              Get Embed Code <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* 5. METHODOLOGY & DATA GOVERNANCE CHARTER */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 sm:p-10 mb-14">
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck className="w-6 h-6 text-emerald-600" />
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              BanksCart Research Governance & Ethics Charter
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm text-slate-600 leading-relaxed mt-6">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <h4 className="font-bold text-slate-900 mb-2">1. Zero Fabrication Guarantee</h4>
              <p>We never manufacture sample sizes, invent financial metrics, or misrepresent banking rates. Every claim is verified against official RBI circulars or published bank schedules.</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <h4 className="font-bold text-slate-900 mb-2">2. DPDP Act 2023 Privacy</h4>
              <p>No customer PII (PAN, Aadhaar, phone, bank statements) is ever utilized in research. All figures represent aggregated anonymous statistics or public interest rate benchmarks.</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <h4 className="font-bold text-slate-900 mb-2">3. Free Creative Commons License</h4>
              <p>All research reports, analytical exhibits, and data tables are free to cite under Creative Commons Attribution 4.0 International (CC BY 4.0) with attribution to BanksCart.</p>
            </div>
          </div>
        </div>

        {/* 6. PRESS & CITATION KIT */}
        <div className="bg-gradient-to-br from-slate-900 to-[#1E3A8A] text-white rounded-3xl p-6 sm:p-10 shadow-lg">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
              Press & Media Citation Center
            </h2>
            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed mb-6">
              Journalists and newsrooms (*The Economic Times, Mint, Financial Express, Moneycontrol, Business Standard, Inc42*) are welcome to cite our findings, reprint charts, or request custom data cuts.
            </p>

            {/* HTML Citation Box */}
            <div className="bg-slate-950/60 p-4 rounded-xl border border-blue-500/30 mb-6">
              <div className="text-[11px] uppercase tracking-wider text-blue-300 font-semibold mb-2">
                Suggested HTML Citation Format:
              </div>
              <div className="flex items-center justify-between gap-3 bg-black/40 p-2.5 rounded-lg border border-slate-800 font-mono text-xs text-blue-200 overflow-x-auto">
                <code>{citationHtml}</code>
                <button
                  onClick={copyCitation}
                  className="flex items-center gap-1.5 bg-[#1E3A8A] hover:bg-blue-800 text-white px-3 py-1.5 rounded-md text-xs font-semibold shrink-0 transition-colors cursor-pointer"
                >
                  {copiedCitation ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCitation ? 'Copied' : 'Copy HTML'}</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-blue-200 pt-2 border-t border-blue-800/60">
              <span>Media Enquiries & Analyst Interviews: <strong className="text-white">press@bankscart.com</strong></span>
              <a
                href="mailto:press@bankscart.com?subject=Press Inquiry: BanksCart Financial Research"
                className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-bold"
              >
                Contact Media Desk <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ResearchHub;
