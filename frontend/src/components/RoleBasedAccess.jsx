import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import * as Icons from 'lucide-react';

const supervisorFeatures = [
  { icon: 'ClipboardList', text: 'Review and audit all submitted log entries' },
  { icon: 'CheckSquare', text: 'Approve or reject operator submissions' },
  { icon: 'FileDown', text: 'Export logs to PDF and archive formats' },
  { icon: 'BarChart2', text: 'Access full activity reports and analytics' },
  { icon: 'Users', text: 'Manage operator accounts and permissions' },
];

const operatorFeatures = [
  { icon: 'PenLine', text: 'Write and submit new security log entries' },
  { icon: 'Mic', text: 'Use voice-to-text for hands-free dictation' },
  { icon: 'Clock', text: 'View personal submission history and status' },
  { icon: 'Bell', text: 'Receive approval notifications in real time' },
  { icon: 'ShieldCheck', text: 'Follow guided entry templates for compliance' },
];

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

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

function FeatureItem({ icon, text, accent }) {
  const IconComponent = Icons[icon] || Icons.HelpCircle;
  return (
    <motion.li
      variants={itemVariants}
      className="flex items-start gap-3 group"
    >
      <span
        className={`mt-0.5 flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${
          accent === 'indigo'
            ? 'bg-indigo-100/80 text-indigo-600'
            : 'bg-slate-100/80 text-slate-600'
        }`}
      >
        <IconComponent size={16} strokeWidth={2} />
      </span>
      <span className="text-slate-600 font-jakarta text-sm leading-relaxed pt-1">
        {text}
      </span>
    </motion.li>
  );
}

function RoleCard({ role, icon, description, features, accent }) {
  const IconComponent = Icons[icon] || Icons.HelpCircle;
  const isIndigo = accent === 'indigo';

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6, transition: { duration: 0.3, ease: 'easeOut' } }}
      className={`relative overflow-hidden rounded-[20px] p-10 shadow-xl backdrop-blur-md border transition-shadow duration-300 hover:shadow-2xl ${
        isIndigo
          ? 'bg-white/70 border-indigo-100/60 hover:shadow-indigo-200/50'
          : 'bg-white/60 border-slate-200/60 hover:shadow-slate-200/60'
      }`}
    >
      <div
        className={`absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl opacity-20 ${
          isIndigo ? 'bg-indigo-400' : 'bg-slate-300'
        }`}
      />
      <div
        className={`absolute -bottom-12 -left-12 w-36 h-36 rounded-full blur-2xl opacity-10 ${
          isIndigo ? 'bg-indigo-300' : 'bg-slate-200'
        }`}
      />

      <div className="relative z-10">
        <div
          className={`inline-flex items-center justify-center w-16 h-16 rounded-[20px] mb-6 shadow-sm ${
            isIndigo
              ? 'bg-indigo-600 text-white shadow-indigo-200'
              : 'bg-slate-700 text-white shadow-slate-200'
          }`}
        >
          <IconComponent size={28} strokeWidth={1.75} />
        </div>

        <h3
          className={`font-jakarta text-2xl font-bold mb-2 tracking-tight ${
            isIndigo ? 'text-indigo-900' : 'text-slate-800'
          }`}
        >
          {role}
        </h3>
        <p className="font-jakarta text-sm text-slate-500 mb-8 leading-relaxed">
          {description}
        </p>

        <div
          className={`w-full h-px mb-8 ${
            isIndigo ? 'bg-indigo-100' : 'bg-slate-200'
          }`}
        />

        <motion.ul
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="space-y-4"
        >
          {features.map((feature) => (
            <FeatureItem
              key={feature.text}
              icon={feature.icon}
              text={feature.text}
              accent={accent}
            />
          ))}
        </motion.ul>
      </div>
    </motion.div>
  );
}

function RoleBasedAccess() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-indigo-50/40 to-slate-100" />
      <div className="absolute inset-0 opacity-30"
        style={undefined}
      >
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.08),rgba(255,255,255,0))]" />
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <motion.div variants={headingVariants}>
            <span className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 text-xs font-jakarta font-semibold uppercase tracking-widest px-4 py-2 rounded-full border border-indigo-100 mb-6">
              <Icons.Lock size={12} strokeWidth={2.5} />
              Access Control
            </span>
          </motion.div>

          <motion.h2
            variants={headingVariants}
            className="font-jakarta text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-4"
          >
            Role-Based Access
          </motion.h2>

          <motion.div
            variants={headingVariants}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div className="h-px w-12 bg-slate-300" />
            <div className="h-1 w-20 rounded-full bg-indigo-500" />
            <div className="h-px w-12 bg-slate-300" />
          </motion.div>

          <motion.p
            variants={headingVariants}
            className="font-jakarta text-base md:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed"
          >
            Libro de Novedades provides purpose-built access levels so every team
            member sees exactly what they need — nothing more, nothing less.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <RoleCard
            role="Supervisor"
            icon="Shield"
            description="Full oversight of security operations. Review submissions, enforce compliance, and generate official reports."
            features={supervisorFeatures}
            accent="indigo"
          />
          <RoleCard
            role="Operator"
            icon="UserCheck"
            description="Focused tools for field personnel. Log incidents quickly, use voice dictation, and track submission status."
            features={operatorFeatures}
            accent="slate"
          />
        </motion.div>

        <motion.div
          variants={headingVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-slate-200/80 rounded-full px-5 py-2.5 shadow-sm">
            <Icons.CheckCircle size={14} className="text-indigo-500" strokeWidth={2.5} />
            <span className="font-jakarta text-xs text-slate-600 font-medium">Instant role switching</span>
          </div>
          <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-slate-200/80 rounded-full px-5 py-2.5 shadow-sm">
            <Icons.CheckCircle size={14} className="text-indigo-500" strokeWidth={2.5} />
            <span className="font-jakarta text-xs text-slate-600 font-medium">Audit trail for all actions</span>
          </div>
          <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-slate-200/80 rounded-full px-5 py-2.5 shadow-sm">
            <Icons.CheckCircle size={14} className="text-indigo-500" strokeWidth={2.5} />
            <span className="font-jakarta text-xs text-slate-600 font-medium">GDPR-compliant permissions</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default RoleBasedAccess;
