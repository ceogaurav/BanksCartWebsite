import React from "react";
import { motion } from "framer-motion";
import ApplyButton from "../common/ApplyButton";
import { Home, ArrowRight } from "lucide-react";

/**
 * HomeLoanHero - Above-The-Fold (ATF) High-Performance Hero Component
 * Optimized for Mobile Core Web Vitals (LCP < 2.0s):
 * Critical heading (h1), subhead, and CTA are rendered immediately with full opacity
 * to avoid hydration blocking and client-side animation latency.
 */
const HomeLoanHero = ({ openApplyModal }) => (
  <section
    className="relative w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 py-16 px-4 md:px-8 overflow-hidden"
    aria-label="Home Loan Hero Section"
  >
    {/* Background gradient blob - static GPU accelerated */}
    <div
      aria-hidden="true"
      className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-gradient-to-br from-primary-200/60 via-secondary-200/40 to-white rounded-full blur-3xl opacity-70 z-0 pointer-events-none"
    />
    <div className="flex-1 flex flex-col items-start z-10">
      {/* Badge/tagline */}
      <div
        className="mb-3 px-4 py-1 rounded-full bg-gradient-to-r from-primary-100 to-secondary-100 text-primary-700 font-semibold text-sm shadow inline-flex items-center gap-1.5"
      >
        <span role="img" aria-label="star">⭐</span> Trusted by 10,000+ Happy Homeowners
      </div>

      {/* Critical LCP Candidate: h1 rendered immediately with opacity 1 */}
      <h1
        className="text-4xl md:text-6xl font-extrabold text-primary-800 mb-5 drop-shadow-xl leading-tight relative"
        tabIndex={0}
      >
        Unlock Your <span className="bg-gradient-to-r from-primary-600 via-secondary-500 to-primary-400 bg-clip-text text-transparent">Dream Home</span>
        <br />
        <span className="inline-block relative">
          with <span className="bg-gradient-to-r from-secondary-600 to-primary-600 bg-clip-text text-transparent">Easy Home Loans</span>
          <span className="absolute left-0 -bottom-2 w-full h-2 bg-gradient-to-r from-primary-300/60 to-secondary-300/60 rounded-full blur-sm opacity-80" />
        </span>
      </h1>

      <p
        className="text-lg md:text-xl text-gray-700 mb-8 max-w-xl"
      >
        Get <span className="font-bold text-primary-600">instant approval</span>, flexible EMIs, and expert support. <br className="hidden md:block" />Start your home ownership journey today!
      </p>

      {openApplyModal && (
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          <ApplyButton
            loanType="Home Loan"
            openApplyModal={openApplyModal}
            className="group bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-10 py-4 rounded-xl font-bold shadow-2xl hover:from-secondary-700 hover:to-primary-700 transition-all text-lg flex items-center gap-3 focus:outline-none focus:ring-4 focus:ring-primary-300/50"
          >
            Apply Now
            <ArrowRight className="h-5 w-5 ml-1 group-hover:translate-x-1 transition-transform" />
          </ApplyButton>
        </motion.div>
      )}
    </div>

    <div className="flex-1 flex justify-center z-10">
      <div className="bg-gradient-to-tr from-primary-600 to-secondary-600 p-10 rounded-3xl shadow-2xl flex items-center justify-center relative">
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-primary-400/30 to-secondary-400/20 blur-2xl opacity-70 z-0" />
        <Home className="h-28 w-28 text-white drop-shadow-2xl relative z-10" />
      </div>
    </div>

    {/* Decorative floating shapes */}
    <div
      aria-hidden="true"
      className="absolute bottom-0 right-0 w-40 h-40 bg-secondary-100 rounded-full blur-2xl opacity-60 z-0 pointer-events-none"
    />
  </section>
);

export default HomeLoanHero;
