import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { LoxenLogo } from './LoxenLogo';

const NAV_LINKS = ['Product', 'Security', 'Features', 'Pricing', 'Resources'];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="relative z-20 w-full">
      <nav className="max-w-[1280px] mx-auto px-5 sm:px-8 py-4 sm:py-5 flex items-center justify-between">
        {/* Left: Brand Logo */}
        <a href="#" className="cursor-pointer">
          <LoxenLogo />
        </a>

        {/* Center: Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium text-[#192837] hover:opacity-75 transition-opacity"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Right: Desktop Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button
            style={{ backgroundColor: '#7342E2' }}
            className="text-white rounded-full px-5 py-2.5 text-sm font-medium hover:brightness-110 transition-all cursor-pointer border-none outline-none"
          >
            Get Started
          </button>
          <button
            style={{ backgroundColor: '#F2F2EE' }}
            className="text-[#192837] rounded-full px-5 py-2.5 text-sm font-medium hover:bg-[#e6e6e0] transition-colors cursor-pointer border-none outline-none"
          >
            Sign In
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Menu"
          className="md:hidden text-[#192837] p-2 focus:outline-none cursor-pointer rounded-lg hover:bg-black/5 transition-colors"
        >
          {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile Menu Sheet */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-40 bg-[#192837]/35 backdrop-blur-[4px]"
            />

            {/* Slide-in Sheet */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{
                backgroundColor: '#CFC8C5',
                boxShadow: '-12px 0 48px rgba(25, 40, 55, 0.18)',
                width: 'min(88vw, 360px)',
                height: '100dvh',
              }}
              className="fixed right-0 top-0 z-50 flex flex-col justify-between p-6 sm:p-8"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between">
                  <LoxenLogo />
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    aria-label="Close menu"
                    className="p-1.5 text-[#192837] hover:opacity-75 transition-opacity cursor-pointer rounded-full"
                  >
                    <X size={24} />
                  </button>
                </div>

                {/* 1px Divider */}
                <div className="w-full h-[1px] bg-[#192837]/15 my-6" />

                {/* Staggered Nav Links */}
                <nav className="flex flex-col gap-4">
                  {NAV_LINKS.map((link, i) => (
                    <motion.a
                      key={link}
                      href={`#${link.toLowerCase()}`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.18 + i * 0.07,
                        duration: 0.35,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={() => setIsMenuOpen(false)}
                      className="text-xl font-medium text-[#192837] hover:opacity-70 transition-opacity block py-1"
                    >
                      {link}
                    </motion.a>
                  ))}
                </nav>
              </div>

              {/* Bottom CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 + NAV_LINKS.length * 0.07, duration: 0.35 }}
                className="flex flex-col gap-3 pt-6 border-t border-[#192837]/15"
              >
                <button
                  style={{ backgroundColor: '#7342E2' }}
                  className="w-full text-white rounded-full py-3.5 px-5 text-center font-medium text-sm shadow-md hover:brightness-110 transition-all cursor-pointer border-none"
                >
                  Get Started Free
                </button>
                <button
                  style={{ backgroundColor: '#F2F2EE' }}
                  className="w-full text-[#192837] rounded-full py-3.5 px-5 text-center font-medium text-sm hover:bg-[#e6e6e0] transition-colors cursor-pointer border-none"
                >
                  Sign In
                </button>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
