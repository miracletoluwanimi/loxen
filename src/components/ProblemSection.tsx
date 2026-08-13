import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, CreditCard, Mail, Share2, FileText, Lock } from 'lucide-react';

const CARDS = [
  { id: 'work', label: 'Work Account', email: 'alex@company.com', icon: Briefcase, color: 'bg-blue-500/10 text-blue-600', initialX: -260, initialY: -120, initialRotate: -12 },
  { id: 'banking', label: 'Primary Banking', email: 'vault-auth-92@bank.com', icon: CreditCard, color: 'bg-emerald-500/10 text-emerald-600', initialX: 260, initialY: -100, initialRotate: 10 },
  { id: 'email', label: 'Personal Mail', email: 'alex.m@domain.io', icon: Mail, color: 'bg-purple-500/10 text-purple-600', initialX: -220, initialY: 100, initialRotate: -6 },
  { id: 'social', label: 'Social & Identity', email: '@alexm_official', icon: Share2, color: 'bg-pink-500/10 text-pink-600', initialX: 220, initialY: 120, initialRotate: 14 },
  { id: 'notes', label: 'Encrypted Recovery Key', email: '••••-••••-8821', icon: FileText, color: 'bg-amber-500/10 text-amber-600', initialX: 0, initialY: 160, initialRotate: -4 },
];

export function ProblemSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Bind scroll progress within this section container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Transform scroll progress to card convergence scale & opacity
  const convergence = useTransform(scrollYProgress, [0.1, 0.45, 0.75, 0.9], [1, 0.5, 0.1, 0]);
  const vaultScale = useTransform(scrollYProgress, [0.25, 0.5, 0.85], [0.8, 1, 1.05]);
  const vaultOpacity = useTransform(scrollYProgress, [0.15, 0.35], [0, 1]);
  const badgeOpacity = useTransform(scrollYProgress, [0.55, 0.75], [0, 1]);

  return (
    <section
      ref={containerRef}
      className="w-full bg-white py-24 md:py-40 px-5 sm:px-8 relative overflow-hidden min-h-[110vh]"
    >
      <div className="max-w-[1280px] mx-auto sticky top-24">
        {/* Header Content */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs sm:text-sm font-semibold tracking-widest text-[#7342E2] uppercase block mb-3"
          >
            YOUR DIGITAL LIFE IS EVERYWHERE
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontFamily: 'var(--font-heading)' }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#192837] mb-6 tracking-tight"
          >
            Your passwords shouldn't be.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-[#192837]/75 leading-relaxed"
          >
            Work accounts. Banking. Social apps. Private documents. Every account adds another password to remember — and another opportunity for your information to fall into the wrong hands.
          </motion.p>
        </div>

        {/* Scroll-linked Card Convergence Stage */}
        <div className="relative min-h-[440px] sm:min-h-[500px] flex items-center justify-center">
          {/* Central LOXEN Vault Container */}
          <motion.div
            style={{ scale: vaultScale, opacity: vaultOpacity }}
            className="relative z-10 w-64 h-64 sm:w-80 sm:h-80 rounded-3xl bg-[#0B1020] p-6 sm:p-8 shadow-2xl flex flex-col items-center justify-center text-center border border-[#805CFF]/30"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#7342E2]/20 border border-[#7342E2]/40 flex items-center justify-center text-[#A99BFF] mb-4 shadow-[0_0_40px_rgba(115,66,226,0.4)]">
              <Lock size={36} />
            </div>
            <h4
              style={{ fontFamily: 'var(--font-heading)' }}
              className="text-white text-xl sm:text-2xl font-bold mb-2 tracking-wide"
            >
              LOXEN VAULT
            </h4>

            {/* Scroll-triggered Vault Secured Badge */}
            <motion.div style={{ opacity: badgeOpacity }}>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#8BE8C8]/10 text-[#8BE8C8] text-xs font-semibold border border-[#8BE8C8]/30">
                <span className="w-2 h-2 rounded-full bg-[#8BE8C8] animate-pulse" />
                5 Items Protected
              </span>
            </motion.div>
          </motion.div>

          {/* Converging Floating Cards */}
          {CARDS.map((card) => {
            const Icon = card.icon;

            // Compute dynamic X and Y coordinates based on scroll convergence transform
            const xVal = useTransform(convergence, (c) => card.initialX * c);
            const yVal = useTransform(convergence, (c) => card.initialY * c);
            const rotVal = useTransform(convergence, (c) => card.initialRotate * c);
            const cardOpacity = useTransform(convergence, (c) => Math.max(0, c));

            return (
              <motion.div
                key={card.id}
                style={{
                  x: xVal,
                  y: yVal,
                  rotate: rotVal,
                  opacity: cardOpacity,
                }}
                className="absolute z-20 w-64 sm:w-72 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-[#192837]/10 shadow-2xl hidden sm:flex items-center gap-3.5"
              >
                <div className={`w-10 h-10 rounded-xl ${card.color} flex items-center justify-center shrink-0`}>
                  <Icon size={20} />
                </div>
                <div className="overflow-hidden text-left">
                  <h5 className="text-sm font-semibold text-[#192837] truncate">{card.label}</h5>
                  <p className="text-xs text-[#192837]/60 truncate font-mono">{card.email}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
