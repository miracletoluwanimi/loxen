import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Fingerprint, Cloud, KeyRound, Check, RefreshCw } from 'lucide-react';

export function TrustSection() {
  // Biometric animation state
  const [bioStep, setBioStep] = useState<'SCAN' | 'VERIFY' | 'GRANTED'>('SCAN');

  // Encryption stream simulation state
  const [encState, setEncState] = useState<'PLAIN' | 'ENCRYPTING' | 'CIPHER'>('PLAIN');

  // Biometric loop
  useEffect(() => {
    const timer = setInterval(() => {
      setBioStep((prev) => (prev === 'SCAN' ? 'VERIFY' : prev === 'VERIFY' ? 'GRANTED' : 'SCAN'));
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  // Encryption loop
  useEffect(() => {
    const timer = setInterval(() => {
      setEncState((prev) => (prev === 'PLAIN' ? 'ENCRYPTING' : prev === 'ENCRYPTING' ? 'CIPHER' : 'PLAIN'));
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full bg-[#F2F2EE] py-20 md:py-28 px-5 sm:px-8 border-t border-b border-[#192837]/10">
      <div className="max-w-[1280px] mx-auto text-center">
        {/* Eyebrow */}
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs sm:text-sm font-semibold tracking-widest text-[#7342E2] uppercase block mb-3"
        >
          BUILT FOR THE THINGS YOU CAN'T AFFORD TO LOSE
        </motion.span>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ fontFamily: 'var(--font-heading)' }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#192837] mb-12 sm:mb-16 tracking-tight max-w-3xl mx-auto"
        >
          Security you can feel. Simplicity you can use.
        </motion.h2>

        {/* Interactive Trust Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8">
          {/* Module 1: End-to-End Encryption */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white p-6 sm:p-7 rounded-2xl border border-[#192837]/10 shadow-sm hover:shadow-md hover:border-[#7342E2]/30 transition-all text-left flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#7342E2]/10 flex items-center justify-center text-[#7342E2] mb-5">
                <Lock size={24} />
              </div>
              <h3 className="text-lg font-semibold text-[#192837] mb-2 leading-snug">
                End-to-End Encryption
              </h3>
              <p className="text-sm text-[#192837]/70 leading-relaxed mb-6">
                AES-256 bit encryption seals your vault before it leaves your device.
              </p>
            </div>

            {/* Interactive Data Stream Display */}
            <div className="bg-[#0B1020] text-white p-3 rounded-xl font-mono text-[11px] flex items-center justify-between border border-white/10">
              <span className="text-white/60">STATUS:</span>
              <span className="text-[#8BE8C8] font-bold">
                {encState === 'PLAIN' && 'mYpAsSwOrD!'}
                {encState === 'ENCRYPTING' && 'ENCRYPTING...'}
                {encState === 'CIPHER' && '████████████'}
              </span>
            </div>
          </motion.div>

          {/* Module 2: Zero-Knowledge Architecture */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white p-6 sm:p-7 rounded-2xl border border-[#192837]/10 shadow-sm hover:shadow-md hover:border-[#7342E2]/30 transition-all text-left flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#7342E2]/10 flex items-center justify-center text-[#7342E2] mb-5">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-lg font-semibold text-[#192837] mb-2 leading-snug">
                Zero-Knowledge Architecture
              </h3>
              <p className="text-sm text-[#192837]/70 leading-relaxed mb-6">
                Only you possess the master key. Even LOXEN cannot read your data.
              </p>
            </div>

            {/* Master Key Badge */}
            <div className="bg-[#7342E2]/10 border border-[#7342E2]/20 p-3 rounded-xl text-[11px] font-semibold text-[#7342E2] flex items-center gap-2">
              <KeyRound size={14} />
              <span>Only user holds key</span>
            </div>
          </motion.div>

          {/* Module 3: Biometric Touch Access */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white p-6 sm:p-7 rounded-2xl border border-[#192837]/10 shadow-sm hover:shadow-md hover:border-[#7342E2]/30 transition-all text-left flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#7342E2]/10 flex items-center justify-center text-[#7342E2] mb-5">
                <Fingerprint size={24} className="animate-pulse" />
              </div>
              <h3 className="text-lg font-semibold text-[#192837] mb-2 leading-snug">
                Biometric Access
              </h3>
              <p className="text-sm text-[#192837]/70 leading-relaxed mb-6">
                Instant vault unlock with Touch ID, Face ID, or Windows Hello.
              </p>
            </div>

            {/* Live Scan State Badge */}
            <div className="bg-[#F2F2EE] border border-[#192837]/10 p-3 rounded-xl text-[11px] font-bold text-[#192837] flex items-center justify-between">
              <span>FINGERPRINT</span>
              <span className="text-[#7342E2]">
                {bioStep === 'SCAN' && 'SCANNING...'}
                {bioStep === 'VERIFY' && 'VERIFYING...'}
                {bioStep === 'GRANTED' && 'GRANTED ✓'}
              </span>
            </div>
          </motion.div>

          {/* Module 4: Secure Cloud Sync */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white p-6 sm:p-7 rounded-2xl border border-[#192837]/10 shadow-sm hover:shadow-md hover:border-[#7342E2]/30 transition-all text-left flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#7342E2]/10 flex items-center justify-center text-[#7342E2] mb-5">
                <Cloud size={24} />
              </div>
              <h3 className="text-lg font-semibold text-[#192837] mb-2 leading-snug">
                Secure Cloud Sync
              </h3>
              <p className="text-sm text-[#192837]/70 leading-relaxed mb-6">
                Real-time encrypted synchronization across all your active devices.
              </p>
            </div>

            {/* Cloud Sync State */}
            <div className="bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl text-[11px] font-semibold text-emerald-700 flex items-center justify-between">
              <span>DESKTOP ⇄ MOBILE</span>
              <RefreshCw size={12} className="animate-spin text-emerald-600" />
            </div>
          </motion.div>

          {/* Module 5: Modern Security Standards */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white p-6 sm:p-7 rounded-2xl border border-[#192837]/10 shadow-sm hover:shadow-md hover:border-[#7342E2]/30 transition-all text-left flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#7342E2]/10 flex items-center justify-center text-[#7342E2] mb-5">
                <KeyRound size={24} />
              </div>
              <h3 className="text-lg font-semibold text-[#192837] mb-2 leading-snug">
                Modern Standards
              </h3>
              <p className="text-sm text-[#192837]/70 leading-relaxed mb-6">
                Audited regularly against strict international cryptography benchmarks.
              </p>
            </div>

            {/* Verified Security Audit Badge */}
            <div className="bg-blue-500/10 border border-blue-500/20 p-3 rounded-xl text-[11px] font-semibold text-blue-700 flex items-center gap-1.5">
              <Check size={14} />
              <span>SOC2 & ISO 27001 Audited</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
