import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Features', href: '#features' },
  { label: 'Security', href: '#security' },
  { label: 'Pricing', href: '#pricing' },
];

export default function Header({ onLoginClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const ShieldIcon = Icons.Shield;
  const MenuIcon = Icons.Menu;
  const XIcon = Icons.X;
  const LogInIcon = Icons.LogIn;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4">
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className={`w-full max-w-screen-xl rounded-[20px] transition-all duration-500 ${
          scrolled
            ? 'bg-white/70 backdrop-blur-xl shadow-xl border border-white/60'
            : 'bg-white/40 backdrop-blur-lg shadow-md border border-white/40'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4 md:px-10">

          <motion.a
            href="/"
            className="flex items-center gap-2.5 group select-none"
            whileHover={{ scale: 1.03 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <span className="flex items-center justify-center w-9 h-9 rounded-[12px] bg-gradient-to-br from-indigo-600 to-indigo-500 shadow-lg shadow-indigo-200/60">
              <ShieldIcon size={18} className="text-white" strokeWidth={2.2} />
            </span>
            <span className="font-jakarta text-xl font-bold tracking-tight text-slate-800">
              Libro
              <span className="text-indigo-600 ml-0.5">Prime</span>
            </span>
          </motion.a>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * i + 0.2, duration: 0.35, ease: 'easeOut' }}
                className="relative px-4 py-2 font-jakarta text-sm font-medium text-slate-600 rounded-[12px] transition-all duration-200 hover:text-indigo-700 hover:bg-indigo-50/70 group"
              >
                {link.label}
                <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-indigo-500 rounded-full transition-all duration-300 group-hover:w-4" />
              </motion.a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <motion.button
              onClick={onLoginClick}
              whileHover={{ scale: 1.045, boxShadow: '0 0 20px 4px rgba(79,70,229,0.22)' }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
              className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-jakarta text-sm font-semibold shadow-lg shadow-indigo-300/40 transition-all duration-200 hover:from-indigo-700 hover:to-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2"
              aria-label="Login to Libro Prime"
            >
              <LogInIcon size={15} strokeWidth={2.3} />
              Login
            </motion.button>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-[12px] bg-slate-100/80 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                  >
                    <XIcon size={18} strokeWidth={2.2} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                  >
                    <MenuIcon size={18} strokeWidth={2.2} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: 'easeInOut' }}
              className="overflow-hidden md:hidden"
            >
              <div className="flex flex-col gap-1 px-6 pb-5 pt-1 border-t border-slate-200/50">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    initial={{ x: -12, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.04 * i, duration: 0.22, ease: 'easeOut' }}
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-3 font-jakarta text-sm font-medium text-slate-700 rounded-[12px] hover:text-indigo-700 hover:bg-indigo-50/80 transition-all duration-200"
                  >
                    {link.label}
                  </motion.a>
                ))}
                <motion.button
                  onClick={() => { setMobileOpen(false); onLoginClick && onLoginClick(); }}
                  initial={{ x: -12, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.04 * NAV_LINKS.length, duration: 0.22, ease: 'easeOut' }}
                  className="mt-2 flex items-center justify-center gap-2 w-full py-3 rounded-full bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-jakarta text-sm font-semibold shadow-md shadow-indigo-200/50 hover:from-indigo-700 hover:to-indigo-600 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                  aria-label="Login to Libro Prime"
                >
                  <LogInIcon size={15} strokeWidth={2.3} />
                  Login
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}