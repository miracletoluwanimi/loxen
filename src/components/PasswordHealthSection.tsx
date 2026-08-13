import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, CheckCircle2, ShieldAlert, ArrowRight, X, Check } from 'lucide-react';

const CATEGORIES = [
  { label: 'Strong Passwords', value: '47 Accounts', status: 'optimal', percent: '83%' },
  { label: 'Recently Updated', value: '18 Accounts', status: 'optimal', percent: '32%' },
  { label: 'Reused Passwords', value: '3 Accounts', status: 'warning', percent: '5%' },
  { label: 'Weak Passwords', value: '1 Account', status: 'warning', percent: '2%' },
  { label: 'Exposed Credentials', value: '0 Breaches', status: 'optimal', percent: '0%' },
];

export function PasswordHealthSection() {
  const [score, setScore] = useState(0);
  const [showFixModal, setShowFixModal] = useState(false);
  const [issuesFixed, setIssuesFixed] = useState(false);

  // Animated score counter 0 to 94
  useEffect(() => {
    let start = 0;
    const target = 94;
    const timer = setInterval(() => {
      start += 2;
      if (start >= target) {
        setScore(target);
        clearInterval(timer);
      } else {
        setScore(start);
      }
    }, 30);
    return () => clearInterval(timer);
  }, []);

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
            STAY AHEAD OF RISK
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontFamily: 'var(--font-heading)' }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#192837] mb-6 tracking-tight"
          >
            Know what's protected. Know what needs attention.
          </motion.h2>
        </div>

        {/* Security Health Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-3xl p-6 sm:p-10 border border-[#192837]/10 shadow-xl max-w-4xl mx-auto relative"
        >
          {/* Top Score Bar */}
          <div className="flex flex-wrap items-center justify-between gap-6 pb-8 border-b border-[#192837]/10">
            <div className="flex items-center gap-6">
              {/* Circular Gauge Representation */}
              <div className="relative w-24 h-24 rounded-full bg-[#7342E2]/10 flex items-center justify-center border-4 border-[#7342E2]">
                <span
                  style={{ fontFamily: 'var(--font-heading)' }}
                  className="text-2xl font-bold text-[#192837]"
                >
                  {issuesFixed ? 100 : score}
                </span>
                <span className="text-[10px] text-[#192837]/50 absolute bottom-3">/ 100</span>
              </div>
              <div>
                <span className="text-xs font-bold text-[#7342E2] tracking-wider uppercase block mb-1">
                  Overall Health Score
                </span>
                <h3
                  style={{ fontFamily: 'var(--font-heading)' }}
                  className="text-2xl font-bold text-[#192837]"
                >
                  {issuesFixed ? 'Flawless Security' : 'Excellent Protection'}
                </h3>
                <span className="text-xs text-[#192837]/60">Monitored continuously</span>
              </div>
            </div>

            {/* Alert Box */}
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex items-center gap-3 text-amber-800">
              <AlertTriangle size={24} className="shrink-0 text-amber-600" />
              <div>
                <span className="text-xs font-bold block">
                  {issuesFixed ? '0 issues remaining' : '4 accounts need attention'}
                </span>
                <span className="text-xs opacity-80">
                  {issuesFixed ? 'All passwords upgraded to high entropy' : '3 reused passwords, 1 weak password'}
                </span>
              </div>
            </div>
          </div>

          {/* Categories Grid */}
          <div className="py-8 space-y-4">
            {CATEGORIES.map((cat) => (
              <div
                key={cat.label}
                className="flex items-center justify-between p-3.5 rounded-xl bg-[#F2F2EE]/60 border border-[#192837]/5"
              >
                <div className="flex items-center gap-3">
                  {cat.status === 'optimal' || issuesFixed ? (
                    <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                  ) : (
                    <ShieldAlert size={18} className="text-amber-600 shrink-0" />
                  )}
                  <span className="text-sm font-semibold text-[#192837]">{cat.label}</span>
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <span className="font-mono text-[#192837]/70">
                    {issuesFixed && cat.status === 'warning' ? '0 Accounts' : cat.value}
                  </span>
                  <span className="font-bold text-[#7342E2] bg-[#7342E2]/10 px-2 py-0.5 rounded">
                    {cat.percent}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Action Footer */}
          <div className="pt-6 border-t border-[#192837]/10 flex justify-end">
            <button
              onClick={() => setShowFixModal(true)}
              style={{ backgroundColor: '#7342E2' }}
              className="text-white rounded-full px-6 py-3 text-sm font-semibold hover:brightness-110 transition-all flex items-center gap-2 cursor-pointer border-none"
            >
              <span>{issuesFixed ? 'All Issues Resolved ✓' : 'Fix 4 Issues →'}</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Quick Issue Fixer Modal */}
          <AnimatePresence>
            {showFixModal && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute inset-x-6 top-16 bg-[#0B1020] text-white p-6 sm:p-8 rounded-3xl border border-[#7342E2] shadow-2xl z-30"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                  <h4 className="text-lg font-bold">LOXEN Auto-Fix Assistant</h4>
                  <button
                    onClick={() => setShowFixModal(false)}
                    className="p-1 hover:bg-white/10 rounded-full cursor-pointer text-white"
                  >
                    <X size={20} />
                  </button>
                </div>

                <p className="text-sm text-white/70 mb-6">
                  LOXEN can automatically generate 4 new AES-256 passwords for your flagged accounts and sync them safely.
                </p>

                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => setShowFixModal(false)}
                    className="px-4 py-2 rounded-full bg-white/10 text-white text-xs font-semibold hover:bg-white/20 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      setIssuesFixed(true);
                      setShowFixModal(false);
                    }}
                    className="px-5 py-2 rounded-full bg-[#7342E2] text-white text-xs font-semibold hover:brightness-110 flex items-center gap-1.5 cursor-pointer border-none"
                  >
                    <Check size={14} />
                    <span>Auto-Fix All 4 Passwords</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
