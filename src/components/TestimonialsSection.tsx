import { motion } from 'framer-motion';

const REVIEWS = [
  {
    quote:
      'LOXEN replaced three different tools for our team. The zero-knowledge architecture gave our security team complete confidence, and the biometric unlock makes it effortless.',
    name: 'Elena Rostova',
    role: 'Head of Infrastructure, Veloce Labs',
    avatar: 'ER',
  },
  {
    quote:
      'I used to dread updating passwords across dozens of personal and financial accounts. With LOXEN’s single-tap sync, I don’t even think about it anymore.',
    name: 'Marcus Vance',
    role: 'Principal Architect & Founder',
    avatar: 'MV',
  },
  {
    quote:
      'Clean, fast, and unpretentious. LOXEN delivers serious end-to-end security without making every interaction feel like a bureaucratic headache.',
    name: 'Dr. Sarah Lin',
    role: 'Cybersecurity Researcher',
    avatar: 'SL',
  },
];

export function TestimonialsSection() {
  return (
    <section className="w-full bg-white py-24 md:py-36 px-5 sm:px-8 border-t border-[#192837]/10">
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
            TRUSTED BY PEOPLE WHO VALUE THEIR PRIVACY
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontFamily: 'var(--font-heading)' }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#192837] mb-6 tracking-tight"
          >
            Peace of mind should feel this simple.
          </motion.h2>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((rev, index) => (
            <motion.div
              key={rev.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-[#F2F2EE] p-8 sm:p-10 rounded-3xl border border-[#192837]/10 flex flex-col justify-between"
            >
              <p className="text-base text-[#192837]/80 leading-relaxed mb-8 italic">
                "{rev.quote}"
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-[#192837]/10">
                <div className="w-11 h-11 rounded-full bg-[#7342E2] text-white text-sm font-bold flex items-center justify-center shrink-0">
                  {rev.avatar}
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#192837]">{rev.name}</h4>
                  <span className="text-xs text-[#192837]/60 block">{rev.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
