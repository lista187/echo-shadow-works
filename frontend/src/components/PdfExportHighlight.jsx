import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function PdfExportHighlight() {
  return (
    <section className="px-10 py-12 bg-gradient-to-br from-slate-50 via-indigo-50/40 to-slate-100 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        aria-hidden="true"
      >
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-40" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-slate-300 rounded-full blur-3xl opacity-30" />
      </div>

      <div className="relative max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="bg-white/30 backdrop-blur-xl border border-white/50 rounded-[20px] shadow-xl p-10 flex flex-col gap-6"
          >
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              className="w-14 h-14 rounded-[20px] bg-indigo-600/10 border border-indigo-200/60 flex items-center justify-center"
              aria-hidden="true"
            >
              <Icons.Download className="w-7 h-7 text-indigo-600" strokeWidth={1.8} />
            </motion.div>

            <div className="flex flex-col gap-3">
              <h2 className="font-jakarta text-2xl font-bold text-slate-800 leading-snug tracking-tight">
                All Entries Saved as PDF
              </h2>
              <p className="font-jakarta text-sm text-slate-500 leading-relaxed">
                Export logs, always accessible, date-stamped.
              </p>
            </div>

            <ul className="flex flex-col gap-3">
              {[
                { icon: 'FileCheck', label: 'Automatic date & time stamping' },
                { icon: 'ShieldCheck', label: 'Tamper-evident audit trail' },
                { icon: 'Archive', label: 'Permanent cloud archive' },
              ].map(({ icon, label }) => {
                const IconComp = Icons?.[icon] || Icons.HelpCircle;
                return (
                  <li key={label} className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                      <IconComp className="w-3.5 h-3.5 text-indigo-500" strokeWidth={2} />
                    </span>
                    <span className="font-jakarta text-sm text-slate-600">{label}</span>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.12 }}
            className="flex items-center justify-center"
          >
            <div className="w-full max-w-sm bg-white rounded-[20px] shadow-2xl border border-slate-100 overflow-hidden">
              <div className="bg-indigo-600 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icons.BookOpen className="w-4 h-4 text-white/80" strokeWidth={1.8} />
                  <span className="font-jakarta text-xs font-semibold text-white tracking-wide uppercase">
                    Libro de Novedades
                  </span>
                </div>
                <span className="font-jakarta text-xs text-indigo-200 font-medium">
                  Security Log
                </span>
              </div>

              <div className="px-6 py-5 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="font-jakarta text-xs font-semibold text-slate-400 uppercase tracking-widest">
                    Export Report
                  </span>
                  <span className="font-jakarta text-xs text-indigo-500 font-semibold bg-indigo-50 px-2 py-0.5 rounded-full">
                    PDF
                  </span>
                </div>

                <div className="flex flex-col gap-2.5">
                  {[
                    { time: '08:02', entry: 'Supervisor shift start confirmed.', role: 'Supervisor' },
                    { time: '09:45', entry: 'Perimeter check — Zone A clear.', role: 'Operator' },
                    { time: '11:30', entry: 'Visitor log: 3 entries approved.', role: 'Supervisor' },
                  ].map(({ time, entry, role }) => (
                    <div
                      key={time}
                      className="flex items-start gap-3 border-b border-slate-50 pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <span className="font-jakarta text-xs text-indigo-400 font-semibold pt-0.5 shrink-0 w-10">
                        {time}
                      </span>
                      <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                        <p className="font-jakarta text-xs text-slate-700 leading-snug">{entry}</p>
                        <span className="font-jakarta text-xs text-slate-400">{role}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <Icons.CalendarDays className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.8} />
                    <span className="font-jakarta text-xs text-slate-400">
                      Generated: Jun 14, 2025
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Icons.Lock className="w-3 h-3 text-indigo-400" strokeWidth={2} />
                    <span className="font-jakarta text-xs text-indigo-400 font-medium">Signed</span>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-600/5 border-t border-indigo-100/60 px-6 py-3 flex items-center justify-between">
                <span className="font-jakarta text-xs text-slate-400">
                  3 entries · 1 page
                </span>
                <div className="flex items-center gap-1.5">
                  <Icons.Download className="w-3.5 h-3.5 text-indigo-500" strokeWidth={2} />
                  <span className="font-jakarta text-xs text-indigo-500 font-semibold">
                    Download PDF
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
