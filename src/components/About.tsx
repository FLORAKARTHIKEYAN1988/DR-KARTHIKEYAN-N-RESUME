import { motion } from 'framer-motion';
import { ExternalLink, Award, Building2, Users } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function About() {
  const { personal, academicIds, memberships, contributions } = resumeData;

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="space-y-12"
        >
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Academic Profile & Research Identity
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400 text-lg">
              {personal.phdAwarded} • Languages: {personal.languages.join(', ')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Academic & Research IDs */}
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
              <div className="flex items-center gap-2.5 text-primary-600 dark:text-primary-400 font-semibold">
                <Award className="w-5 h-5" />
                <h3>Researcher Identifiers</h3>
              </div>
              <div className="space-y-3">
                {academicIds.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between text-sm py-1.5 border-b border-slate-200/60 dark:border-slate-800 last:border-0"
                  >
                    <span className="text-slate-500 dark:text-slate-400">{item.label}</span>
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono font-medium text-primary-600 dark:text-primary-400 hover:underline"
                      >
                        {item.value}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="font-mono font-medium text-slate-800 dark:text-slate-200">
                        {item.value}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Institutional & Departmental Roles */}
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
              <div className="flex items-center gap-2.5 text-primary-600 dark:text-primary-400 font-semibold">
                <Building2 className="w-5 h-5" />
                <h3>Institutional Contributions</h3>
              </div>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">
                    Institution Level
                  </span>
                  <ul className="mt-1.5 space-y-1 text-slate-700 dark:text-slate-300">
                    {contributions.institution.map((role) => (
                      <li key={role} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                        {role}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">
                    Department Level (ECE)
                  </span>
                  <ul className="mt-1.5 grid grid-cols-1 gap-1 text-slate-700 dark:text-slate-300">
                    {contributions.department.map((role) => (
                      <li key={role} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-500" />
                        {role}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Professional Memberships */}
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
              <div className="flex items-center gap-2.5 text-primary-600 dark:text-primary-400 font-semibold">
                <Users className="w-5 h-5" />
                <h3>Professional Memberships</h3>
              </div>
              <div className="space-y-3">
                {memberships.map((m) => (
                  <div
                    key={m.organization}
                    className="p-4 rounded-xl bg-white dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60"
                  >
                    <div className="font-semibold text-slate-900 dark:text-white text-sm">
                      {m.organization}
                    </div>
                    <div className="text-xs text-primary-600 dark:text-primary-400 mt-1 font-medium">
                      {m.type}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
