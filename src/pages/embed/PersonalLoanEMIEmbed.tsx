import React, { useState, useMemo } from 'react';
import { Calculator, ExternalLink } from 'lucide-react';

const formatCurrency = (value: number) =>
  value.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).replace('₹', '₹ ');

function calculateEMI(P: number, R: number, N: number) {
  const r = R / 12 / 100;
  const n = N * 12;
  if (r === 0) return P / n;
  return (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

export default function PersonalLoanEMIEmbed() {
  const [amount, setAmount] = useState<number>(500000);
  const [rate, setRate] = useState<number>(11.5);
  const [tenure, setTenure] = useState<number>(3); // years

  const emi = useMemo(() => Math.round(calculateEMI(amount, rate, tenure)), [amount, rate, tenure]);
  const totalPayment = emi * tenure * 12;
  const totalInterest = totalPayment - amount;

  return (
    <div className="bg-white p-4 sm:p-6 font-sans text-gray-800 antialiased min-h-screen flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-[#1E3A8A] flex items-center justify-center font-bold">
              <Calculator className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-gray-900 leading-tight">
                Personal Loan EMI Calculator
              </h1>
              <p className="text-xs text-gray-500">Instant monthly repayment estimate</p>
            </div>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200/60 rounded-full">
            From 10.25% p.a.
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-1 text-xs">
                <label className="font-semibold text-gray-700">Loan Amount</label>
                <span className="font-bold text-[#1E3A8A]">{formatCurrency(amount)}</span>
              </div>
              <input
                type="range"
                min="50000"
                max="4000000"
                step="25000"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#1E3A8A]"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-0.5">
                <span>₹50K</span>
                <span>₹40 Lakhs</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1 text-xs">
                <label className="font-semibold text-gray-700">Interest Rate (% p.a.)</label>
                <span className="font-bold text-[#1E3A8A]">{rate}%</span>
              </div>
              <input
                type="range"
                min="10.25"
                max="24.0"
                step="0.25"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#1E3A8A]"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-0.5">
                <span>10.25%</span>
                <span>24.0%</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1 text-xs">
                <label className="font-semibold text-gray-700">Tenure (Years)</label>
                <span className="font-bold text-[#1E3A8A]">{tenure} Years ({tenure * 12} Mo)</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                step="1"
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#1E3A8A]"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-0.5">
                <span>1 Yr</span>
                <span>5 Yrs</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-50 to-blue-50/50 p-5 rounded-2xl border border-slate-200 text-center flex flex-col justify-center">
            <span className="text-xs uppercase tracking-wider font-semibold text-slate-500">
              Estimated Monthly EMI
            </span>
            <span className="text-3xl sm:text-4xl font-extrabold text-[#1E3A8A] my-2">
              {formatCurrency(emi)}
            </span>
            <span className="text-[11px] text-slate-500 mb-4">
              Tenure: {tenure * 12} Equated Monthly Installments
            </span>

            <div className="grid grid-cols-2 gap-3 text-left pt-3 border-t border-slate-200 text-xs">
              <div>
                <span className="text-slate-500 block">Total Interest</span>
                <span className="font-bold text-slate-800">{formatCurrency(totalInterest)}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Total Outflow</span>
                <span className="font-bold text-slate-800">{formatCurrency(totalPayment)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
        <span className="text-[11px]">Verified Reducing-Balance Schedule</span>
        <a
          href="https://www.bankscart.com/personal-loan-emi-calculator"
          target="_blank"
          rel="noopener"
          className="flex items-center gap-1 text-[#1E3A8A] hover:text-blue-800 font-semibold"
        >
          Check Pre-Approved Rates on BanksCart <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
