import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KeyRound, FileText, CreditCard, Shield, UserCheck, Eye, EyeOff, CheckCircle2 } from 'lucide-react';

const VAULT_CATEGORIES = [
  { id: 'passwords', label: 'Passwords', count: '142 Items', icon: KeyRound },
  { id: 'notes', label: 'Secure Notes', count: '28 Items', icon: FileText },
  { id: 'payments', label: 'Payment Info', count: '6 Cards', icon: CreditCard },
  { id: 'identity', label: 'Identity & Passports', count: '4 Items', icon: UserCheck },
  { id: 'credentials', label: 'Private Keys', count: '12 Keys', icon: Shield },
];

const SAMPLE_ITEMS = [
  { title: 'Personal Google Workspace', sub: 'alex@aether-labs.io', tag: 'Password' },
  { title: 'Chase Sapphire Reserve', sub: '•••• •••• •••• 9921', tag: 'Payment' },
  { title: 'US Passport Credentials', sub: 'Doc #: Z9821827A', tag: 'Identity' },
  { title: 'SSH Private Server Key', sub: 'ed25519-sk ••••', tag: 'Private Key' },
];

const LIVE_FEEDS = [
  '✓ Password encrypted (0.02s)',
  '✓ Hardware device verified',
  '✓ Vault synchronized across 4 devices',
  '✓ Zero-knowledge master key validated',
  '✓ Zero breaches or exposures detected',
];

export function ImmersiveVaultSection() {
  const [activeTab, setActiveTab] = useState('passwords');
  const [showMasked, setShowMasked] = useState(false);
  const [feedIndex, setFeedIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFeedIndex((prev) => (prev + 1) % LIVE_FEEDS.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="product" className="w-full bg-[#0B1020] text-white py-28 md:py-40 px-5 sm:px-8 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7342E2]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto relative z-10">
        {/* Top Header & Status */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#8BE8C8]/10 text-[#8BE8C8] text-xs font-semibold border border-[#8BE8C8]/30 mb-6"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#8BE8C8] animate-pulse" />
            ● Vault Protected & Active
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontFamily: 'var(--font-heading)' }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold mb-6 tracking-tight leading-tight"
          >
            Your most important information. Behind one layer of protection.
          </motion.h2>
        </div>

        {/* Interactive 3D Product Vault Interface Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-[#11162A]/90 backdrop-blur-xl rounded-3xl border border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.6)] overflow-hidden"
        >
          {/* Vault Top Action Header Bar */}
          <div className="bg-[#0B1020]/80 px-6 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="text-xs text-white/50 font-mono ml-3">loxen://vault.local/encrypted</span>
            </div>
            <button
              onClick={() => setShowMasked(!showMasked)}
              className="flex items-center gap-2 text-xs text-[#A99BFF] hover:text-white transition-colors bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 cursor-pointer"
            >
              {showMasked ? <EyeOff size={14} /> : <Eye size={14} />}
              <span>{showMasked ? 'Mask Sensitive Data' : 'Reveal Preview Data'}</span>
            </button>
          </div>

          {/* Vault Body Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
            {/* Sidebar Navigation */}
            <div className="lg:col-span-4 bg-[#0B1020]/50 p-6 border-b lg:border-b-0 lg:border-r border-white/10 space-y-2">
              <span className="text-[10px] font-bold tracking-widest text-white/40 uppercase block mb-3 pl-2">
                Vault Categories
              </span>
              {VAULT_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const isSelected = activeTab === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveTab(cat.id)}
                    className={`w-full flex items-center justify-between p-3.5 rounded-xl text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#7342E2] text-white shadow-lg'
                        : 'text-white/70 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={18} />
                      <span className="text-sm font-medium">{cat.label}</span>
                    </div>
                    <span className="text-xs opacity-60 font-mono">{cat.count}</span>
                  </button>
                );
              })}
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-8 p-6 sm:p-8 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-bold text-white/80 uppercase tracking-wider">
                    {VAULT_CATEGORIES.find((c) => c.id === activeTab)?.label}
                  </h4>
                  <span className="text-xs text-[#8BE8C8] font-mono">
                    AES-256 Verified
                  </span>
                </div>

                {SAMPLE_ITEMS.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between hover:bg-white/10 transition-colors"
                  >
                    <div>
                      <h5 className="text-sm font-semibold text-white">{item.title}</h5>
                      <span className="text-xs text-white/60 font-mono">
                        {showMasked ? item.sub : '••••••••••••••••'}
                      </span>
                    </div>
                    <span className="text-[10px] font-bold tracking-wide uppercase px-2.5 py-1 rounded bg-[#7342E2]/20 text-[#A99BFF] border border-[#7342E2]/30">
                      {item.tag}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bottom Live Security Feed Indicator */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between text-xs text-white/50 font-mono gap-2">
                <div className="flex items-center gap-2 text-[#8BE8C8]">
                  <CheckCircle2 size={14} />
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={feedIndex}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.3 }}
                    >
                      {LIVE_FEEDS[feedIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span>LOXEN Security Engine v4.2</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
