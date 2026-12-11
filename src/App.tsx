import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useParams, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
const Profile = lazy(() => import('./pages/Profile'));
import LoginModal from './components/auth/LoginModal';
import OnboardingModal from './components/auth/OnboardingModal';

// Layout Imports
import MainLayout from './layouts/MainLayout';
const AdminLayout = lazy(() => import('./layouts/AdminLayout'));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));
const AdminApplicationsPage = lazy(() => import('./pages/admin/AdminApplicationsPage'));
const AdminUsersPage = lazy(() => import('./pages/admin/AdminUsersPage')); // Import AdminUsersPage
const AdminGuard = lazy(() => import('./components/auth/AdminGuard'));

// Import your pages and components
import Home from './pages/Home';
const BorrowingSentimentReport2026 = lazy(() => import('./pages/research/BorrowingSentimentReport2026'));
const ResearchHub = lazy(() => import('./pages/research/ResearchHub'));
const SSYCalculatorEmbed = lazy(() => import('./pages/embed/SSYCalculatorEmbed'));
const HomeLoanEMIEmbed = lazy(() => import('./pages/embed/HomeLoanEMIEmbed'));
const PersonalLoanEMIEmbed = lazy(() => import('./pages/embed/PersonalLoanEMIEmbed'));
const PersonalLoanPage = lazy(() => import('./pages/PersonalLoanPage'));
const CreditRectificationPage = lazy(() => import('./pages/CreditRectificationPage'));
const HomeLoanPage = lazy(() => import('./pages/HomeLoanPage'));
const CreditCardsPage = lazy(() => import('./pages/CreditCardsPage'));
const FixedDepositPage = lazy(() => import('./pages/FixedDepositPage'));
const MutualFundsPage = lazy(() => import('./pages/MutualFundsPage'));
const Calculators = lazy(() => import('./pages/Calculators'));
const IFSCFinder = lazy(() => import('./pages/IFSCFinder'));
const IncomeTaxPage = lazy(() => import('./pages/IncomeTaxPage'));
const PPFPage = lazy(() => import('./pages/PPFPage'));
const Eligibility = lazy(() => import('./pages/Eligibility'));
const GoldLoansPage = lazy(() => import('./pages/GoldLoansPage'));
const DebitCardsPage = lazy(() => import('./pages/DebitCardsPage'));
const LoanRates = lazy(() => import('./pages/LoanRates'));
const Status = lazy(() => import('./pages/Status'));
const PanCard = lazy(() => import('./pages/PanCard'));
const PersonalLoanEMI = lazy(() => import('./pages/calculators/PersonalLoanEMI'));
const GoldLoanEMICalculator = lazy(() => import('./pages/calculators/GoldLoanEMICalculator'));
const HomeLoanEMI = lazy(() => import('./pages/calculators/HomeLoanEMI'));
const CarLoanEMI = lazy(() => import('./pages/calculators/CarLoanEMI'));
const IncomeTaxCalculator = lazy(() => import('./pages/calculators/IncomeTaxCalculator'));
const AadharCard = lazy(() => import('./pages/AadharCard'));
const BankDetails = lazy(() => import('./pages/BankDetails'));
const BankDirectoryPage = lazy(() => import('./pages/BankDirectoryPage'));
const BecomePartnerPage = lazy(() => import('./pages/BecomePartnerPage'));
const BusinessLoanPage = lazy(() => import('./pages/BusinessLoanPage'));
const CarInsurancePage = lazy(() => import('./pages/CarInsurancePage'));
const CarLoanPage = lazy(() => import('./pages/CarLoanPage'));
const EducationLoanPage = lazy(() => import("./pages/EducationLoanPage"));
const HealthInsurancePage = lazy(() => import('./pages/HealthInsurancePage'));
const HomeLoanCompare = lazy(() => import('./pages/HomeLoanCompare'));
const InvestmentPlansPage = lazy(() => import('./pages/InvestmentPlansPage'));
const LoansOverviewPage = lazy(() => import('./pages/LoansOverviewPage'));
const InsuranceOverviewPage = lazy(() => import('./pages/InsuranceOverviewPage'));
const CardsOverviewPage = lazy(() => import('./pages/CardsOverviewPage'));
const InvestmentsOverviewPage = lazy(() => import('./pages/InvestmentsOverviewPage'));
const MortgageCalculatorPage = lazy(() => import('./pages/MortgageCalculatorPage'));
const PincodesPage = lazy(() => import('./pages/PincodesPage'));
const PlotConstructionLoan = lazy(() => import('./pages/PlotConstructionLoan'));
const TermInsurancePage = lazy(() => import('./pages/TermInsurancePage'));
const TwoWheelerLoanPage = lazy(() => import('./pages/TwoWheelerLoanPage'));
const UsedCarLoanPage = lazy(() => import('./pages/UsedCarLoanPage'));
const CreditScore = lazy(() => import('./pages/CreditScore'));
const ExpertAdvicePage = lazy(() => import('./pages/ExpertAdvicePage'));
const BlogsOverviewPage = lazy(() => import('./pages/BlogsOverviewPage'));
const WhatIsCibilScore = lazy(() => import('./pages/blogs/WhatIsCibilScore'));
const BestCreditCards = lazy(() => import('./pages/blogs/BestCreditCards'));
const BusinessLoanGuide = lazy(() => import('./pages/blogs/BusinessLoanGuide'));
const FixedDepositGuide = lazy(() => import('./pages/blogs/FixedDepositGuide'));
const HomeLoanGuide = lazy(() => import('./pages/blogs/HomeLoanGuide'));
const InvestmentPlansGuide = lazy(() => import('./pages/blogs/InvestmentPlansGuide'));
const LoanEligibilityTricks = lazy(() => import('./pages/blogs/LoanEligibilityTricks'));
const SecuredUnsecuredGuide = lazy(() => import('./pages/blogs/SecuredUnsecuredGuide'));
const GoldVsPersonalLoan = lazy(() => import('./pages/blogs/GoldVsPersonalLoan'));
const HealthInsuranceBlog = lazy(() => import('./pages/blogs/HealthInsuranceBlog'));
const CarLoanInterestRates = lazy(() => import('./pages/blogs/CarLoanInterestRates'));
const CardShowdown = lazy(() => import('./pages/blogs/CardShowdown'));
const TaxSavingGuide = lazy(() => import('./pages/blogs/TaxSavingGuide'));
const EMIExplained = lazy(() => import('./pages/blogs/EMIExplained'));
const LoanMistakesToAvoid = lazy(() => import('./pages/blogs/LoanMistakesToAvoid'));
const RisingInterestRates = lazy(() => import('./pages/blogs/RisingInterestRates'));
const DigitalBanks = lazy(() => import('./pages/blogs/DigitalBanks'));
const WealthBuildingStrategies = lazy(() => import('./pages/blogs/WealthBuildingStrategies'));
const BestPersonalLoanApps = lazy(() => import('./pages/blogs/BestPersonalLoanApps'));
const LoanVsCardLoan = lazy(() => import('./pages/blogs/LoanVsCardLoan'));
const NoCIBILLoanTricks = lazy(() => import('./pages/blogs/NoCIBILLoanTricks'));
const PersonalLoanRates = lazy(() => import('./pages/blogs/PersonalLoanRates'));
const LoanEligibilityTrick = lazy(() => import('./pages/blogs/LoanEligibilityTrick'));
const PersonalLoanBalanceTransfer = lazy(() => import('./pages/blogs/PersonalLoanBalanceTransfer'));
const HomeLoanComparison = lazy(() => import('./pages/blogs/HomeLoanComparison'));
const LowSalaryHomeLoanGuide = lazy(() => import('./pages/blogs/LowSalaryHomeLoanGuide'));
const HomeLoanMistakes = lazy(() => import('./pages/blogs/HomeLoanMistakes'));
const PMAY = lazy(() => import('./pages/blogs/PMAY'));
const RentVsBuy2026 = lazy(() => import('./pages/blogs/RentVsBuy2026'));
const StartupLoanBlueprint = lazy(() => import('./pages/blogs/StartupLoanBlueprint'));
const MSMELoanWithoutCollateral = lazy(() => import('./pages/blogs/MSMELoanWithoutCollateral'));
const BusinessLoanEligibility = lazy(() => import('./pages/blogs/BusinessLoanEligibility'));
const VehicleFinancingGuide = lazy(() => import('./pages/blogs/VehicleFinancingGuide'));
const CarLoanRates2026 = lazy(() => import('./pages/blogs/CarLoanRates2026'));
const UsedCarLoanGuide = lazy(() => import('./pages/blogs/UsedCarLoanGuide'));
const BikeLoanEligibility = lazy(() => import('./pages/blogs/BikeLoanEligibility'));
const CarLoan100PercentFinance = lazy(() => import('./pages/blogs/CarLoan100PercentFinance'));

// Legal Pages imports
const BlogPost = lazy(() => import('./pages/blogs/BlogPost'));
const CreditReportTerms = lazy(() => import('./pages/legal/CreditReportTerms'));
const TermsOfUse = lazy(() => import('./pages/legal/TermsOfUse'));
const PrivacyPolicy = lazy(() => import('./pages/legal/PrivacyPolicy'));
const BlogList = lazy(() => import('./pages/BlogList'));

// CIBIL Landing Pages Imports
const CibilCreditReportPage = lazy(() => import('./pages/cibil/CibilCreditReportPage'));
const CheckCibilByPanPage = lazy(() => import('./pages/cibil/CheckCibilByPanPage'));
const SbiCibilScorePage = lazy(() => import('./pages/cibil/SbiCibilScorePage'));
const WaysToImproveCibilPage = lazy(() => import('./pages/cibil/WaysToImproveCibilPage'));
const CibilScoreForPersonalLoanPage = lazy(() => import('./pages/cibil/CibilScoreForPersonalLoanPage'));
const ResolveCibilDisputePage = lazy(() => import('./pages/cibil/ResolveCibilDisputePage'));
const DynamicPersonalLoanPage = lazy(() => import('./pages/cibil/DynamicPersonalLoanPage'));
const PersonalLoanOverviewPage = lazy(() => import('./pages/PersonalLoanOverviewPage'));
const AboutUs = lazy(() => import('./pages/AboutUs'));
const ContactUs = lazy(() => import('./pages/ContactUs'));
const AuthorBioPage = lazy(() => import('./pages/AuthorBioPage'));
const EditorialPolicy = lazy(() => import('./pages/legal/EditorialPolicy'));
const InvestorRelations = lazy(() => import('./pages/legal/InvestorRelations'));
const Disclaimer = lazy(() => import('./pages/legal/Disclaimer'));
const IntellectualPolicy = lazy(() => import('./pages/legal/IntellectualPolicy'));
const SitemapPage = lazy(() => import('./pages/SitemapPage'));
const CreditCards = lazy(() => import('./pages/CreditCards'));
const DynamicCreditCardPage = lazy(() => import('./pages/cards/DynamicCreditCardPage'));
const DynamicInvestmentPage = lazy(() => import('./pages/investment/DynamicInvestmentPage'));
const DynamicCalculatorPage = lazy(() => import('./pages/calculators/DynamicCalculatorPage'));
const DynamicRechargePage = lazy(() => import('./pages/recharge/DynamicRechargePage'));
const DynamicAadharCardPage = lazy(() => import('./pages/aadhar/DynamicAadharCardPage'));
const DynamicBusinessLoanPage = lazy(() => import('./pages/business/DynamicBusinessLoanPage'));
const DynamicTaxPage = lazy(() => import('./pages/tax/DynamicTaxPage'));
const DynamicDebitCardPage = lazy(() => import('./pages/cards/DynamicDebitCardPage'));
const DynamicSalaryPage = lazy(() => import('./pages/salary/DynamicSalaryPage'));
const DynamicAbhyudayaBankPage = lazy(() => import('./pages/banking/DynamicAbhyudayaBankPage'));
const DynamicAdityaBirlaPage = lazy(() => import('./pages/aditya-birla/DynamicAdityaBirlaPage'));
const DynamicGeneralBankingPage = lazy(() => import('./pages/banking/DynamicGeneralBankingPage'));
const FinancialDirectory = lazy(() => import('./pages/FinancialDirectory'));
const DynamicHealthInsurancePage = lazy(() => import('./pages/insurance/DynamicHealthInsurancePage'));
const DynamicAegonLifePage = lazy(() => import('./pages/insurance/DynamicAegonLifePage'));
const SbiVsHdfcPersonalLoan = lazy(() => import('./pages/blogs/SbiVsHdfcPersonalLoan'));
const BestLifetimeFreeCreditCards = lazy(() => import('./pages/blogs/BestLifetimeFreeCreditCards'));
const CompanyRegistrationHub = lazy(() => import('./pages/legal/CompanyRegistrationHub'));

// Import common components
const LoanApplyPage = lazy(() => import('./pages/LoanApply'));
import SEOManager from './components/common/SEOManager';

// Import the CalculatorPages
const CarLoanCalculatorPage = lazy(() => import('./pages/calculators/CarLoanCalculatorPage'));
const StudentLoanCalculatorPage = lazy(() => import('./pages/calculators/StudentLoanCalculatorPage'));
const PaydayLoanCalculatorPage = lazy(() => import('./pages/calculators/PaydayLoanCalculatorPage'));
const CompoundInterestCalculatorPage = lazy(() => import('./pages/calculators/CompoundInterestCalculatorPage'));
const InvestmentGrowthCalculatorPage = lazy(() => import('./pages/calculators/InvestmentGrowthCalculatorPage'));
const RetirementSavingsCalculatorPage = lazy(() => import('./pages/calculators/RetirementSavingsCalculatorPage'));
const RothVsTraditionalIRACalculatorPage = lazy(() => import('./pages/calculators/RothVsTraditionalIRACalculatorPage'));
const StockInvestmentCalculatorPage = lazy(() => import('./pages/calculators/StockInvestmentCalculatorPage'));
const CapitalGainsTaxCalculatorPage = lazy(() => import('./pages/calculators/CapitalGainsTaxCalculatorPage'));
const SalesTaxCalculatorPage = lazy(() => import('./pages/calculators/SalesTaxCalculatorPage'));
const PayrollTaxCalculatorPage = lazy(() => import('./pages/calculators/PayrollTaxCalculatorPage'));
const BreakEvenCalculatorPage = lazy(() => import('./pages/calculators/BreakEvenCalculatorPage'));
const NetPresentValueCalculatorPage = lazy(() => import('./pages/calculators/NetPresentValueCalculatorPage'));
const InternalRateOfReturnCalculatorPage = lazy(() => import('./pages/calculators/InternalRateOfReturnCalculatorPage'));
const CashFlowCalculatorPage = lazy(() => import('./pages/calculators/CashFlowCalculatorPage'));
const DepreciationCalculatorPage = lazy(() => import('./pages/calculators/DepreciationCalculatorPage'));
const BudgetCalculatorPage = lazy(() => import('./pages/calculators/BudgetCalculatorPage'));
const ExpenseCalculatorPage = lazy(() => import('./pages/calculators/ExpenseCalculatorPage'));
const DebtPayoffCalculatorPage = lazy(() => import('./pages/calculators/DebtPayoffCalculatorPage'));
const SavingsGoalCalculatorPage = lazy(() => import('./pages/calculators/SavingsGoalCalculatorPage'));
const EmergencyFundCalculatorPage = lazy(() => import('./pages/calculators/EmergencyFundCalculatorPage'));
const BalanceTransferCalculatorPage = lazy(() => import('./pages/calculators/BalanceTransferCalculatorPage'));
const CreditCardInterestCalculatorPage = lazy(() => import('./pages/calculators/CreditCardInterestCalculatorPage'));
const CreditCardPayoffCalculatorPage = lazy(() => import('./pages/calculators/CreditCardPayoffCalculatorPage'));
const ForeignExchangeRateCalculatorPage = lazy(() => import('./pages/calculators/ForeignExchangeRateCalculatorPage'));
const CurrencyConverterPage = lazy(() => import('./pages/calculators/CurrencyConverterPage'));
const CollegeSavingsCalculatorPage = lazy(() => import('./pages/calculators/CollegeSavingsCalculatorPage'));
const HomeAffordabilityCalculatorPage = lazy(() => import('./pages/calculators/HomeAffordabilityCalculatorPage'));
const RentVsBuyCalculatorPage = lazy(() => import('./pages/calculators/RentVsBuyCalculatorPage'));
const PropertyTaxCalculatorPage = lazy(() => import('./pages/calculators/PropertyTaxCalculatorPage'));
const CapitalizationRateCalculatorPage = lazy(() => import('./pages/calculators/CapitalizationRateCalculatorPage'));
const InflationCalculatorPage = lazy(() => import('./pages/calculators/InflationCalculatorPage'));
const LoanAmortizationCalculatorPage = lazy(() => import('./pages/calculators/LoanAmortizationCalculatorPage'));
const AnnuityCalculatorPage = lazy(() => import('./pages/calculators/AnnuityCalculatorPage'));
const PensionCalculatorPage = lazy(() => import('./pages/calculators/PensionCalculatorPage'));
const SocialSecurityCalculatorPage = lazy(() => import('./pages/calculators/SocialSecurityCalculatorPage'));
const SSYCalculatorPage = lazy(() => import('./pages/calculators/SSYCalculatorPage'));
const SukanyaSamriddhiYojanaGuide = lazy(() => import('./pages/blogs/SukanyaSamriddhiYojanaGuide'));
const CreditCardFinderPage = lazy(() => import('./pages/CreditCardFinderPage'));


// A robust 404 Not Found component with noindex meta tag to prevent Soft 404 indexing
const NotFound = () => (
  <div className="flex items-center justify-center min-h-[60vh] text-center px-4 py-16">
    <Helmet>
      <title>404 - Page Not Found | BanksCart</title>
      <meta name="robots" content="noindex, nofollow" />
      <meta name="description" content="The page you requested could not be found. Explore personal loans, home loans, credit cards, and financial tools on BanksCart." />
    </Helmet>
    <div className="max-w-md mx-auto">
      <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
        404
      </div>
      <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Page Not Found</h1>
      <p className="text-sm text-gray-600 mb-6 leading-relaxed">
        The page you are looking for may have been moved, renamed, or does not exist. Browse our most popular financial services below:
      </p>
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        <Link to="/" className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
          Return Home
        </Link>
        <Link to="/loans" className="inline-flex items-center px-4 py-2 bg-slate-100 text-slate-800 text-sm font-medium rounded-lg hover:bg-slate-200 transition-colors border border-slate-300">
          Compare Loans
        </Link>
        <Link to="/contact" className="inline-flex items-center px-4 py-2 bg-slate-100 text-slate-800 text-sm font-medium rounded-lg hover:bg-slate-200 transition-colors border border-slate-300">
          Contact Support
        </Link>
      </div>
      <p className="text-xs text-gray-400">Error Code: HTTP 404 Not Found</p>
    </div>
  </div>
);

// Legacy 301/SPA redirect handler for old /blogs/:slug URLs
const LegacyBlogRedirect = () => {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={slug ? `/blog/${slug}` : '/blog'} replace />;
};

const App: React.FC = () => {
  // State for Loan Application Modal
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [currentLoanType, setCurrentLoanType] = useState('');

  // State for Eligibility Check Modal
  const [isEligibilityModalOpen, setIsEligibilityModalOpen] = useState(false);
  const [currentEligibilityLoanType, setCurrentEligibilityLoanType] = useState('');

  // State for Partner Application Modal
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);

  // NEW: State for CIBIL Score Check Modal
  const [isCibilModalOpen, setIsCibilModalOpen] = useState(false);

  // Functions to control Loan Application Modal
  const openApplyModal = (loanType: string = '') => {
    setCurrentLoanType(loanType);
    setIsApplyModalOpen(true);
  };

  const closeApplyModal = () => {
    setIsApplyModalOpen(false);
    setCurrentLoanType('');
  };

  // Functions to control Eligibility Check Modal
  const openEligibilityModal = (loanType: string = '') => {
    setCurrentEligibilityLoanType(loanType);
    setIsEligibilityModalOpen(true);
  };

  const closeEligibilityModal = () => {
    setIsEligibilityModalOpen(false);
    setCurrentEligibilityLoanType('');
  };

  // Functions to control Partner Application Modal
  const openPartnerModal = () => {
    setIsPartnerModalOpen(true);
  };

  const closePartnerModal = () => {
    setIsPartnerModalOpen(false);
  };

  // NEW: Functions to control CIBIL Score Check Modal
  const openCibilModal = () => {
    setIsCibilModalOpen(true);
  };

  const closeCibilModal = () => {
    setIsCibilModalOpen(false);
  };

  // useEffect hook to load the Tawk.to chat widget script
  useEffect(() => {
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://embed.tawk.to/68688268fd0b7e1914ecc6e9/1ivc3qr19";
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");

    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <AuthProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <SEOManager />
        <LoginModal />
        <OnboardingModal />
        <MainLayout
          openApplyModal={openApplyModal}
          openEligibilityModal={openEligibilityModal}
          openPartnerModal={openPartnerModal}
          openCibilModal={openCibilModal}
          isApplyModalOpen={isApplyModalOpen}
          closeApplyModal={closeApplyModal}
          currentLoanType={currentLoanType}
          isEligibilityModalOpen={isEligibilityModalOpen}
          closeEligibilityModal={closeEligibilityModal}
          currentEligibilityLoanType={currentEligibilityLoanType}
          isPartnerModalOpen={isPartnerModalOpen}
          closePartnerModal={closePartnerModal}
          isCibilModalOpen={isCibilModalOpen}
          closeCibilModal={closeCibilModal}
        >
          <Suspense fallback={<div className="min-h-screen bg-slate-50" aria-busy="true" />}>
          <Routes>
            {/* Research & Digital PR */}
            <Route path="/research" element={<ResearchHub />} />
            <Route path="/research/borrowing-sentiment-report-q1-2026" element={<BorrowingSentimentReport2026 />} />

            {/* Embeddable Calculator Widgets */}
            <Route path="/embed/ssy-calculator" element={<SSYCalculatorEmbed />} />
            <Route path="/embed/home-loan-emi-calculator" element={<HomeLoanEMIEmbed />} />
            <Route path="/embed/personal-loan-emi-calculator" element={<PersonalLoanEMIEmbed />} />

                {/* Public Routes */}
                {/* <Route path="/login" element={<Login />} /> Login is now a modal */}

                {/* Profile Route - Secured internally with bank-grade KYC vault gatekeeper */}
                <Route path="/profile" element={<Profile />} />

                {/* Admin Routes */}
                <Route path="/admin" element={
                  <AdminGuard>
                    <AdminLayout />
                  </AdminGuard>
                }>
                  <Route index element={<AdminDashboardPage />} />
                  <Route path="applications" element={<AdminApplicationsPage />} />
                  <Route path="partners" element={<AdminApplicationsPage initialFilter="Partner" />} />
                  <Route path="users" element={<AdminUsersPage />} />
                </Route>

                <Route path="/" element={<Home openApplyModal={openApplyModal} openEligibilityModal={openEligibilityModal} openCibilModal={openCibilModal} />} />
                <Route path="/resources/loan-rates" element={<LoanRates />} />
                <Route path="/loan-rates" element={<LoanRates />} />
                <Route path="/eligibility" element={<Eligibility />} />
                <Route path="/resources/ifsc-finder" element={<IFSCFinder />} />
                <Route path="/resources/ifsc-finder/:ifscCode" element={<IFSCFinder />} />
                <Route path="/ifsc/:ifscCode" element={<IFSCFinder />} />
                <Route path="/calculators" element={<Calculators />} />
                <Route path="/status" element={<Status />} />
                <Route path="/track-application" element={<Status />} />
                <Route path="/pan-card" element={<PanCard />} />
                <Route path="/resources/pan-card" element={<PanCard />} />
                <Route path="/resources/PanCard" element={<PanCard />} />
                <Route path="/resources/aadhar-pan" element={<AadharCard />} />
                <Route path="/resources/aadhaar-pan" element={<AadharCard />} />
                <Route path="/aadhar-pan" element={<AadharCard />} />
                <Route path="/MortgageCalculatorPage" element={<MortgageCalculatorPage />} />

                {/* Calculator specific routes */}
                <Route path="/personal-loan-emi-calculator" element={<PersonalLoanEMI />} />
                <Route path="/gold-loan-emi-calculator" element={<GoldLoanEMICalculator />} />
                <Route path="/home-loan-emi-calculator" element={<HomeLoanEMI openApplyModal={openApplyModal} openEligibilityModal={openEligibilityModal} openCibilModal={openCibilModal} />} />
                <Route path="/car-loan-emi-calculator" element={<CarLoanEMI />} />
                <Route path="/income-tax-calculator" element={<IncomeTaxCalculator />} />

                {/* Loan product specific routes */}
                <Route path="/plot-construction-loan" element={<PlotConstructionLoan openApplyModal={openApplyModal} openEligibilityModal={openEligibilityModal} openCibilModal={openCibilModal} />} />
                <Route path="/home-loan-compare" element={<HomeLoanCompare openApplyModal={openApplyModal} openEligibilityModal={openEligibilityModal} openCibilModal={openCibilModal} />} />
                <Route path="/loans" element={<LoansOverviewPage />} />              <Route path="/insurance" element={<InsuranceOverviewPage />} /> {/* NEW: Route for the Insurance e */}
                <Route path="/investment" element={<InvestmentsOverviewPage />} /> {/* NEW: Route for the Investments e */}
                <Route path="/cards" element={<CardsOverviewPage />} /> {/* NEW: Route for the Cards e */}
                <Route path="/loans/home" element={<Navigate to="/loans/home-loan" replace />} />
                <Route path="/loans/home-loan" element={<HomeLoanPage openApplyModal={openApplyModal} />} />
                <Route path="/loans/home/overview" element={<Navigate to="/loans/home-loan" replace />} />
                <Route path="/loans/home-loan-balance-transfer" element={<HomeLoanPage openApplyModal={openApplyModal} />} />
                <Route path="/loans/personal" element={<PersonalLoanPage openApplyModal={openApplyModal} openEligibilityModal={openEligibilityModal} />} />
                <Route path="/loans/personal-loan" element={<PersonalLoanPage openApplyModal={openApplyModal} openEligibilityModal={openEligibilityModal} />} />
                <Route path="/loans/personal-loan/instant" element={<DynamicPersonalLoanPage openApplyModal={openApplyModal} openEligibilityModal={openEligibilityModal} openCibilModal={openCibilModal} />} />
                <Route path="/loans/personal-loan-low-salary" element={<DynamicPersonalLoanPage openApplyModal={openApplyModal} openEligibilityModal={openEligibilityModal} openCibilModal={openCibilModal} />} />
                <Route path="/eligibility/personal-loan" element={<PersonalLoanPage openApplyModal={openApplyModal} openEligibilityModal={openEligibilityModal} />} />
                <Route path="/business-loan" element={<BusinessLoanPage openApplyModal={openApplyModal} />} />
                <Route path="/loans/business" element={<Navigate to="/business-loan" replace />} />
                <Route path="/loans/business/overview" element={<Navigate to="/business-loan" replace />} />
                <Route path="/loans/business-loan" element={<BusinessLoanPage openApplyModal={openApplyModal} />} />
                <Route path="/loans/car" element={<CarLoanPage openApplyModal={openApplyModal} />} />
                <Route path="/loans/car/overview" element={<Navigate to="/loans/car" replace />} />
                <Route path="/loans/used-car" element={<UsedCarLoanPage openApplyModal={openApplyModal} openEligibilityModal={openEligibilityModal} openCibilModal={openCibilModal} />} />
                <Route path="/loans/used-car/overview" element={<Navigate to="/loans/used-car" replace />} />
                <Route path="/loans/two-wheeler" element={<TwoWheelerLoanPage openApplyModal={openApplyModal} openCibilModal={openCibilModal} />} />
                <Route path="/loans/two-wheeler/overview" element={<Navigate to="/loans/two-wheeler" replace />} />
                <Route path="/loans/education" element={<EducationLoanPage openApplyModal={openApplyModal} />} />
                <Route path="/loans/education/overview" element={<Navigate to="/loans/education" replace />} />
                <Route path="/loans/gold/overview" element={<Navigate to="/resources/gold-rates" replace />} />

                {/* Investment product specific routes */}
                <Route path="/investment/fixed-deposit" element={<FixedDepositPage openApplyModal={openApplyModal} />} />
                <Route path="/investment/mutual-funds" element={<MutualFundsPage openApplyModal={openApplyModal} />} />
                <Route path="/investment/more-plans" element={<InvestmentPlansPage openApplyModal={openApplyModal} />} />

                {/* Card product specific routes */}
                <Route path="/credit-card" element={<Navigate to="/cards/credit-cards" replace />} />
                <Route path="/credit-cards" element={<Navigate to="/cards/credit-cards" replace />} />
                <Route path="/cards/credit" element={<CreditCardsPage openApplyModal={openApplyModal} />} />
                <Route path="/cards/credit-cards" element={<CreditCardsPage openApplyModal={openApplyModal} />} />
                <Route path="/cards/lifetime-free" element={<DynamicCreditCardPage overrideSlug="lifetime-free" />} />
                <Route path="/cards/cashback-credit-cards" element={<DynamicCreditCardPage overrideSlug="cashback" />} />
                <Route path="/cards/secured-credit-card" element={<Navigate to="/cards/credit/secured" replace />} />
                <Route path="/cards/debit" element={<DebitCardsPage openApplyModal={openApplyModal} />} />
                <Route path="/credit-score" element={<CreditScore />} />
                <Route path="/cibil-credit-report" element={<CibilCreditReportPage />} />
                <Route path="/cibil/how-to-check-cibil-score-by-pan-card" element={<CheckCibilByPanPage />} />
                <Route path="/cibil-report/cibil-score-sbi-loans" element={<SbiCibilScorePage />} />
                <Route path="/credit-report/ways-to-improve-your-cibil-score" element={<WaysToImproveCibilPage />} />
                <Route path="/credit-score/credit-rectification-service" element={<CreditRectificationPage />} />
                <Route path="/credit-score/credit-rectification" element={<Navigate to="/credit-score/credit-rectification-service" replace />} />
                <Route path="/credit-health-report-services" element={<DynamicGeneralBankingPage />} />
                <Route path="/credit-score/cibil-score-for-personal-loan" element={<CibilScoreForPersonalLoanPage />} />
                <Route path="/credit-score/cibil-for-loan" element={<Navigate to="/credit-score/cibil-score-for-personal-loan" replace />} />
                <Route path="/company-registration/pvt-ltd" element={<Navigate to="/company-registration" replace />} />
                <Route path="/company-registration/copyright" element={<Navigate to="/company-registration/copyright-registration" replace />} />
                <Route path="/business-loan/company-reg-delhi" element={<Navigate to="/business-loan/company-registration-in-delhi" replace />} />
                <Route path="/business-loan/company-reg-blr" element={<Navigate to="/business-loan/company-registration-in-bangalore" replace />} />
                <Route path="/business-loan/company-registration-in-delhi" element={<DynamicBusinessLoanPage />} />
                <Route path="/business-loan/company-registration-in-chennai" element={<DynamicBusinessLoanPage />} />
                <Route path="/business-loan/company-registration-in-bangalore" element={<DynamicBusinessLoanPage />} />
                <Route path="/company-registration/copyright-registration" element={<DynamicGeneralBankingPage />} />
                <Route path="/business-loan/collateral-free" element={<DynamicBusinessLoanPage />} />
                <Route path="/business-loan/msme-scheme" element={<DynamicBusinessLoanPage />} />
                <Route path="/cibil/how-to-resolve-cibil-dispute" element={<ResolveCibilDisputePage />} />
                <Route path="/loans/personal/overview" element={<PersonalLoanOverviewPage openApplyModal={openApplyModal} openEligibilityModal={openEligibilityModal} openCibilModal={openCibilModal} />} />
                <Route path="/loans/personal/:subPath" element={<DynamicPersonalLoanPage openApplyModal={openApplyModal} openEligibilityModal={openEligibilityModal} openCibilModal={openCibilModal} />} />
                <Route path="/cards/credit/:subPath" element={<DynamicCreditCardPage />} />
                <Route path="/investment/:type/:subPath" element={<DynamicInvestmentPage />} />
                <Route path="/calculators/:category/:subPath" element={<DynamicCalculatorPage />} />
                <Route path="/recharge" element={<DynamicRechargePage />} />
                <Route path="/recharge/:subPath" element={<DynamicRechargePage />} />
                <Route path="/bill-payment" element={<DynamicRechargePage />} />
                <Route path="/bill-payment/:subPath" element={<DynamicRechargePage />} />
                <Route path="/bill-payments" element={<DynamicRechargePage />} />
                <Route path="/bill-payments/:subPath" element={<DynamicRechargePage />} />
                <Route path="/aadhar-card" element={<DynamicAadharCardPage />} />
                <Route path="/aadhar-card/aadhaar-card-services" element={<DynamicAadharCardPage />} />
                <Route path="/aadhar-card/:subPath" element={<DynamicAadharCardPage />} />
                <Route path="/business-loan/:subPath" element={<DynamicBusinessLoanPage />} />
                <Route path="/tax/:subPath" element={<DynamicTaxPage />} />
                <Route path="/debit-card/:subPath" element={<DynamicDebitCardPage />} />
                <Route path="/salary/:subPath" element={<DynamicSalaryPage />} />
                <Route path="/bonds/:subPath" element={<DynamicInvestmentPage />} />
                <Route path="/mutual-funds/:subPath" element={<DynamicInvestmentPage />} />
                <Route path="/personal-loan/:subPath" element={<DynamicPersonalLoanPage openApplyModal={openApplyModal} openEligibilityModal={openEligibilityModal} openCibilModal={openCibilModal} />} />
                <Route path="/credit-card/:subPath" element={<DynamicCreditCardPage />} />
                <Route path="/hdfc-bank/:subPath" element={<DynamicCreditCardPage />} />
                <Route path="/cibil/:subPath" element={<DynamicPersonalLoanPage />} />
                <Route path="/6-key-insights-know-pre-approved-personal-loans" element={<DynamicPersonalLoanPage />} />
                
                {/* 60+ New Mapped Routes */}
                <Route path="/sbi-bank/:subPath" element={<DynamicCreditCardPage />} />
                <Route path="/axis-bank/:subPath" element={<DynamicCreditCardPage />} />
                <Route path="/federal-bank/:subPath" element={<DynamicCreditCardPage />} />
                <Route path="/amex-bank" element={<DynamicCreditCardPage />} />
                <Route path="/amex-bank/:subPath" element={<DynamicCreditCardPage />} />
                <Route path="/prepaid-mobile-recharge/:subPath" element={<DynamicRechargePage />} />
                <Route path="/mobile-postpaid-bill-payment/:subPath" element={<DynamicRechargePage />} />
                <Route path="/airtel-money-wallet-app" element={<DynamicGeneralBankingPage />} />
                <Route path="/savings-account/:subPath" element={<DynamicGeneralBankingPage />} />
                <Route path="/life-insurance/term-insurance/:subPath" element={<DynamicAegonLifePage />} />
                <Route path="/allahabad-bank" element={<DynamicAbhyudayaBankPage />} />
                <Route path="/allahabad-bank/:subPath" element={<DynamicAbhyudayaBankPage />} />
                <Route path="/andhra-bank" element={<DynamicAbhyudayaBankPage />} />
                <Route path="/andhra-bank/:subPath" element={<DynamicAbhyudayaBankPage />} />
                <Route path="/banking/allahabad-bank-verified-by-visa" element={<DynamicAbhyudayaBankPage />} />
                <Route path="/banking/:subPath" element={<DynamicAbhyudayaBankPage />} />
                <Route path="/home-loan/:subPath" element={<DynamicGeneralBankingPage />} />
                <Route path="/annapurna-microfinance" element={<DynamicGeneralBankingPage />} />
                <Route path="/annapurna-microfinance/:subPath" element={<DynamicGeneralBankingPage />} />
                <Route path="/travel-insurance/:subPath" element={<DynamicHealthInsurancePage />} />
                <Route path="/life-insurance/:subPath" element={<DynamicAegonLifePage />} />
                <Route path="/pan-card/:subPath" element={<DynamicGeneralBankingPage />} />
                <Route path="/promotion-councils/:subPath" element={<DynamicGeneralBankingPage />} />
                <Route path="/health-insurance/:subPath" element={<DynamicHealthInsurancePage />} />
                <Route path="/premium-calculator" element={<DynamicHealthInsurancePage />} />
                <Route path="/optima-restore-plan" element={<DynamicHealthInsurancePage />} />

                {/* 133+ New Wildcards & Flat Routes */}
                <Route path="/au-small-finance-bank" element={<DynamicCreditCardPage />} />
                <Route path="/au-small-finance-bank/:subPath" element={<DynamicCreditCardPage />} />
                <Route path="/axis-bank" element={<DynamicCreditCardPage />} />
                <Route path="/avanse" element={<DynamicGeneralBankingPage />} />
                <Route path="/avanse/:subPath" element={<DynamicGeneralBankingPage />} />
                <Route path="/arohan-financial-inclusion-limited" element={<DynamicGeneralBankingPage />} />
                <Route path="/arohan-financial-inclusion-limited/:subPath" element={<DynamicGeneralBankingPage />} />
                <Route path="/commercial-insurance/:subPath" element={<DynamicHealthInsurancePage />} />
                <Route path="/bobcard/:subPath" element={<DynamicCreditCardPage />} />
                <Route path="/atm-finder" element={<DynamicGeneralBankingPage />} />
                <Route path="/atm-near-me" element={<DynamicGeneralBankingPage />} />
                <Route path="/atm-network" element={<DynamicGeneralBankingPage />} />
                <Route path="/fixed-deposit/:subPath" element={<DynamicGeneralBankingPage />} />
                <Route path="/current-account/:subPath" element={<DynamicGeneralBankingPage />} />
                <Route path="/authors" element={<DynamicGeneralBankingPage />} />
                <Route path="/extra-cover" element={<DynamicAegonLifePage />} />

                {/* Bank of Baroda & Bobcard Routes */}
                <Route path="/bank-of-baroda" element={<DynamicGeneralBankingPage />} />
                <Route path="/bank-of-baroda/:subPath" element={<DynamicGeneralBankingPage />} />

                {/* Bandhan Bank Routes */}
                <Route path="/bandhan-bank" element={<DynamicGeneralBankingPage />} />
                <Route path="/bandhan-bank/:subPath" element={<DynamicGeneralBankingPage />} />

                {/* Bank of India Routes */}
                <Route path="/bank-of-india" element={<DynamicGeneralBankingPage />} />
                <Route path="/bank-of-india/:subPath" element={<DynamicGeneralBankingPage />} />

                {/* Bajaj Finserv & Allianz Routes */}
                <Route path="/bajaj-finserv" element={<DynamicGeneralBankingPage />} />
                <Route path="/bajaj-finserv/:subPath" element={<DynamicGeneralBankingPage />} />
                <Route path="/bajaj-allianz-extra-care-plus-policy" element={<DynamicHealthInsurancePage />} />
                <Route path="/bajaj-allianz-tax-gain-health-insurance-plan" element={<DynamicHealthInsurancePage />} />
                <Route path="/global-personal-guard-policy" element={<DynamicHealthInsurancePage />} />
                <Route path="/silver-health-plan-senior-citizens" element={<DynamicHealthInsurancePage />} />
                <Route path="/women-specific-critical-illness-insurance" element={<DynamicHealthInsurancePage />} />

                {/* Ayefin Routes */}
                <Route path="/ayefin" element={<DynamicGeneralBankingPage />} />
                <Route path="/ayefin/:subPath" element={<DynamicGeneralBankingPage />} />

                {/* Aviva Plans Flat Routes */}
                <Route path="/annuity-plus-plan" element={<DynamicAegonLifePage />} />
                <Route path="/aviva-dhan-nirman-plan" element={<DynamicAegonLifePage />} />
                <Route path="/aviva-i-growth-plan" element={<DynamicAegonLifePage />} />
                <Route path="/aviva-i-life-plan" element={<DynamicAegonLifePage />} />
                <Route path="/aviva-shield-plan" element={<DynamicAegonLifePage />} />
                <Route path="/aviva-life-bond-advantage-plan" element={<DynamicAegonLifePage />} />
                <Route path="/aviva-life-term-insurance" element={<DynamicAegonLifePage />} />
                <Route path="/aviva-lifeshield-advantage" element={<DynamicAegonLifePage />} />
                <Route path="/aviva-lifeshield-platinum" element={<DynamicAegonLifePage />} />
                <Route path="/new-family-income-builder-plan" element={<DynamicAegonLifePage />} />
                <Route path="/next-innings-pension-plan" element={<DynamicAegonLifePage />} />
                <Route path="/aviva-wealth-builder-plan" element={<DynamicAegonLifePage />} />
                <Route path="/young-scholar-advantage" element={<DynamicAegonLifePage />} />
                <Route path="/young-scholar-secure-plan" element={<DynamicAegonLifePage />} />

                {/* Bank of Maharashtra Routes */}
                <Route path="/bank-of-maharashtra" element={<DynamicGeneralBankingPage />} />
                <Route path="/bank-of-maharashtra/:subPath" element={<DynamicGeneralBankingPage />} />

                {/* Canara Bank Routes */}
                <Route path="/canara-bank" element={<DynamicGeneralBankingPage />} />
                <Route path="/canara-bank/:subPath" element={<DynamicGeneralBankingPage />} />

                {/* Baroda Gujarat Gramin Bank Routes */}
                <Route path="/baroda-gujarat-gramin-bank" element={<DynamicGeneralBankingPage />} />
                <Route path="/baroda-gujarat-gramin-bank/:subPath" element={<DynamicGeneralBankingPage />} />

                {/* Become DSA Partner */}
                <Route path="/become-dsa-partner-paisabazaar" element={<DynamicGeneralBankingPage />} />

                {/* BSS Microfinance */}
                <Route path="/bss-microfinance" element={<DynamicGeneralBankingPage />} />

                {/* Bharat Financial Inclusion Routes */}
                <Route path="/bharat-financial-inclusion-limited" element={<DynamicGeneralBankingPage />} />
                <Route path="/bharat-financial-inclusion-limited/:subPath" element={<DynamicGeneralBankingPage />} />

                {/* Bharti AXA Flat & Wildcard Routes */}
                <Route path="/bharti-axa-life-insurance-ulip-plans" element={<DynamicAegonLifePage />} />
                <Route path="/bharti-axa-term-plans" element={<DynamicAegonLifePage />} />
                <Route path="/bharti-axa-life-ulip" element={<DynamicAegonLifePage />} />
                <Route path="/bharti-axa-motor-insurance" element={<DynamicHealthInsurancePage />} />
                <Route path="/smart-health-insurance-plan" element={<DynamicHealthInsurancePage />} />
                <Route path="/bharti-axa-two-wheeler-insurance" element={<DynamicHealthInsurancePage />} />

                {/* Dynamic Saving and Money Transfer Wildcards */}
                <Route path="/saving-schemes/:subPath" element={<DynamicGeneralBankingPage />} />
                <Route path="/money-transfer/:subPath" element={<DynamicGeneralBankingPage />} />
                <Route path="/sbm-bank/:subPath" element={<DynamicCreditCardPage />} />
                <Route path="/rbl-bank/:subPath" element={<DynamicCreditCardPage />} />

                {/* Central Bank of India Routes */}
                <Route path="/central-bank-of-india" element={<DynamicGeneralBankingPage />} />
                <Route path="/central-bank-of-india/:subPath" element={<DynamicGeneralBankingPage />} />

                {/* Citibank Routes */}
                <Route path="/citibank" element={<DynamicGeneralBankingPage />} />
                <Route path="/citibank/:subPath" element={<DynamicGeneralBankingPage />} />

                {/* City Union Bank Routes */}
                <Route path="/city-union-bank" element={<DynamicGeneralBankingPage />} />
                <Route path="/city-union-bank/:subPath" element={<DynamicGeneralBankingPage />} />

                {/* Chaitanya Godavari Grameena Bank Routes */}
                <Route path="/chaitanya-godavari-grameena-bank" element={<DynamicGeneralBankingPage />} />
                <Route path="/chaitanya-godavari-grameena-bank/:subPath" element={<DynamicGeneralBankingPage />} />

                {/* Clix Capital Routes */}
                <Route path="/clix-capital" element={<DynamicGeneralBankingPage />} />
                <Route path="/clix-capital/:subPath" element={<DynamicGeneralBankingPage />} />

                {/* Cosmos Bank Routes */}
                <Route path="/cosmos-bank" element={<DynamicGeneralBankingPage />} />
                <Route path="/cosmos-bank/:subPath" element={<DynamicGeneralBankingPage />} />

                {/* Credila Financial Routes */}
                <Route path="/credila-financial-services" element={<DynamicGeneralBankingPage />} />
                <Route path="/credila-financial-services/:subPath" element={<DynamicGeneralBankingPage />} />

                {/* CSB Bank Routes */}
                <Route path="/csb-bank" element={<DynamicGeneralBankingPage />} />
                <Route path="/csb-bank/:subPath" element={<DynamicGeneralBankingPage />} />

                {/* DBS Bank Routes */}
                <Route path="/dbs-bank" element={<DynamicGeneralBankingPage />} />
                <Route path="/dbs-bank/:subPath" element={<DynamicGeneralBankingPage />} />

                {/* Credit Saison Routes */}
                <Route path="/credit-saison-india" element={<DynamicGeneralBankingPage />} />
                <Route path="/credit-saison-india/:subPath" element={<DynamicGeneralBankingPage />} />

                {/* Citifinancial Routes */}
                <Route path="/citifinancial" element={<DynamicGeneralBankingPage />} />

                {/* Chola MS Insurance Flat Routes */}
                <Route path="/chola-classic-health-individual" element={<DynamicHealthInsurancePage />} />
                <Route path="/chola-classic-health-family-floater" element={<DynamicHealthInsurancePage />} />
                <Route path="/chola-healthline" element={<DynamicHealthInsurancePage />} />
                <Route path="/chola-hospital-cash-healthline-revision" element={<DynamicHealthInsurancePage />} />
                <Route path="/family-healthline-insurance" element={<DynamicHealthInsurancePage />} />
                <Route path="/individual-healthline-insurance" element={<DynamicHealthInsurancePage />} />
                <Route path="/chola-ms-swasth-parivar-insurance" element={<DynamicHealthInsurancePage />} />
                <Route path="/chola-tax-plus-healthline" element={<DynamicHealthInsurancePage />} />
                <Route path="/chola-ms-tax-plus-healthline" element={<DynamicHealthInsurancePage />} />
                <Route path="/chola-super-topup-insurance" element={<DynamicHealthInsurancePage />} />

                {/* Lifestyle Protection & ProHealth Group Insurance */}
                <Route path="/lifestyle-protection-group-policy" element={<DynamicHealthInsurancePage />} />
                <Route path="/prohealth-group-insurance-policy" element={<DynamicHealthInsurancePage />} />
                <Route path="/lifestyle-protection-accident-care" element={<DynamicHealthInsurancePage />} />
                <Route path="/lifestyle-protection-critical-care" element={<DynamicHealthInsurancePage />} />
                <Route path="/prohealth-cash" element={<DynamicHealthInsurancePage />} />
                <Route path="/prohealth-select" element={<DynamicHealthInsurancePage />} />

                {/* General Wildcards */}
                <Route path="/rbi/:subPath" element={<DynamicGeneralBankingPage />} />
                <Route path="/rural-insurance/:subPath" element={<DynamicHealthInsurancePage />} />
                <Route path="/company-registration" element={<CompanyRegistrationHub openApplyModal={openApplyModal} />} />
                <Route path="/company-registration/:subPath" element={<DynamicGeneralBankingPage />} />

                <Route path="/expert-advice" element={<ExpertAdvicePage openApplyModal={openApplyModal} />} />

                {/* Abhyudaya Bank Routes */}
                <Route path="/abhyudaya-co-operative-bank" element={<DynamicAbhyudayaBankPage />} />
                <Route path="/abhyudaya-co-operative-bank/:subPath" element={<DynamicAbhyudayaBankPage />} />
                <Route path="/banking/abhyudaya-bank-net-banking" element={<DynamicAbhyudayaBankPage />} />
                <Route path="/banking/abhyudaya-bank-timings" element={<DynamicAbhyudayaBankPage />} />

                {/* Aditya Birla Routes */}
                <Route path="/aditya-birla" element={<DynamicAdityaBirlaPage />} />
                <Route path="/aditya-birla/:subPath" element={<DynamicAdityaBirlaPage />} />
                <Route path="/aditya-birla-sun-life-pension-plans/:subPath" element={<DynamicAdityaBirlaPage />} />
                <Route path="/aditya-birla-activ-health" element={<DynamicAdityaBirlaPage />} />
                <Route path="/absli-wealth-max-plan" element={<DynamicAdityaBirlaPage />} />
                <Route path="/wealth-secure-plan" element={<DynamicAdityaBirlaPage />} />
                <Route path="/protector-plus" element={<DynamicAdityaBirlaPage />} />
                <Route path="/au-small-finance-bank/aditya-birla-finance-au-credit-cards" element={<DynamicAdityaBirlaPage />} />

                {/* Adani Capital, Housing, General Banking, Aaykar Setu & Aadhar Housing */}
                <Route path="/business-loan/adani-capital" element={<DynamicGeneralBankingPage />} />
                <Route path="/home-loan/adani-housing-finance" element={<DynamicGeneralBankingPage />} />
                <Route path="/icici-bank/adani-one-credit-cards" element={<DynamicGeneralBankingPage />} />
                <Route path="/icici-bank/adani-one-signature-credit-card" element={<DynamicGeneralBankingPage />} />
                <Route path="/credit-card/add-on-card" element={<DynamicGeneralBankingPage />} />
                <Route path="/money-transfer/account-to-account-money-transfer" element={<DynamicGeneralBankingPage />} />
                <Route path="/banking/accounts-payable" element={<DynamicGeneralBankingPage />} />
                <Route path="/mutual-funds/aditya-birla-amc-launches-aditya-birla-sun-life-psu-equity-fund" element={<DynamicGeneralBankingPage />} />
                <Route path="/tax/aaykar-setu-income-tax-mobile-app" element={<DynamicGeneralBankingPage />} />
                <Route path="/home-loan/aadhar-housing-finance-ltd" element={<DynamicGeneralBankingPage />} />
                <Route path="/home-loan/aadhar-housing-finance-home-loan-customer-care-number" element={<DynamicGeneralBankingPage />} />

                {/* Group Health & Chronic Disease Insurance Routes */}
                <Route path="/group-active-health" element={<DynamicHealthInsurancePage />} />
                <Route path="/group-activ-secure" element={<DynamicHealthInsurancePage />} />
                <Route path="/group-health-insurance" element={<DynamicHealthInsurancePage />} />
                <Route path="/health-insurance-asthma" element={<DynamicHealthInsurancePage />} />
                <Route path="/health-insurance-diabetes" element={<DynamicHealthInsurancePage />} />
                <Route path="/health-insurance-high-blood-pressure" element={<DynamicHealthInsurancePage />} />
                <Route path="/health-insurance-high-cholesterol" element={<DynamicHealthInsurancePage />} />
                <Route path="/login-and-registration-process" element={<DynamicHealthInsurancePage />} />

                {/* Aegon Life Insurance Routes */}
                <Route path="/aegon-life-child-plans" element={<DynamicAegonLifePage />} />
                <Route path="/aegon-life-customer-care" element={<DynamicAegonLifePage />} />
                <Route path="/life-easy-protect-insurance-plan" element={<DynamicAegonLifePage />} />
                <Route path="/future-protect-insurance-plan" element={<DynamicAegonLifePage />} />
                <Route path="/future-protect-plus-insurance-plan" element={<DynamicAegonLifePage />} />
                <Route path="/aegon-life-guaranteed-growth-insurance-plan" element={<DynamicAegonLifePage />} />
                <Route path="/aegon-life-iguarantee-insurance" element={<DynamicAegonLifePage />} />
                <Route path="/imaximize-insurance-plan" element={<DynamicAegonLifePage />} />
                <Route path="/imaximize-single-premium-insurance-plan" element={<DynamicAegonLifePage />} />
                <Route path="/rising-star-insurance-plan" element={<DynamicAegonLifePage />} />
                <Route path="/pension-plans" element={<DynamicAegonLifePage />} />
                <Route path="/term-insurance-plans" element={<DynamicAegonLifePage />} />

                {/* Additional Dynamic general pathways */}
                <Route path="/loan-against-securities/mutual-funds/aditya-birla-finance" element={<DynamicGeneralBankingPage />} />
                <Route path="/sbi-bank/adtiya-birla-sbi-cards" element={<DynamicGeneralBankingPage />} />
                <Route path="/sbi-bank/aditya-birla-sbi-card-select" element={<DynamicGeneralBankingPage />} />
                <Route path="/promotion-councils/apparel-export-promotion-council-aepc" element={<DynamicGeneralBankingPage />} />
                <Route path="/gold-loan/:subPath" element={<DynamicGeneralBankingPage />} />
                <Route path="/saving-schemes/:subPath" element={<DynamicGeneralBankingPage />} />

                {/* Specific exact paths for high-quality data rendering */}
                <Route path="/mutual-funds/aditya-birla-sun-life-flexi-cap-fund-regular-plan-growth" element={<DynamicGeneralBankingPage />} />
                <Route path="/mutual-funds/aditya-birla-sun-life-mf-launches-nfo-nifty-next-50-etf" element={<DynamicGeneralBankingPage />} />
                <Route path="/mutual-funds/aditya-birla-sun-life-midcap-fund-regular-plan-growth" element={<DynamicGeneralBankingPage />} />
                <Route path="/mutual-funds/aditya-birla-sun-life-multi-cap-fund-regular-plan-growth" element={<DynamicGeneralBankingPage />} />
                <Route path="/mutual-funds/aditya-birla-sun-life-mutual-fund-announces-bal-bhavishya-yojna-nfo" element={<DynamicGeneralBankingPage />} />
                <Route path="/mutual-funds/birla-sun-life-mutual-fund" element={<DynamicGeneralBankingPage />} />
                <Route path="/mutual-funds/aditya-birla-sun-life-psu-equity-fund-regular-plan-growth" element={<DynamicGeneralBankingPage />} />
                <Route path="/mutual-funds/aditya-birla-sun-life-small-cap-fund-regular-plan-growth" element={<DynamicGeneralBankingPage />} />
                <Route path="/personal-loan/aditya-birla-finance-limited-marriage-loan" element={<DynamicGeneralBankingPage />} />
                <Route path="/personal-loan/aditya-birla-finance-limited-personal-loan-foreclosure-charges" element={<DynamicGeneralBankingPage />} />
                <Route path="/personal-loan/agriculture-loan" element={<DynamicGeneralBankingPage />} />
                <Route path="/personal-loan/agriculture-loan-interest-rates" element={<DynamicGeneralBankingPage />} />
                <Route path="/business-loan/agarbatti-making-business" element={<DynamicGeneralBankingPage />} />
                <Route path="/business-loan/agriculture-business-plan" element={<DynamicGeneralBankingPage />} />
                <Route path="/tax/advance-tax" element={<DynamicGeneralBankingPage />} />
                <Route path="/credit-card/advantages-and-disadvantages-of-credit-card" element={<DynamicGeneralBankingPage />} />
                <Route path="/aditya-birla-sun-life-pension-plans" element={<DynamicGeneralBankingPage />} />

                {/* Financial Directories */}
                <Route path="/pages-directory" element={<FinancialDirectory />} />
                <Route path="/financial-directory" element={<FinancialDirectory />} />

                {/* Insurance product specific routes */}
                <Route path="/insurance/health" element={<HealthInsurancePage />} />
                <Route path="/insurance/car" element={<CarInsurancePage />} />
                <Route path="/insurance/term-life" element={<TermInsurancePage />} />
                <Route path="/resources/gold-rates" element={<GoldLoansPage openApplyModal={openApplyModal} openEligibilityModal={openEligibilityModal} />} />
                <Route path="/resources/pincodes" element={<PincodesPage />} />
                <Route path="/resources/pincodes/:pincode" element={<PincodesPage />} />
                <Route path="/pincode/:pincode" element={<PincodesPage />} />
                <Route path="/become-partner" element={<BecomePartnerPage openApplyModal={openApplyModal} openPartnerModal={openPartnerModal} />} />
                <Route path="/resources/ppf" element={<PPFPage openApplyModal={openApplyModal} />} />
                <Route path="/resources/income-tax" element={<IncomeTaxPage openApplyModal={openApplyModal} />} />
                <Route path="/banks" element={<BankDirectoryPage openEligibilityModal={openEligibilityModal} />} />
                <Route path="/all-banks" element={<BankDirectoryPage openEligibilityModal={openEligibilityModal} />} />
                <Route path="/bank-details/:bankId" element={<BankDetails openEligibilityModal={openEligibilityModal} />} />
                <Route path="/loan-apply" element={<LoanApplyPage />} />
                <Route path="/blog" element={<BlogsOverviewPage openApplyModal={openApplyModal} />} />

                {/* NEW: Routes for the Calculator Pages (assuming they are in src/pages/calculators/) */}
                <Route path="/car-loan-calculator" element={<CarLoanCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/student-loan-calculator" element={<StudentLoanCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/payday-loan-calculator" element={<PaydayLoanCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/compound-interest-calculator" element={<CompoundInterestCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/investment-growth-calculator" element={<InvestmentGrowthCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/retirement-calculator" element={<RetirementSavingsCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/roth-vs-trad-calculator" element={<RothVsTraditionalIRACalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/stock-calculator" element={<StockInvestmentCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/capital-gains-calculator" element={<CapitalGainsTaxCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/sales-tax-calculator" element={<SalesTaxCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/payroll-tax-calculator" element={<PayrollTaxCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/break-even-calculator" element={<BreakEvenCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/npv-calculator" element={<NetPresentValueCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/irr-calculator" element={<InternalRateOfReturnCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/cash-flow-calculator" element={<CashFlowCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/depreciation-calculator" element={<DepreciationCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/budget-calculator" element={<BudgetCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/expense-calculator" element={<ExpenseCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/debt-payoff-calculator" element={<DebtPayoffCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/savings-goal-calculator" element={<SavingsGoalCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/emergency-fund-calculator" element={<EmergencyFundCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/balance-transfer-calculator" element={<BalanceTransferCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/credit-card-interest-calculator" element={<CreditCardInterestCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/credit-card-payoff-calculator" element={<CreditCardPayoffCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/foreign-exchange-rate-calculator" element={<ForeignExchangeRateCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/currency-converter" element={<CurrencyConverterPage openApplyModal={openApplyModal} />} />
                <Route path="/college-savings-calculator" element={<CollegeSavingsCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/home-affordability-calculator" element={<HomeAffordabilityCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/rent-vs-buy-calculator" element={<RentVsBuyCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/property-tax-calculator" element={<PropertyTaxCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/caprate-calculator" element={<CapitalizationRateCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/inflation-calculator" element={<InflationCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/amortization-calculator" element={<LoanAmortizationCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/annuity-calculator" element={<AnnuityCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/pension-calculator" element={<PensionCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/social-security-calculator" element={<SocialSecurityCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/ssy-calculator" element={<SSYCalculatorPage openApplyModal={openApplyModal} />} />
                <Route path="/calculators/ssy-calculator" element={<Navigate to="/ssy-calculator" replace />} />
                <Route path="/calculators/personal-loan-emi-calculator" element={<Navigate to="/personal-loan-emi-calculator" replace />} />
                <Route path="/calculators/home-loan-emi-calculator" element={<Navigate to="/home-loan-emi-calculator" replace />} />
                <Route path="/calculators/car-loan-emi-calculator" element={<Navigate to="/car-loan-emi-calculator" replace />} />
                <Route path="/calculators/gold-loan-emi-calculator" element={<Navigate to="/gold-loan-emi-calculator" replace />} />
                <Route path="/calculators/income-tax-calculator" element={<Navigate to="/income-tax-calculator" replace />} />
                <Route path="/credit-card-finder" element={<CreditCardFinderPage openApplyModal={openApplyModal} />} />
                <Route path="/blogs-overview-page" element={<Navigate to="/blog" replace />} />
                <Route path="/blogs" element={<Navigate to="/blog" replace />} />
                <Route path="/blog/sbi-vs-hdfc-personal-loan" element={<SbiVsHdfcPersonalLoan />} />
                <Route path="/blog/best-lifetime-free-credit-cards" element={<BestLifetimeFreeCreditCards />} />
                <Route path="/blog/what-is-cibil-score" element={<WhatIsCibilScore />} />
                <Route path="/blog/Best-Credit-Cards" element={<BestCreditCards />} />
                <Route path="/blog/Business-Loan-Guide" element={<BusinessLoanGuide />} />
                <Route path="/blog/Fixed-Deposit-Guide" element={<FixedDepositGuide />} />
                <Route path="/blog/Home-Loan-Guide" element={<HomeLoanGuide />} />
                <Route path="/blog/Investment-Plans-Guide" element={<InvestmentPlansGuide openApplyModal={openApplyModal} />} />
                <Route path="/blog/sukanya-samriddhi-yojana-guide" element={<SukanyaSamriddhiYojanaGuide />} />
                <Route path="/blog/Sukanya-Samriddhi-Yojana-Guide" element={<SukanyaSamriddhiYojanaGuide />} />
                <Route path="/blog/Loan-Eligibility-Tricks" element={<LoanEligibilityTricks />} />
                <Route path="/blog/Secured-Unsecured-Guide" element={<SecuredUnsecuredGuide />} />
                <Route path="/blog/Gold-Vs-Personal-Loan" element={<GoldVsPersonalLoan />} />
                <Route path="/blog/Health-Insurance-Blog" element={<HealthInsuranceBlog />} />
                <Route path="/blog/Car-Loan-Interest-Rates" element={<CarLoanInterestRates />} />
                <Route path="/blog/Card-Showdown" element={<CardShowdown />} />
                <Route path="/blog/Tax-Saving-Guide" element={<TaxSavingGuide />} />
                <Route path="/blog/EMI-Explained" element={<EMIExplained />} />
                <Route path="/blog/Loan-Mistakes-To-Avoid" element={<LoanMistakesToAvoid />} />
                <Route path="/blog/Rising-Interest-Rates" element={<RisingInterestRates />} />
                <Route path="/blog/Digital-Banks" element={<DigitalBanks />} />
                <Route path="/blog/Wealth-Building-Strategies" element={<WealthBuildingStrategies />} />
                <Route path="/blog/Best-Personal-Loan-Apps" element={<BestPersonalLoanApps />} />
                <Route path="/blog/Loan-Vs-Card-Loan" element={<LoanVsCardLoan />} />
                <Route path="/blog/No-CIBIL-Loan-Tricks" element={<NoCIBILLoanTricks />} />
                <Route path="/blog/Personal-Loan-Rates" element={<PersonalLoanRates />} />
                <Route path="/blog/Loan-Eligibility-Trick" element={<LoanEligibilityTrick />} />
                <Route path="/blog/Personal-Loan-Balance-Transfer" element={<PersonalLoanBalanceTransfer />} />
                <Route path="/blog/Home-Loan-Comparison" element={<HomeLoanComparison />} />
                <Route path="/blog/Low-Salary-Home-Loan-Guide" element={<LowSalaryHomeLoanGuide />} />
                <Route path="/blog/Home-Loan-Mistakes" element={<HomeLoanMistakes />} />
                <Route path="/blog/PMAY" element={<PMAY />} />
                <Route path="/blog/Rent-Vs-Buy-2026" element={<RentVsBuy2026 />} />
                <Route path="/blog/Startup-Loan-Blueprint" element={<StartupLoanBlueprint />} />
                <Route path="/blog/MSME-Loan-Without-Collateral" element={<MSMELoanWithoutCollateral />} />
                <Route path="/blog/Business-Loan-Eligibility" element={<BusinessLoanEligibility />} />
                <Route path="/blog/Vehicle-Financing-Guide" element={<VehicleFinancingGuide />} />
                <Route path="/blog/Car-Loan-Rates-2026" element={<CarLoanRates2026 />} />
                <Route path="/blog/Used-Car-Loan-Guide" element={<UsedCarLoanGuide />} />
                <Route path="/blog/Bike-Loan-Eligibility" element={<BikeLoanEligibility />} />
                <Route path="/blog/Car-Loan-100-Percent-Finance" element={<CarLoan100PercentFinance />} />
                <Route path="/blog/best-bank-for-home-loan" element={<HomeLoanComparison />} />
                <Route path="/blog/what-is-good-cibil-score" element={<WhatIsCibilScore />} />
                <Route path="/blog/how-to-dispute-cibil-errors" element={<ResolveCibilDisputePage />} />
                <Route path="/blog/how-to-improve-cibil-score-fast" element={<WaysToImproveCibilPage />} />
                <Route path="/blog/pm-mudra-loan-online-apply" element={<StartupLoanBlueprint />} />
                <Route path="/blog/pmay-subsidy-status-check" element={<PMAY />} />
                <Route path="/blog/how-cibil-score-calculated" element={<WhatIsCibilScore />} />
                <Route path="/blog/nbfc-vs-bank-loan-diff" element={<SecuredUnsecuredGuide />} />
                <Route path="/blog/remove-settled-cibil-tag" element={<BlogPost />} />
                <Route path="/blog/trademark-vs-copyright" element={<BlogPost />} />
                <Route path="/blog/Sukanya-Samriddhi-Yojana" element={<Navigate to="/blog/Sukanya-Samriddhi-Yojana-Guide" replace />} />
                <Route path="/blogs/Sukanya-Samriddhi-Yojana" element={<Navigate to="/blog/Sukanya-Samriddhi-Yojana-Guide" replace />} />

                {/* Dynamic Blog Route */}
                <Route path="/blog/:slug" element={<BlogPost />} />

                {/* Legacy /blogs/:slug Wildcard Redirect */}
                <Route path="/blogs/:slug" element={<LegacyBlogRedirect />} />

                {/* Author Bio Pages */}
                <Route path="/author/:slug" element={<AuthorBioPage />} />

                {/* Legal & Editorial Policy Pages */}
                <Route path="/editorial-policy" element={<EditorialPolicy />} />
                <Route path="/about-us" element={<AboutUs />} />
                <Route path="/about" element={<Navigate to="/about-us" replace />} />
                <Route path="/contact" element={<ContactUs />} />
                <Route path="/contact-us" element={<Navigate to="/contact" replace />} />
                <Route path="/credit-report-terms" element={<CreditReportTerms />} />
                <Route path="/terms-of-use" element={<TermsOfUse />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/investor-relations" element={<InvestorRelations />} />
                <Route path="/disclaimer" element={<Disclaimer />} />
                <Route path="/intellectual-policy" element={<IntellectualPolicy />} />
                <Route path="/sitemap" element={<SitemapPage />} />
                <Route path="/embed/home-loan-emi-calculator" element={<HomeLoanEMIEmbed />} />
                <Route path="/embed/ssy-calculator" element={<SSYCalculatorEmbed />} />
                <Route path="/research/borrowing-sentiment-report-q1-2026" element={<BorrowingSentimentReport2026 />} />

                {/* Financial Products */}
                <Route path="/credit-cards" element={<CreditCards />} />

                {/* Catch-all route for any undefined paths (404 Not Found) */}
                <Route path="*" element={<NotFound />} />
              </Routes>
          </Suspense>
        </MainLayout>
      </Router>
    </AuthProvider>
  );
};

export default App;
