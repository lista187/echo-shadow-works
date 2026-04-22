import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const footerLinks = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Contact', href: '/contact' },
  { label: 'Terms', href: '/terms' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="w-full mt-auto"
    >
      <div className="mx-auto max-w-screen-xl px-6 md:px-10 py-6">
        <div
          className="w-full rounded-[20px] px-8 md:px-12 py-6"
          style={undefined}
        >
          <div className="relative rounded-[20px] overflow-hidden bg-white/10 backdrop-blur-[14px] border border-white/20 shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-slate-800/70 to-indigo-900/60 rounded-[20px]" />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 px-8 md:px-12 py-6">

              <div className="flex flex-col items-center md:items-start gap-1">
                <span className="font-jakarta text-xs font-bold uppercase tracking-[0.18em] text-white/90 select-none">
                  Libro de Novedades
                </span>
                <span className="font-jakarta text-[10px] uppercase tracking-widest text-slate-400/80">
                  Security Logbook Platform
                </span>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25, duration: 0.5, ease: 'easeOut' }}
                className="flex items-center gap-1"
              >
                <Icons.ShieldCheck
                  size={13}
                  className="text-indigo-400/70 shrink-0"
                  aria-hidden="true"
                />
                <span className="font-jakarta text-[11px] text-slate-400/80 tracking-wide">
                  © {currentYear} Libro de Novedades. All rights reserved.
                </span>
              </motion.div>

              <nav
                aria-label="Footer navigation"
                className="flex flex-wrap items-center justify-center md:justify-end gap-x-6 gap-y-2"
              >
                {footerLinks.map((link, index) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    initial={{ opacity: 0, y: 6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.1 + index * 0.08,
                      duration: 0.4,
                      ease: 'easeOut',
                    }}
                    whileHover={{ scale: 1.05 }}
                    className="font-jakarta text-xs text-slate-400 hover:text-indigo-300 tracking-wide transition-colors duration-200 underline-offset-4 hover:underline"
                    aria-label={link.label}
                  >
                    {link.label}
                  </motion.a>
                ))}
                <motion.a
                  href="mailto:support@libronovedades.com"
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.34, duration: 0.4, ease: 'easeOut' }}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-1.5 font-jakarta text-xs text-slate-400 hover:text-indigo-300 tracking-wide transition-colors duration-200 underline-offset-4 hover:underline"
                  aria-label="Email support"
                >
                  <Icons.Mail size={12} aria-hidden="true" />
                  support@libronovedades.com
                </motion.a>
              </nav>

            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
