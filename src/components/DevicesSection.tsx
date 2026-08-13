import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Laptop, Tablet, Smartphone, RefreshCw } from 'lucide-react';

const DEVICES = [
  { id: 'desktop', name: 'Desktop App', platform: 'macOS & Windows', icon: Monitor, status: 'Vault Updated' },
  { id: 'extension', name: 'Browser Extension', platform: 'Chrome & Safari', icon: Laptop, status: 'Autofill Active' },
  { id: 'tablet', name: 'Tablet Edition', platform: 'iPadOS & Android', icon: Tablet, status: '12 Credentials Available' },
  { id: 'mobile', name: 'Mobile Companion', platform: 'iOS & Android', icon: Smartphone, status: 'Vault Synced ✓' },
];

export function DevicesSection() {
  const [activeDeviceIdx, setActiveDeviceIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveDeviceIdx((prev) => (prev + 1) % DEVICES.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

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
            SECURITY WITHOUT BORDERS
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontFamily: 'var(--font-heading)' }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#192837] mb-6 tracking-tight"
          >
            Your vault follows you.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-[#192837]/75 leading-relaxed"
          >
            Secure access wherever your day takes you — without compromising the protection behind it.
          </motion.p>
        </div>

        {/* Connected Cross-Device Data Packet Sequence */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative">
          {DEVICES.map((dev, index) => {
            const Icon = dev.icon;
            const isActive = activeDeviceIdx === index;
            return (
              <motion.div
                key={dev.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`p-8 rounded-3xl border transition-all flex flex-col justify-between ${
                  isActive
                    ? 'bg-[#0B1020] text-white border-[#7342E2] shadow-2xl scale-105 z-10'
                    : 'bg-[#F2F2EE] text-[#192837] border-[#192837]/10'
                }`}
              >
                <div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${
                    isActive ? 'bg-[#7342E2] text-white' : 'bg-[#7342E2]/15 text-[#7342E2]'
                  }`}>
                    <Icon size={24} />
                  </div>
                  <h3
                    style={{ fontFamily: 'var(--font-heading)' }}
                    className="text-xl font-bold mb-1"
                  >
                    {dev.name}
                  </h3>
                  <span className={`text-xs block mb-6 ${isActive ? 'text-white/60' : 'text-[#192837]/60'}`}>
                    {dev.platform}
                  </span>
                </div>

                <div className={`flex items-center gap-2 text-xs font-semibold py-2 px-3 rounded-xl border ${
                  isActive
                    ? 'bg-[#8BE8C8]/10 text-[#8BE8C8] border-[#8BE8C8]/30'
                    : 'bg-white/80 text-[#7342E2] border-[#192837]/5'
                }`}>
                  <RefreshCw size={14} className={isActive ? 'animate-spin' : ''} />
                  <span>{dev.status}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
