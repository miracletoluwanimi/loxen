import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Fingerprint, RefreshCw, FileText, Check, Copy, Lock, Unlock } from 'lucide-react';

export function FeaturesSection() {
  // Feature 01 — Password Vault Hover Reveal
  const [isVaultHovered, setIsVaultHovered] = useState(false);

  // Feature 02 — Biometric Progress Scan
  const [bioProgress, setBioProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setBioProgress((prev) => (prev >= 100 ? 0 : prev + 25));
    }, 600);
    return () => clearInterval(timer);
  }, []);

  // Feature 03 — Password Generator
  const [passwordLength, setPasswordLength] = useState(16);
  const [generatedPassword, setGeneratedPassword] = useState('x7fK2!p9Q#vA7%tZ');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const sampleChars = 'x9#kL2!pW8$mQ4@vA7%tZ1&B3*eR5^yU8';

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const newPass = Array.from({ length: passwordLength })
        .map(() => sampleChars[Math.floor(Math.random() * sampleChars.length)])
        .join('');
      setGeneratedPassword(newPass);
      setIsGenerating(false);
    }, 250);
  };

  // Feature 04 — Secure Note Lock/Unlock State
  const [noteUnlocked, setNoteUnlocked] = useState(false);

  const copyPassword = () => {
    navigator.clipboard?.writeText(generatedPassword);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="features" className="w-full bg-[#F2F2EE] py-24 md:py-36 px-5 sm:px-8 border-t border-[#192837]/10">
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
            ONE VAULT. COMPLETE CONTROL.
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontFamily: 'var(--font-heading)' }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#192837] mb-6 tracking-tight"
          >
            Everything protected. Nothing complicated.
          </motion.h2>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Card 01 — Password Vault */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onMouseEnter={() => setIsVaultHovered(true)}
            onMouseLeave={() => setIsVaultHovered(false)}
            className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-[#192837]/10 shadow-sm flex flex-col justify-between hover:shadow-lg transition-all"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#7342E2]/10 flex items-center justify-center text-[#7342E2] mb-6">
                <Shield size={26} />
              </div>
              <span className="text-xs font-bold text-[#7342E2] tracking-wider uppercase mb-1 block">Feature 01</span>
              <h3
                style={{ fontFamily: 'var(--font-heading)' }}
                className="text-2xl sm:text-3xl font-bold text-[#192837] mb-3"
              >
                Password Vault
              </h3>
              <p className="text-base text-[#192837]/75 leading-relaxed max-w-lg mb-8">
                Store every password securely in one place and access it when you need it. Encrypted locally before syncing to your personal cloud.
              </p>
            </div>

            {/* Interactive Hover Reveal Box */}
            <div className="bg-[#0B1020] rounded-2xl p-5 border border-[#805CFF]/20 text-white font-mono text-sm space-y-3 shadow-inner">
              <div className="flex items-center justify-between text-xs text-[#8BE8C8] border-b border-white/10 pb-2">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#8BE8C8] animate-pulse" />
                  AES-256 Verified
                </span>
                <span className="text-white/40">{isVaultHovered ? 'Hover Unlocked' : 'Locked'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/60">github.com</span>
                <span className="tracking-widest text-[#8BE8C8]">
                  {isVaultHovered ? 'ghp_9281aZ!kL' : '••••••••••••••••'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/60">work-aws-root</span>
                <span className="tracking-widest text-[#8BE8C8]">
                  {isVaultHovered ? 'aws_sec_891$Q' : '••••••••••••••••'}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Card 02 — One-Tap Access */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 bg-white rounded-3xl p-8 sm:p-10 border border-[#192837]/10 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#7342E2]/10 flex items-center justify-center text-[#7342E2] mb-6">
                <Fingerprint size={26} />
              </div>
              <span className="text-xs font-bold text-[#7342E2] tracking-wider uppercase mb-1 block">Feature 02</span>
              <h3
                style={{ fontFamily: 'var(--font-heading)' }}
                className="text-2xl sm:text-3xl font-bold text-[#192837] mb-3"
              >
                One-Tap Access
              </h3>
              <p className="text-base text-[#192837]/75 leading-relaxed mb-8">
                Get to the accounts you need without remembering dozens of passwords. Instant autofill across web and mobile.
              </p>
            </div>

            {/* Interactive Biometric Scan Progress */}
            <div className="bg-[#F2F2EE] rounded-2xl p-6 flex items-center justify-center gap-4 text-center border border-[#192837]/10">
              <div className="relative w-14 h-14 rounded-full bg-[#7342E2] text-white flex items-center justify-center shadow-lg">
                <Fingerprint size={32} />
              </div>
              <div className="text-left">
                <span className="text-xs font-bold text-[#192837] block">Biometric Scan</span>
                <span className="text-xs font-semibold text-[#7342E2]">
                  {bioProgress < 100 ? `Progress: ${bioProgress}%` : 'Access Granted ✓'}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Card 03 — Interactive Password Generator */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 bg-white rounded-3xl p-8 sm:p-10 border border-[#192837]/10 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#7342E2]/10 flex items-center justify-center text-[#7342E2] mb-6">
                <RefreshCw size={26} />
              </div>
              <span className="text-xs font-bold text-[#7342E2] tracking-wider uppercase mb-1 block">Feature 03</span>
              <h3
                style={{ fontFamily: 'var(--font-heading)' }}
                className="text-2xl sm:text-3xl font-bold text-[#192837] mb-3"
              >
                Secure Generator
              </h3>
              <p className="text-base text-[#192837]/75 leading-relaxed mb-6">
                Create stronger passwords instantly with customizable entropy and length options.
              </p>
            </div>

            {/* Password Generator Widget */}
            <div className="bg-[#192837] text-white rounded-2xl p-5 border border-[#192837]/20 space-y-4">
              <div className="flex items-center justify-between bg-black/30 px-4 py-3 rounded-xl font-mono text-sm sm:text-base tracking-wider overflow-hidden">
                <span className="truncate text-[#8BE8C8]">
                  {isGenerating ? 'Generating...' : generatedPassword}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={handleGenerate}
                    className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-white shrink-0 cursor-pointer"
                    title="Generate new password"
                  >
                    <RefreshCw size={16} className={isGenerating ? 'animate-spin' : ''} />
                  </button>
                  <button
                    onClick={copyPassword}
                    className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-white shrink-0 cursor-pointer"
                    title="Copy password"
                  >
                    {copied ? <Check size={16} className="text-[#8BE8C8]" /> : <Copy size={16} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-white/70">
                <span>Strength: <strong className="text-[#8BE8C8]">Strong</strong></span>
                <input
                  type="range"
                  min="8"
                  max="24"
                  value={passwordLength}
                  onChange={(e) => {
                    setPasswordLength(Number(e.target.value));
                    handleGenerate();
                  }}
                  className="w-24 accent-[#7342E2] cursor-pointer"
                />
              </div>
            </div>
          </motion.div>

          {/* Card 04 — Secure Notes */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-[#192837]/10 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#7342E2]/10 flex items-center justify-center text-[#7342E2] mb-6">
                <FileText size={26} />
              </div>
              <span className="text-xs font-bold text-[#7342E2] tracking-wider uppercase mb-1 block">Feature 04</span>
              <h3
                style={{ fontFamily: 'var(--font-heading)' }}
                className="text-2xl sm:text-3xl font-bold text-[#192837] mb-3"
              >
                Secure Notes
              </h3>
              <p className="text-base text-[#192837]/75 leading-relaxed max-w-lg mb-8">
                Keep sensitive information protected alongside your credentials — recovery keys, PIN numbers, WiFi codes, and private documents.
              </p>
            </div>

            {/* Interactive Lock/Unlock Secure Note Toggle */}
            <div className="bg-[#F2F2EE] rounded-2xl p-5 border border-[#192837]/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#7342E2]/15 text-[#7342E2] flex items-center justify-center shrink-0">
                  <FileText size={20} />
                </div>
                <div className="text-left text-sm">
                  <span className="font-semibold text-[#192837] block">Crypto Wallet Seed Phrase</span>
                  <span className="text-xs text-[#192837]/60 font-mono block mt-0.5">
                    {noteUnlocked
                      ? '1. timber 2. quantum 3. shelter 4. horizon'
                      : '•••• •••• •••• •••• [Encrypted]'}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setNoteUnlocked(!noteUnlocked)}
                className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white border border-[#192837]/10 text-[#192837] hover:bg-black/5 transition-colors cursor-pointer shrink-0"
              >
                {noteUnlocked ? <Unlock size={14} className="text-[#7342E2]" /> : <Lock size={14} />}
                <span>{noteUnlocked ? 'Lock' : 'Unlock'}</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
