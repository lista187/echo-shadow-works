import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import FeatureHighlights from '../components/FeatureHighlights';
import RoleBasedAccess from '../components/RoleBasedAccess';
import VoiceToTextShowcase from '../components/VoiceToTextShowcase';
import PdfExportHighlight from '../components/PdfExportHighlight';
import Footer from '../components/Footer';

const MODAL_CONTENT = {
  demo: {
    icon: 'CalendarCheck',
    title: 'Request a Demo',
    subtitle: 'See Libro de Novedades in action',
    body: 'Our team will walk you through a live session tailored to your security operation. Get a full overview of voice dictation, supervisor approvals, PDF archiving, and role-based access — all in one 30-minute session.',
    cta: 'Schedule My Demo',
    badge: 'Free · No commitment',
    accentClass: 'from-indigo-600 to-blue-500',
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-600',
  },
  voice: {
    icon: 'Mic',
    title: 'Voice Dictation Feature',
    subtitle: 'Hands-free log entry for active security personnel',
    body: 'Our AI-powered voice recognition captures spoken patrol notes, incident reports, and shift updates — then auto-corrects and formats entries to match your logbook standards. No typing required.',
    cta: 'Request Demo Access',
    badge: 'AI-Powered · Real-time',
    accentClass: 'from-indigo-500 to-blue-400',
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-600',
  },
  login: {
    icon: 'Lock',
    title: 'Secure Platform Access',
    subtitle: 'Enterprise-grade authentication for security teams',
    body: 'Libro de Novedades uses encrypted credentials, session management, and role-based access gates to ensure every operator and supervisor sees only what they are authorized to access.',
    cta: 'Request Demo Access',
    badge: 'Enterprise Security',
    accentClass: 'from-slate-700 to-indigo-700',
    iconBg: 'bg-slate-100',
    iconColor: 'text-slate-700',
  },
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.28, ease: 'easeOut' } },
  exit: { opacity: 0, transition: { duration: 0.22, ease: 'easeIn' } },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.94, y: 24 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.38, ease: 'easeOut' } },
  exit: { opacity: 0, scale: 0.96, y: 16, transition: { duration: 0.24, ease: 'easeIn' } },
};

function DemoModal({ type, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const content = MODAL_CONTENT[type] || MODAL_CONTENT.demo;
  const IconComp = Icons?.[content.icon] || Icons.HelpCircle;
  const XIcon = Icons.X;
  const CheckIcon = Icons.CheckCircle2;
  const SparkleIcon = Icons.Sparkles;

  const handleCTA = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1400);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <motion.div
        variants={overlayVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative z-10 w-full max-w-md rounded-[20px] bg-white/90 backdrop-blur-xl border border-white/60 shadow-2xl shadow-slate-900/30 overflow-hidden"
      >
        <div className={`h-1.5 w-full bg-gradient-to-r ${content.accentClass}`} />
        <div className="px-8 pt-8 pb-8 flex flex-col gap-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-[14px] ${content.iconBg} flex items-center justify-center shrink-0`}>
                <IconComp className={`w-6 h-6 ${content.iconColor}`} strokeWidth={1.9} />
              </div>
              <div className="flex flex-col gap-0.5">
                <h2 id="modal-title" className="font-jakarta text-lg font-bold text-slate-900 leading-tight">
                  {content.title}
                </h2>
                <p className="font-jakarta text-xs text-slate-500 leading-snug">{content.subtitle}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              aria-label="Close modal"
            >
              <XIcon size={16} strokeWidth={2.2} />
            </button>
          </div>

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key="content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-5"
              >
                <p className="font-jakarta text-sm text-slate-600 leading-relaxed">{content.body}</p>

                <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-xl px-4 py-3">
                  <SparkleIcon className="w-4 h-4 text-indigo-500 shrink-0" strokeWidth={1.9} />
                  <span className="font-jakarta text-xs text-indigo-700 font-semibold">{content.badge}</span>
                </div>

                <motion.button
                  onClick={handleCTA}
                  disabled={loading}
                  whileHover={!loading ? { scale: 1.03 } : {}}
                  whileTap={!loading ? { scale: 0.97 } : {}}
                  className={`w-full py-3.5 rounded-full font-jakarta font-bold text-sm text-white bg-gradient-to-r ${content.accentClass} shadow-lg transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 flex items-center justify-center gap-2 disabled:opacity-70`}
                  aria-label={content.cta}
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    content.cta
                  )}
                </motion.button>

                <p className="text-center font-jakarta text-[11px] text-slate-400">
                  By continuing you agree to our{' '}
                  <a href="/terms" className="underline hover:text-indigo-500 transition-colors duration-200">Terms</a>
                  {' '}and{' '}
                  <a href="/privacy" className="underline hover:text-indigo-500 transition-colors duration-200">Privacy Policy</a>.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="flex flex-col items-center gap-5 py-4"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.1 }}
                  className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center"
                >
                  <CheckIcon className="w-8 h-8 text-emerald-500" strokeWidth={2} />
                </motion.div>
                <div className="text-center flex flex-col gap-2">
                  <h3 className="font-jakarta text-lg font-bold text-slate-900">You&apos;re on the list!</h3>
                  <p className="font-jakarta text-sm text-slate-500 leading-relaxed max-w-xs">
                    Our team will reach out within 1 business day to schedule your personalized demo.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-8 py-3 rounded-full border border-slate-200 font-jakarta text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                  aria-label="Close success dialog"
                >
                  Close
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

function TrustBanner() {
  const items = [
    { icon: 'ShieldCheck', text: 'SOC 2 Compliant' },
    { icon: 'Lock', text: 'End-to-End Encrypted' },
    { icon: 'Globe', text: 'Available 24/7' },
    { icon: 'Star', text: '4.9/5 Operator Rating' },
    { icon: 'Activity', text: '99.9% Uptime SLA' },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 py-6 border-y border-white/5">
      <div className="flex items-center justify-center gap-0 overflow-hidden">
        <motion.div
          className="flex items-center gap-12 flex-shrink-0 pr-12"
          animate={{ x: [0, -1200] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        >
          {[...items, ...items, ...items].map((item, idx) => {
            const IconComp = Icons?.[item.icon] || Icons.HelpCircle;
            return (
              <div key={idx} className="flex items-center gap-2.5 shrink-0">
                <IconComp className="w-4 h-4 text-indigo-400" strokeWidth={1.8} />
                <span className="font-jakarta text-xs font-semibold text-slate-300 tracking-wide whitespace-nowrap">
                  {item.text}
                </span>
                <span className="w-1 h-1 rounded-full bg-slate-600 ml-2" />
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function SectionDivider() {
  return (
    <div className="w-full flex items-center justify-center py-2">
      <div className="w-px h-12 bg-gradient-to-b from-transparent via-slate-300/40 to-transparent" />
    </div>
  );
}

function VoiceShowcaseWrapper({ onDemoClick }) {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#0f172a] to-[#111827] py-8">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-indigo-600/8 blur-[80px]" />
      </div>
      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-4"
        >
          <span className="inline-block mb-4 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-jakarta font-semibold uppercase tracking-widest">
            Voice Dictation
          </span>
          <h2 className="font-jakarta text-3xl md:text-4xl font-bold text-slate-100 leading-tight tracking-tight">
            Speak. Correct. Log.
          </h2>
          <p className="mt-3 font-jakarta text-base text-slate-400 max-w-lg mx-auto leading-relaxed">
            Our AI transcription listens, self-corrects, and archives your patrol notes instantly.
          </p>
        </motion.div>
        <VoiceToTextShowcase onVoiceDemo={onDemoClick} />
      </div>
    </section>
  );
}

function CTASection({ onDemoClick }) {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50/30 to-slate-100 py-24 md:py-32">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-200/20 rounded-full blur-[100px]" />
      </div>
      <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="flex flex-col items-center gap-8"
        >
          <div className="inline-flex items-center gap-2 bg-indigo-600/10 border border-indigo-200 text-indigo-700 text-xs font-jakarta font-semibold uppercase tracking-widest px-4 py-2 rounded-full">
            <Icons.Zap size={12} strokeWidth={2.5} />
            Get Started Today
          </div>

          <h2 className="font-jakarta text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight tracking-tight">
            Ready to modernize your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">
              security operations?
            </span>
          </h2>

          <p className="font-jakarta text-base md:text-lg text-slate-500 max-w-xl leading-relaxed">
            Join hundreds of security teams already using Libro de Novedades to replace paper logs, reduce errors, and improve accountability across every shift.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
            <motion.button
              onClick={onDemoClick}
              whileHover={{ scale: 1.04, boxShadow: '0 0 32px 6px rgba(79,70,229,0.25)' }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              className="w-full sm:w-auto font-jakarta font-bold text-base text-white px-10 py-4 rounded-full bg-gradient-to-r from-indigo-600 to-blue-500 shadow-xl shadow-indigo-200/50 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 transition-all duration-300"
              aria-label="Request a free demo"
            >
              Request Free Demo
            </motion.button>
            <a
              href="#features"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-jakarta font-semibold text-base text-slate-600 hover:text-indigo-700 px-8 py-4 rounded-full border border-slate-300 hover:border-indigo-300 bg-white hover:bg-indigo-50/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              aria-label="View all features"
            >
              View Features
              <Icons.ArrowRight size={16} strokeWidth={2} />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-2">
            {[
              { icon: 'Check', text: 'No credit card required' },
              { icon: 'Check', text: 'Setup in under 10 minutes' },
              { icon: 'Check', text: 'Cancel anytime' },
            ].map(({ icon, text }) => {
              const IconComp = Icons?.[icon] || Icons.HelpCircle;
              return (
                <div key={text} className="flex items-center gap-1.5">
                  <IconComp className="w-4 h-4 text-emerald-500" strokeWidth={2.5} />
                  <span className="font-jakarta text-sm text-slate-500">{text}</span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Home() {
  const [activeModal, setActiveModal] = useState(null);

  const openModal = useCallback((type) => setActiveModal(type), []);
  const closeModal = useCallback(() => setActiveModal(null), []);

  const handleDemoClick = useCallback(() => openModal('demo'), [openModal]);
  const handleVoiceDemo = useCallback(() => openModal('voice'), [openModal]);
  const handleLoginClick = useCallback(() => openModal('login'), [openModal]);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden font-jakarta bg-slate-900">
      <Header onLoginClick={handleLoginClick} />

      <main>
        <div id="hero" className="z-40 relative">
          <HeroSection onDemoClick={handleDemoClick} />
        </div>

        <TrustBanner />

        <div id="features" className="z-30 relative">
          <FeatureHighlights />
        </div>

        <div className="z-30 relative">
          <RoleBasedAccess />
        </div>

        <div className="z-30 relative">
          <VoiceShowcaseWrapper onDemoClick={handleVoiceDemo} />
        </div>

        <div className="z-30 relative">
          <PdfExportHighlight />
        </div>

        <SectionDivider />

        <div className="z-30 relative">
          <CTASection onDemoClick={handleDemoClick} />
        </div>
      </main>

      <div className="z-10 relative">
        <Footer />
      </div>

      <AnimatePresence>
        {activeModal && (
          <DemoModal
            key={activeModal}
            type={activeModal}
            onClose={closeModal}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default Home;
