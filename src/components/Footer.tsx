import { LoxenLogo } from './LoxenLogo';

const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: ['Features', 'Security', 'Pricing', 'Download'],
  },
  {
    title: 'Resources',
    links: ['Help Center', 'Security Center', 'Blog', 'Guides'],
  },
  {
    title: 'Company',
    links: ['About', 'Contact', 'Careers'],
  },
  {
    title: 'Legal',
    links: ['Terms', 'Privacy Policy', 'Cookie Policy'],
  },
];

export function Footer() {
  return (
    <footer className="w-full bg-[#0B1020] text-white pt-20 pb-12 px-5 sm:px-8 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand Info (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <LoxenLogo light />
            <p className="text-sm text-white/70 max-w-sm leading-relaxed">
              LOXEN keeps your digital life secure, accessible, and under your control. Built with zero-knowledge encryption for total peace of mind.
            </p>
          </div>

          {/* Navigation Links Columns (8 cols) */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-bold tracking-widest text-[#A99BFF] uppercase mb-4">
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                        className="text-sm text-white/70 hover:text-white transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <span>© 2026 LOXEN. All rights reserved.</span>
          <span className="font-mono text-white/40">Zero-Knowledge Encrypted</span>
        </div>
      </div>
    </footer>
  );
}
