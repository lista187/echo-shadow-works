import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const STATS = [
  { label: 'Security Teams', value: '1,200+' },
  { label: 'Daily Log Entries', value: '48,000+' },
  { label: 'Uptime SLA', value: '99.9%' },
];

const BADGES = [
  { icon: 'ShieldCheck', text: 'Role-Based Access' },
  { icon: 'Mic', text: 'Voice Dictation' },
  { icon: 'FileText', text: 'PDF Export' },
  { icon: 'CheckCircle', text: 'Supervisor Approvals' },
];

function HeroSection({ onDemoClick }) {
  const [chevronHovered, setChevronHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const ChevronDown = Icons?.['ChevronDown'] || Icons.HelpCircle;
  const ShieldCheck = Icons?.['ShieldCheck'] || Icons.Shield;
  const Mic = Icons?.['Mic'] || Icons.HelpCircle;
  const FileText = Icons?.['FileText'] || Icons.HelpCircle;
  const CheckCircle = Icons?.['CheckCircle'] || Icons.HelpCircle;

  const iconMap = { ShieldCheck, Mic, FileText, CheckCircle };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: 40, scale: 0.96 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 0.8, ease: 'easeOut', delay: 0.4 },
    },
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 flex items-center">

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_20%_20%,rgba(79,70,229,0.18)_0%,transparent_60%)]" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_80%_80%,rgba(30,41,59,0.6)_0%,transparent_60%)]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{}}
        />
        <div className="absolute top-24 left-[8%] w-72 h-72 rounded-full bg-indigo-600/10 blur-3xl" />
        <div className="absolute bottom-16 right-[10%] w-96 h-96 rounded-full bg-slate-600/20 blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16 pt-32 pb-16">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          <motion.div
            className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-indigo-300 text-sm font-semibold font-jakarta tracking-wide backdrop-blur-sm">
                <ShieldCheck className="w-4 h-4" />
                Security Logbook Platform
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-jakarta font-extrabold text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] tracking-tight mb-6"
            >
              The Digital
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-blue-300 to-indigo-300">
                Security Logbook
              </span>
              Built for Professionals
            </motion.h1>

            <motion.div
              variants={itemVariants}
              className="relative mb-8 w-full max-w-2xl"
            >
              <div className="absolute -inset-px rounded-[20px] bg-gradient-to-br from-white/10 to-white/0 pointer-events-none" />
              <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-[20px] p-6 shadow-xl">
                <p className="font-jakarta text-slate-300 text-lg md:text-xl leading-relaxed">
                  Libro de Novedades replaces paper logs with a secure, cloud-based platform. Voice dictation, real-time supervisor approvals, and instant PDF archiving — purpose-built for security operations.
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 mb-10 w-full lg:w-auto">
              <motion.button
                onClick={onDemoClick}
                className="w-full sm:w-auto font-jakarta font-bold text-base text-white px-8 py-4 rounded-full bg-gradient-to-r from-indigo-600 to-blue-500 shadow-lg shadow-indigo-900/40 hover:shadow-indigo-700/50 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-300"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                aria-label="Request a product demo"
              >
                Request Demo
              </motion.button>

              <button
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-jakarta font-semibold text-base text-slate-300 hover:text-white px-6 py-4 rounded-full border border-white/10 hover:border-white/25 bg-white/0 hover:bg-white/5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/30"
                onMouseEnter={() => setChevronHovered(true)}
                onMouseLeave={() => setChevronHovered(false)}
                aria-label="See product features"
              >
                See Features
                <motion.span
                  animate={{ y: chevronHovered ? 4 : 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="flex items-center"
                >
                  <ChevronDown className="w-5 h-5" />
                </motion.span>
              </button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              {BADGES.map((badge) => {
                const BadgeIcon = iconMap[badge.icon] || Icons.HelpCircle;
                return (
                  <span
                    key={badge.text}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/8 text-slate-400 text-xs font-jakarta font-medium backdrop-blur-sm"
                  >
                    <BadgeIcon className="w-3.5 h-3.5 text-indigo-400" />
                    {badge.text}
                  </span>
                );
              })}
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-8"
            >
              {STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center lg:items-start">
                  <span className="font-jakarta font-extrabold text-2xl text-white">{stat.value}</span>
                  <span className="font-jakarta text-xs text-slate-500 uppercase tracking-widest mt-0.5">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="flex-shrink-0 w-full lg:w-[48%] xl:w-[44%] relative"
            variants={imageVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="relative rounded-[20px] overflow-hidden shadow-2xl shadow-black/50">
              <div className="absolute inset-0 rounded-[20px] ring-1 ring-white/10 z-10 pointer-events-none" />
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-indigo-500/20 blur-2xl z-0" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full bg-blue-600/15 blur-2xl z-0" />

              <AnimatePresence>
                {!imageLoaded && !imageError && (
                  <motion.div
                    key="skeleton"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-slate-800/80 backdrop-blur-sm rounded-[20px] z-20 flex items-center justify-center"
                  >
                    <div className="w-10 h-10 rounded-full border-2 border-indigo-400/30 border-t-indigo-400 animate-spin" />
                  </motion.div>
                )}
              </AnimatePresence>

              {imageError ? (
                <div className="w-full h-72 md:h-96 bg-gradient-to-br from-slate-800 to-slate-700 rounded-[20px] flex flex-col items-center justify-center gap-3">
                  <ShieldCheck className="w-14 h-14 text-indigo-400/50" />
                  <span className="font-jakarta text-slate-500 text-sm">Security Operations Center</span>
                </div>
              ) : (
                <img
                  src="https://images.pexels.com/photos/5380596/pexels-photo-5380596.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                  alt="Professional security operations center with uniformed staff monitoring screens"
                  className="w-full h-72 md:h-[420px] object-cover rounded-[20px] relative z-[1]"
                  onLoad={() => setImageLoaded(true)}
                  onError={(e) => {
                    setImageError(true);
                    e.currentTarget.style.display = 'none';
                  }}
                />
              )}

              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-slate-900/70 to-transparent rounded-b-[20px] z-[2] pointer-events-none" />

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0, duration: 0.5, ease: 'easeOut' }}
                className="absolute bottom-4 left-4 right-4 z-[3] bg-white/8 backdrop-blur-md border border-white/10 rounded-[16px] px-5 py-4 flex items-center gap-4"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-indigo-500/20 border border-indigo-400/20 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-indigo-300" />
                </div>
                <div className="flex flex-col">
                  <span className="font-jakarta font-semibold text-white text-sm">Shift Log Approved</span>
                  <span className="font-jakarta text-slate-400 text-xs">Supervisor confirmed · Just now</span>
                </div>
                <div className="ml-auto flex-shrink-0">
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
