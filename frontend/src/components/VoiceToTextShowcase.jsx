import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const FULL_TEXT = 'Patrol completed at 6:43 PM — Sector B, all clear.';
const CORRECTED_TEXT = 'Patrol completed at 6:43 PM — Sector B, all clear.';
const RAW_TEXT = 'patrul complted at 643 pm sectr b al cleer';

function VoiceToTextShowcase({ onVoiceDemo }) {
  const [phase, setPhase] = useState('idle');
  const [displayedRaw, setDisplayedRaw] = useState('');
  const [displayedCorrected, setDisplayedCorrected] = useState('');
  const [isPulsing, setIsPulsing] = useState(false);
  const timeoutRef = useRef(null);
  const intervalRef = useRef(null);

  const clearTimers = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const runDemo = () => {
    clearTimers();
    setPhase('recording');
    setDisplayedRaw('');
    setDisplayedCorrected('');
    setIsPulsing(true);

    let rawIndex = 0;
    intervalRef.current = setInterval(() => {
      rawIndex += 1;
      setDisplayedRaw(RAW_TEXT.slice(0, rawIndex));
      if (rawIndex >= RAW_TEXT.length) {
        clearInterval(intervalRef.current);
        timeoutRef.current = setTimeout(() => {
          setPhase('correcting');
          setIsPulsing(false);
          let corrIndex = 0;
          intervalRef.current = setInterval(() => {
            corrIndex += 1;
            setDisplayedCorrected(CORRECTED_TEXT.slice(0, corrIndex));
            if (corrIndex >= CORRECTED_TEXT.length) {
              clearInterval(intervalRef.current);
              setPhase('done');
            }
          }, 28);
        }, 600);
      }
    }, 38);
  };

  const handleCTA = () => {
    if (onVoiceDemo) onVoiceDemo();
    if (phase === 'idle' || phase === 'done') runDemo();
  };

  useEffect(() => {
    timeoutRef.current = setTimeout(() => runDemo(), 800);
    return () => clearTimers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const MicIcon = Icons.Mic;
  const SparklesIcon = Icons.Sparkles;
  const CheckCircleIcon = Icons.CheckCircle2;

  return (
    <section className="w-full py-20 md:py-28 flex flex-col items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="w-full max-w-lg mx-auto"
      >
        <div
          className="relative rounded-[20px] border border-blue-400/30 bg-white/10 backdrop-blur-[20px] shadow-2xl p-10 md:p-12 flex flex-col items-center gap-8 overflow-hidden"
        >
          <div className="absolute inset-0 rounded-[20px] pointer-events-none bg-gradient-to-br from-indigo-500/10 via-blue-400/5 to-slate-100/5" />
          <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-indigo-400/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-44 h-44 rounded-full bg-blue-300/10 blur-2xl pointer-events-none" />

          <div className="relative flex flex-col items-center gap-3">
            <div className="relative flex items-center justify-center">
              <AnimatePresence>
                {isPulsing && (
                  <>
                    <motion.span
                      key="ring1"
                      className="absolute inline-flex rounded-full bg-indigo-400/25"
                      initial={{ width: 64, height: 64, opacity: 0.7 }}
                      animate={{ width: 100, height: 100, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut' }}
                    />
                    <motion.span
                      key="ring2"
                      className="absolute inline-flex rounded-full bg-indigo-400/15"
                      initial={{ width: 64, height: 64, opacity: 0.5 }}
                      animate={{ width: 120, height: 120, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: 'easeOut', delay: 0.3 }}
                    />
                  </>
                )}
              </AnimatePresence>
              <motion.div
                animate={isPulsing ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                transition={{ duration: 0.9, repeat: isPulsing ? Infinity : 0, ease: 'easeInOut' }}
                className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 shadow-lg shadow-indigo-500/30"
              >
                <MicIcon className="w-7 h-7 text-white" strokeWidth={2} />
              </motion.div>
            </div>

            <motion.span
              key={phase}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="text-xs font-semibold tracking-widest uppercase text-indigo-300 font-jakarta"
            >
              {phase === 'idle' && 'Ready'}
              {phase === 'recording' && 'Listening...'}
              {phase === 'correcting' && 'AI Correcting'}
              {phase === 'done' && 'Logged'}
            </motion.span>
          </div>

          <div className="relative w-full flex flex-col gap-4">
            <AnimatePresence>
              {(phase === 'recording' || phase === 'correcting' || phase === 'done') && displayedRaw && (
                <motion.div
                  key="raw"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="w-full rounded-xl bg-slate-800/60 border border-slate-600/40 px-5 py-4"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500 mb-2 font-jakarta">Raw Input</p>
                  <p className="text-sm text-slate-400 font-jakarta leading-relaxed">
                    {displayedRaw}
                    {phase === 'recording' && (
                      <motion.span
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                        className="inline-block w-0.5 h-4 bg-indigo-400 ml-0.5 align-middle"
                      />
                    )}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {(phase === 'correcting' || phase === 'done') && (
                <motion.div
                  key="corrected"
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="w-full rounded-xl bg-indigo-500/10 border border-indigo-400/30 px-5 py-4"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <SparklesIcon className="w-3.5 h-3.5 text-indigo-400" strokeWidth={2} />
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-indigo-400 font-jakarta">AI Corrected</p>
                  </div>
                  <p className="text-sm text-slate-100 font-jakarta leading-relaxed font-medium">
                    {displayedCorrected}
                    {phase === 'correcting' && (
                      <motion.span
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                        className="inline-block w-0.5 h-4 bg-indigo-300 ml-0.5 align-middle"
                      />
                    )}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {phase === 'done' && (
                <motion.div
                  key="badge"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
                  className="flex items-center gap-2 justify-center"
                >
                  <CheckCircleIcon className="w-4 h-4 text-emerald-400" strokeWidth={2} />
                  <span className="text-xs font-semibold text-emerald-400 font-jakarta tracking-wide">Entry saved to logbook</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p className="text-center text-sm text-slate-400 font-jakarta leading-relaxed max-w-xs">
            Dictate your log entry, our AI corrects and logs every detail.
          </p>

          <motion.button
            onClick={handleCTA}
            whileHover={{ scale: 1.04, boxShadow: '0 0 24px 4px rgba(79,70,229,0.25)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative inline-flex items-center gap-2.5 rounded-full border border-indigo-400/50 bg-indigo-500/10 px-8 py-3.5 text-sm font-semibold text-indigo-300 font-jakarta tracking-wide hover:border-indigo-400/80 hover:bg-indigo-500/20 hover:text-indigo-200 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            aria-label="Try Voice Demo"
          >
            <MicIcon className="w-4 h-4" strokeWidth={2} />
            Try Voice Demo
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}

export default VoiceToTextShowcase;
