import { useState, useRef } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Lock, UserPlus, ArrowDownToLine, ShieldCheck } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    icon: UserPlus,
    title: 'Create your vault',
    description: 'Set up your secure LOXEN account in minutes with a single master passphrase.',
    stateLabel: 'VAULT INITIALIZED',
  },
  {
    step: '02',
    icon: ArrowDownToLine,
    title: 'Move everything in',
    description: 'Import or securely add your existing passwords, credit cards, and sensitive notes.',
    stateLabel: 'INGESTING CREDENTIALS',
  },
  {
    step: '03',
    icon: ShieldCheck,
    title: 'Stay protected',
    description: 'Access your information seamlessly and securely across all the devices you use every day.',
    stateLabel: 'VAULT SECURED',
  },
];

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  // Bind scroll progress
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start center', 'end center'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.35) {
      setActiveStep(0);
    } else if (latest < 0.7) {
      setActiveStep(1);
    } else {
      setActiveStep(2);
    }
  });

  return (
    <section ref={sectionRef} className="w-full bg-white py-24 md:py-36 px-5 sm:px-8 border-t border-[#192837]/10">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs sm:text-sm font-semibold tracking-widest text-[#7342E2] uppercase block mb-3"
          >
            SIMPLE BY DESIGN
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontFamily: 'var(--font-heading)' }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#192837] mb-6 tracking-tight"
          >
            Security without the friction.
          </motion.h2>
        </div>

        {/* 3 Step Interactive Process Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Interactive Step List */}
          <div className="lg:col-span-6 space-y-4">
            {STEPS.map((item, index) => {
              const Icon = item.icon;
              const isActive = activeStep === index;
              return (
                <motion.div
                  key={item.step}
                  onClick={() => setActiveStep(index)}
                  className={`p-6 sm:p-8 rounded-3xl cursor-pointer transition-all border ${
                    isActive
                      ? 'bg-[#F2F2EE] border-[#7342E2] shadow-md'
                      : 'bg-white border-[#192837]/10 hover:border-[#192837]/25'
                  }`}
                >
                  <div className="flex items-start gap-5">
                    <span
                      style={{ fontFamily: 'var(--font-heading)' }}
                      className={`text-2xl font-bold ${
                        isActive ? 'text-[#7342E2]' : 'text-[#192837]/30'
                      }`}
                    >
                      {item.step}
                    </span>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <Icon size={20} className={isActive ? 'text-[#7342E2]' : 'text-[#192837]'} />
                        <h3
                          style={{ fontFamily: 'var(--font-heading)' }}
                          className="text-xl sm:text-2xl font-bold text-[#192837]"
                        >
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-sm sm:text-base text-[#192837]/75 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Dynamic Vault Mechanism Visual */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="w-full max-w-md bg-[#0B1020] rounded-3xl p-8 text-white border border-[#805CFF]/30 shadow-2xl relative overflow-hidden min-h-[380px] flex flex-col justify-between">
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 text-xs">
                <span className="text-[#A99BFF] font-mono">LOXEN VAULT MECHANISM</span>
                <span className="text-[#8BE8C8] font-bold">STATE: {STEPS[activeStep].stateLabel}</span>
              </div>

              {/* Dynamic Vault Door Animation */}
              <div className="my-8 flex flex-col items-center justify-center relative">
                <motion.div
                  key={activeStep}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="w-32 h-32 rounded-3xl bg-[#7342E2]/20 border-2 border-[#7342E2] flex items-center justify-center text-[#A99BFF] shadow-[0_0_50px_rgba(115,66,226,0.4)]"
                >
                  <Lock size={56} className={activeStep === 2 ? 'text-[#8BE8C8]' : 'text-[#A99BFF]'} />
                </motion.div>

                <p className="mt-6 text-sm font-medium text-white/80 text-center">
                  {activeStep === 0 && 'Step 1: Vault Opened with Master Key'}
                  {activeStep === 1 && 'Step 2: Credentials Moving Into Encryption Chamber'}
                  {activeStep === 2 && 'Step 3: Vault Fully Locked & Synced Across All Devices'}
                </p>
              </div>

              {/* Bottom Step Dots */}
              <div className="flex justify-center gap-2 pt-2">
                {[0, 1, 2].map((idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveStep(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      activeStep === idx ? 'w-8 bg-[#7342E2]' : 'w-2 bg-white/20'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
