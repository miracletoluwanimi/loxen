import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    question: 'How secure is LOXEN?',
    answer:
      'LOXEN employs authenticated AES-256 GCM encryption at the local device level before any data is stored or synchronized. Your master passphrase is never transmitted to our servers.',
  },
  {
    question: 'Can LOXEN see my passwords?',
    answer:
      'No. LOXEN operates under a strict Zero-Knowledge architecture. Because encryption keys are derived exclusively on your local device, even our engineers and servers cannot access your credentials.',
  },
  {
    question: 'Can I use LOXEN on multiple devices?',
    answer:
      'Yes! LOXEN seamlessly synchronizes your encrypted vault across macOS, Windows, iOS, Android, and major web browsers in real time.',
  },
  {
    question: 'Can I import passwords from another password manager?',
    answer:
      'Absolutely. LOXEN provides 1-click import tools for 1Password, Bitwarden, LastPass, Dashlane, Apple Keychain, and standard CSV exports.',
  },
  {
    question: 'What happens if I lose access to my device?',
    answer:
      'Because your vault is synced securely via your LOXEN cloud account, you can simply authenticate on a new device with your master passphrase to restore your entire vault instantly.',
  },
  {
    question: 'Can I cancel my subscription?',
    answer:
      'Yes, you can cancel or downgrade your subscription at any time from your account settings with no hidden fees or lock-ins.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="resources" className="w-full bg-white py-24 md:py-36 px-5 sm:px-8 border-t border-[#192837]/10">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 sm:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs sm:text-sm font-semibold tracking-widest text-[#7342E2] uppercase block mb-3"
          >
            FREQUENTLY ASKED QUESTIONS
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontFamily: 'var(--font-heading)' }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#192837] mb-6 tracking-tight"
          >
            Everything you need to know.
          </motion.h2>
        </div>

        {/* Accordion Items */}
        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="bg-[#F2F2EE] rounded-2xl border border-[#192837]/10 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-6 sm:p-7 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <h3
                    style={{ fontFamily: 'var(--font-heading)' }}
                    className="text-lg sm:text-xl font-bold text-[#192837]"
                  >
                    {faq.question}
                  </h3>
                  <div
                    className={`w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#192837] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-[#7342E2] text-white' : ''
                    }`}
                  >
                    <ChevronDown size={18} />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="px-6 sm:px-7 pb-6 pt-1 text-sm sm:text-base text-[#192837]/80 leading-relaxed border-t border-[#192837]/5">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
