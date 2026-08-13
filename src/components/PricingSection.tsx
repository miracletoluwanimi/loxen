import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(true);

  return (
    <section id="pricing" className="w-full bg-[#F2F2EE] py-24 md:py-36 px-5 sm:px-8 border-t border-[#192837]/10">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs sm:text-sm font-semibold tracking-widest text-[#7342E2] uppercase block mb-3"
          >
            SIMPLE, TRANSPARENT PRICING
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontFamily: 'var(--font-heading)' }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#192837] mb-8 tracking-tight"
          >
            Choose the protection that fits your life.
          </motion.h2>

          {/* Monthly / Yearly Toggle */}
          <div className="inline-flex items-center gap-3 bg-white p-1.5 rounded-full border border-[#192837]/10 shadow-sm">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                !isYearly ? 'bg-[#192837] text-white' : 'text-[#192837]/70 hover:text-[#192837]'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                isYearly ? 'bg-[#7342E2] text-white shadow-md' : 'text-[#192837]/70 hover:text-[#192837]'
              }`}
            >
              <span>Yearly Billing</span>
              <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded uppercase tracking-wider">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {/* Plan 1 — FREE */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 sm:p-10 rounded-3xl border border-[#192837]/10 shadow-sm flex flex-col justify-between"
          >
            <div>
              <span className="text-xs font-bold text-[#192837]/50 tracking-wider uppercase block mb-2">
                FREE PLAN
              </span>
              <h3
                style={{ fontFamily: 'var(--font-heading)' }}
                className="text-2xl font-bold text-[#192837] mb-3"
              >
                Free
              </h3>
              <p className="text-xs text-[#192837]/70 mb-6">Essential vault protection for getting started.</p>

              <div className="mb-8">
                <span
                  style={{ fontFamily: 'var(--font-heading)' }}
                  className="text-4xl sm:text-5xl font-bold text-[#192837]"
                >
                  $0
                </span>
                <span className="text-xs text-[#192837]/60 ml-1">/ forever</span>
              </div>

              <ul className="space-y-3 text-sm text-[#192837]/80 mb-8">
                <li className="flex items-center gap-2.5">
                  <Check size={16} className="text-[#7342E2]" /> Secure password vault
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={16} className="text-[#7342E2]" /> Password generator
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={16} className="text-[#7342E2]" /> Basic secure notes
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={16} className="text-[#7342E2]" /> Single device access
                </li>
              </ul>
            </div>

            <button className="w-full bg-[#F2F2EE] text-[#192837] rounded-full py-3.5 px-6 font-semibold text-sm hover:bg-[#e4e4dd] transition-colors cursor-pointer border-none">
              Start Free
            </button>
          </motion.div>

          {/* Plan 2 — PLUS (RECOMMENDED) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-[#0B1020] text-white p-8 sm:p-10 rounded-3xl border-2 border-[#7342E2] shadow-2xl flex flex-col justify-between relative transform md:-translate-y-3"
          >
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#7342E2] text-white text-[10px] font-bold tracking-widest uppercase px-3.5 py-1 rounded-full shadow-md">
              MOST POPULAR
            </div>

            <div>
              <span className="text-xs font-bold text-[#A99BFF] tracking-wider uppercase block mb-2">
                PLUS PLAN
              </span>
              <h3
                style={{ fontFamily: 'var(--font-heading)' }}
                className="text-2xl font-bold text-white mb-3"
              >
                Plus
              </h3>
              <p className="text-xs text-white/70 mb-6">Complete digital security for everyday life.</p>

              <div className="mb-8">
                <span
                  style={{ fontFamily: 'var(--font-heading)' }}
                  className="text-4xl sm:text-5xl font-bold text-white"
                >
                  {isYearly ? '$3.49' : '$4.29'}
                </span>
                <span className="text-xs text-white/60 ml-1">/ month</span>
              </div>

              <ul className="space-y-3 text-sm text-white/90 mb-8">
                <li className="flex items-center gap-2.5">
                  <Check size={16} className="text-[#8BE8C8]" /> Unlimited passwords & notes
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={16} className="text-[#8BE8C8]" /> Unlimited active devices
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={16} className="text-[#8BE8C8]" /> Password health dashboard
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={16} className="text-[#8BE8C8]" /> Biometric touch access
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={16} className="text-[#8BE8C8]" /> Real-time cross-device sync
                </li>
              </ul>
            </div>

            <button className="w-full bg-[#7342E2] text-white rounded-full py-3.5 px-6 font-semibold text-sm hover:brightness-110 transition-all shadow-lg cursor-pointer border-none">
              Get Plus
            </button>
          </motion.div>

          {/* Plan 3 — FAMILY */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white p-8 sm:p-10 rounded-3xl border border-[#192837]/10 shadow-sm flex flex-col justify-between"
          >
            <div>
              <span className="text-xs font-bold text-[#192837]/50 tracking-wider uppercase block mb-2">
                FAMILY PLAN
              </span>
              <h3
                style={{ fontFamily: 'var(--font-heading)' }}
                className="text-2xl font-bold text-[#192837] mb-3"
              >
                Family
              </h3>
              <p className="text-xs text-[#192837]/70 mb-6">Shared protection for up to 6 family members.</p>

              <div className="mb-8">
                <span
                  style={{ fontFamily: 'var(--font-heading)' }}
                  className="text-4xl sm:text-5xl font-bold text-[#192837]"
                >
                  {isYearly ? '$5.99' : '$7.49'}
                </span>
                <span className="text-xs text-[#192837]/60 ml-1">/ month</span>
              </div>

              <ul className="space-y-3 text-sm text-[#192837]/80 mb-8">
                <li className="flex items-center gap-2.5">
                  <Check size={16} className="text-[#7342E2]" /> Everything in Plus plan
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={16} className="text-[#7342E2]" /> Up to 6 individual vaults
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={16} className="text-[#7342E2]" /> Shared family vaults & notes
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={16} className="text-[#7342E2]" /> Centralized family management
                </li>
              </ul>
            </div>

            <button className="w-full bg-[#192837] text-white rounded-full py-3.5 px-6 font-semibold text-sm hover:bg-[#0B1020] transition-colors cursor-pointer border-none">
              Choose Family
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
