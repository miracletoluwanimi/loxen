import { motion } from 'framer-motion';
import { Lock, ArrowRight, ShieldCheck } from 'lucide-react';

export function FinalCtaSection() {
  return (
    <section className="w-full bg-[#0B1020] text-white py-28 md:py-40 px-5 sm:px-8 relative overflow-hidden text-center border-t border-white/10">
      {/* Glow Ambient background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#7342E2]/20 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Animated Vault Symbol */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-[#7342E2]/20 border-2 border-[#7342E2] flex items-center justify-center text-[#A99BFF] mx-auto mb-8 shadow-[0_0_60px_rgba(115,66,226,0.4)]"
        >
          <Lock size={48} className="text-[#8BE8C8]" />
        </motion.div>

        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8BE8C8]/10 text-[#8BE8C8] text-xs font-semibold border border-[#8BE8C8]/30 mb-8"
        >
          <ShieldCheck size={16} />
          <span>● VAULT SECURED</span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ fontFamily: 'var(--font-heading)' }}
          className="text-4xl sm:text-6xl md:text-7xl font-bold mb-6 tracking-tight leading-tight"
        >
          Put your digital life behind a stronger lock.
        </motion.h2>

        {/* Supporting Copy */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-base sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Secure your passwords, protect your information, and take control of your digital life.
        </motion.p>

        {/* Primary CTA & Microcopy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col items-center gap-3"
        >
          <motion.button
            whileHover={{ scale: 1.04, filter: 'brightness(1.1)' }}
            whileTap={{ scale: 0.96 }}
            style={{ backgroundColor: '#7342E2' }}
            className="text-white rounded-full px-8 sm:px-10 py-4 sm:py-5 text-base sm:text-lg font-semibold flex items-center gap-3 shadow-[0_4px_30px_rgba(115,66,226,0.5)] cursor-pointer border-none outline-none"
          >
            <span>Create Your Free Vault</span>
            <ArrowRight size={20} />
          </motion.button>
          <span className="text-xs text-white/60">Start free. Upgrade when you're ready.</span>
        </motion.div>
      </div>
    </section>
  );
}
