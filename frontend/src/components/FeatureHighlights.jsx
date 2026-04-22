import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const features = [
  {
    iconName: 'PenLine',
    title: 'Easy Writing',
    description: 'Log security incidents quickly with an intuitive editor designed for shift operators.',
  },
  {
    iconName: 'Mic',
    title: 'Voice Dictation',
    description: 'Hands-free entry using voice recognition — ideal for active patrol environments.',
  },
  {
    iconName: 'FileDown',
    title: 'PDF Export',
    description: 'Generate audit-ready PDF reports and archive logs with a single click.',
  },
  {
    iconName: 'Users',
    title: 'Roles & Permissions',
    description: 'Distinct supervisor and operator roles with granular access control per shift.',
  },
  {
    iconName: 'ShieldCheck',
    title: 'Secure Authentication',
    description: 'Enterprise-grade login with session management and credential encryption.',
  },
  {
    iconName: 'ClipboardCheck',
    title: 'Approvals Workflow',
    description: 'Structured review and sign-off process ensures accountability across all entries.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: 'easeOut',
    },
  },
};

function FeatureCard({ iconName, title, description }) {
  const IconComponent = Icons[iconName] || Icons.HelpCircle;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ scale: 1.025 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="group relative flex flex-col gap-5 rounded-[20px] border border-white/20 bg-white/10 backdrop-blur-md p-8 shadow-xl hover:bg-white/[0.16] hover:border-white/30 transition-colors duration-300"
    >
      <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/20 to-slate-500/20 border border-white/20 shadow-md group-hover:scale-110 group-hover:-translate-y-1 transition-transform duration-300">
        <IconComponent className="w-6 h-6 text-indigo-300" strokeWidth={1.75} />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="font-jakarta text-base font-semibold text-slate-100 tracking-tight">
          {title}
        </h3>
        <p className="font-jakarta text-sm text-slate-400 leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

function FeatureHighlights() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#0f172a] via-[#111827] to-[#0f172a] py-24 px-6 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-indigo-600/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-slate-600/10 blur-[100px]" />
      </div>

      <div className="relative max-w-screen-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-16 text-center"
        >
          <span className="inline-block mb-4 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-jakarta font-semibold uppercase tracking-widest">
            Platform Features
          </span>
          <h2 className="font-jakarta text-3xl md:text-4xl lg:text-5xl font-bold text-slate-100 leading-tight tracking-tight">
            Everything your security team needs
          </h2>
          <p className="mt-4 font-jakarta text-base md:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Libro de Novedades consolidates shift logging, voice entry, PDF archiving,
            and role-based access into one streamlined platform.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              iconName={feature.iconName}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default FeatureHighlights;
