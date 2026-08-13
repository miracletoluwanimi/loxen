import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Cpu, Fingerprint, ArrowRight } from 'lucide-react';

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: 'Zero-Knowledge Architecture',
    description: 'Your private information remains inaccessible to anyone who shouldn’t have access. Your master key never leaves your device.',
  },
  {
    icon: Cpu,
    title: 'End-to-End Encryption',
    description: 'Sensitive data is encrypted locally using authenticated AES-256 GCM before it travels over the network.',
  },
  {
    icon: Fingerprint,
    title: 'Biometric Protection',
    description: 'Use modern hardware authentication (Touch ID, Face ID, Secure Enclave) for ultra-fast, unbreachable access.',
  },
];

const STREAM_STEPS = ['PASSWORD', 'ENCRYPTING...', '██████████', 'LOXEN VAULT', 'PROTECTED ✓'];

export function SecuritySection() {
  const [streamIndex, setStreamIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStreamIndex((prev) => (prev + 1) % STREAM_STEPS.length);
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="security" className="w-full bg-[#0B1020] text-white py-24 md:py-36 px-5 sm:px-8 border-t border-white/10 relative">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs sm:text-sm font-semibold tracking-widest text-[#A99BFF] uppercase block mb-3"
          >
            SECURITY AT THE CORE
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontFamily: 'var(--font-heading)' }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold mb-6 tracking-tight"
          >
            Designed so your data stays yours.
          </motion.h2>
        </div>

        {/* Central Live Encryption Visualizer Stream */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-[#11162A] rounded-3xl p-6 sm:p-8 border border-white/10 mb-16 shadow-2xl text-center max-w-3xl mx-auto"
        >
          <span className="text-xs font-mono text-[#A99BFF] uppercase tracking-wider block mb-4">
            Live Encryption Stream Engine
          </span>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 font-mono text-xs sm:text-sm">
            {STREAM_STEPS.map((step, idx) => {
              const isActive = streamIndex === idx;
              return (
                <div key={step} className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1.5 rounded-lg border transition-all ${
                      isActive
                        ? 'bg-[#7342E2] text-white border-[#A99BFF] shadow-[0_0_20px_rgba(115,66,226,0.5)] font-bold scale-105'
                        : 'bg-white/5 text-white/40 border-white/10'
                    }`}
                  >
                    {step}
                  </span>
                  {idx < STREAM_STEPS.length - 1 && <ArrowRight size={14} className="text-white/30" />}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* 3 Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRINCIPLES.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-[#11162A] p-8 sm:p-10 rounded-3xl border border-white/10 flex flex-col justify-between hover:border-[#7342E2]/50 transition-colors"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[#7342E2]/20 border border-[#7342E2]/40 text-[#A99BFF] flex items-center justify-center mb-6">
                    <Icon size={28} />
                  </div>
                  <h3
                    style={{ fontFamily: 'var(--font-heading)' }}
                    className="text-xl sm:text-2xl font-bold mb-3"
                  >
                    {principle.title}
                  </h3>
                  <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
