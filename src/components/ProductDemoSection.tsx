import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Fingerprint, CheckCircle2, ShieldCheck, KeyRound, Play, RefreshCw } from 'lucide-react';

export function ProductDemoSection() {
  // Step in the product demo simulation: 0: Login form, 1: LOXEN Prompt, 2: Biometric Scan, 3: Autofilled & Access Granted
  const [demoStep, setDemoStep] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  const startSimulation = () => {
    setIsSimulating(true);
    setDemoStep(1);

    setTimeout(() => {
      setDemoStep(2);
    }, 1500);

    setTimeout(() => {
      setDemoStep(3);
      setIsSimulating(false);
    }, 3200);
  };

  const resetDemo = () => {
    setDemoStep(0);
    setIsSimulating(false);
  };

  return (
    <section className="w-full bg-[#F2F2EE] py-24 md:py-36 px-5 sm:px-8 border-t border-[#192837]/10">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs sm:text-sm font-semibold tracking-widest text-[#7342E2] uppercase block mb-3"
          >
            INTERACTIVE EXPERIENCE
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontFamily: 'var(--font-heading)' }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#192837] mb-6 tracking-tight"
          >
            WATCH LOXEN WORK
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-[#192837]/75 leading-relaxed"
          >
            See how LOXEN detects credentials, verifies identity in 0.04s, and autofills complex accounts with zero friction.
          </motion.p>
        </div>

        {/* Product Demo Interactive Window Mockup */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-[#192837]/10 shadow-2xl relative overflow-hidden">
          {/* Top Browser Bar */}
          <div className="flex items-center justify-between border-b border-[#192837]/10 pb-4 mb-8">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
              <span className="text-xs text-[#192837]/50 font-mono ml-3">https://acme-bank.com/signin</span>
            </div>

            <button
              onClick={demoStep === 3 ? resetDemo : startSimulation}
              disabled={isSimulating}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#7342E2] text-white text-xs font-semibold hover:brightness-110 transition-all cursor-pointer border-none"
            >
              {isSimulating ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  <span>Simulating...</span>
                </>
              ) : demoStep === 3 ? (
                <>
                  <RefreshCw size={14} />
                  <span>Replay Demo</span>
                </>
              ) : (
                <>
                  <Play size={14} />
                  <span>Simulate Login</span>
                </>
              )}
            </button>
          </div>

          {/* Interactive Web Form Container */}
          <div className="max-w-md mx-auto bg-[#F2F2EE] p-8 rounded-2xl border border-[#192837]/10 space-y-6 relative">
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-[#192837] text-white flex items-center justify-center mx-auto mb-3">
                <KeyRound size={24} />
              </div>
              <h4 className="text-lg font-bold text-[#192837]">ACME Financial Sign In</h4>
              <span className="text-xs text-[#192837]/60">Enter your credentials to continue</span>
            </div>

            {/* Email Input */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#192837]/70">Email Address</label>
              <input
                type="text"
                readOnly
                value={demoStep >= 3 ? 'alex.vance@company.io' : demoStep >= 1 ? 'alex.vance@company.io' : ''}
                placeholder="name@company.com"
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#192837]/15 text-sm font-mono text-[#192837]"
              />
            </div>

            {/* Password Input */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#192837]/70">Password</label>
              <input
                type="password"
                readOnly
                value={demoStep >= 3 ? 'ghp_9281aZ!kL9928' : ''}
                placeholder="••••••••••••••••"
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#192837]/15 text-sm font-mono text-[#192837]"
              />
            </div>

            {/* LOXEN Floating Overlay Popup (Appears in Step 1 & 2) */}
            <AnimatePresence>
              {demoStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute inset-x-6 top-24 bg-[#0B1020] text-white p-5 rounded-2xl border border-[#7342E2] shadow-2xl flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#7342E2] flex items-center justify-center text-white">
                      <ShieldCheck size={22} />
                    </div>
                    <div>
                      <span className="text-xs font-bold block text-white">LOXEN Detected Account</span>
                      <span className="text-[11px] text-[#8BE8C8] font-mono">alex.vance@company.io</span>
                    </div>
                  </div>
                  <span className="text-[10px] bg-[#7342E2]/30 text-[#A99BFF] px-2 py-1 rounded">1-Tap Fill</span>
                </motion.div>
              )}

              {demoStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute inset-x-6 top-24 bg-[#0B1020] text-white p-5 rounded-2xl border border-[#8BE8C8] shadow-2xl flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center animate-pulse">
                      <Fingerprint size={24} />
                    </div>
                    <div>
                      <span className="text-xs font-bold block text-white">Touch ID Verification</span>
                      <span className="text-[11px] text-emerald-400 font-mono">Verifying Master Key...</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Step 3 Success Banner */}
            {demoStep === 3 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl flex items-center gap-2 text-emerald-800 text-xs font-semibold"
              >
                <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                <span>LOXEN Autofill Complete! Authenticated & Logged In.</span>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
