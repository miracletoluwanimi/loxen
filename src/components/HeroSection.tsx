import { motion } from 'framer-motion';
import { ArrowRightCircle } from 'lucide-react';
import { Navbar } from './Navbar';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function HeroSection() {
  return (
    <section
      style={{
        fontFamily: 'var(--font-body)',
        color: 'var(--color-text)',
      }}
      className="relative w-full min-h-screen overflow-hidden flex flex-col justify-between"
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260518_003132_8b7edcb6-c64d-4a52-a9ca-879942e122ad.mp4"
      />

      {/* Navigation */}
      <Navbar />

      {/* Hero Main Content */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8 pt-[clamp(40px,8vw,72px)] pb-24 my-auto">
        <div className="max-w-[560px]">
          {/* Headline */}
          <motion.h1
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.65rem, 5vw, 3rem)',
              lineHeight: 1.05,
              letterSpacing: '-0.01em',
              color: '#192837',
              marginBottom: '24px',
            }}
            className="font-bold tracking-tight"
          >
            Lock Down Your Digital Life.
          </motion.h1>

          {/* Supporting Copy */}
          <motion.p
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)',
              lineHeight: 1.65,
              opacity: 0.8,
              maxWidth: '560px',
              color: '#192837',
              marginBottom: '32px',
            }}
          >
            LOXEN keeps your passwords, private credentials, and sensitive information protected in one secure vault — so everything important stays protected and instantly within reach.
          </motion.p>

          {/* CTA & Microcopy Container */}
          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start gap-3"
          >
            <motion.button
              whileHover={{ scale: 1.04, filter: 'brightness(1.1)' }}
              whileTap={{ scale: 0.96 }}
              style={{
                backgroundColor: '#7342E2',
                color: '#ffffff',
                borderRadius: '50px',
                padding: '17px 24px',
                fontFamily: 'var(--font-body)',
                fontWeight: 600,
                fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                boxShadow: '0 4px 24px rgba(115, 66, 226, 0.28)',
                minWidth: '210px',
              }}
              className="flex items-center justify-between gap-8 cursor-pointer border-none outline-none select-none"
            >
              <span>Get Started Free</span>
              <ArrowRightCircle size={20} className="text-white shrink-0" />
            </motion.button>

            <span className="text-xs font-medium text-[#192837]/60 pl-2">
              No credit card required
            </span>
          </motion.div>
        </div>
      </div>

      {/* Decorative spacing element to ensure balanced vertical positioning */}
      <div className="h-6" />
    </section>
  );
}
