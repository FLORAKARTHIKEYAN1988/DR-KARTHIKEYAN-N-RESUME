import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-white dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="space-y-12"
        >
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Academic Experience
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400 text-lg">
              Total Experience: {resumeData.personal.totalExperience} of teaching and research in Electronics & Communication Engineering.
            </p>
          </div>

          <div className="relative pl-8 border-l-2 border-primary-200 dark:border-primary-900/60 space-y-10 max-w-3xl">
            {resumeData.experience.map((exp, index) => (
              <motion.div
                key={exp.institution}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative"
              >
                <span
                  className={`absolute -left-[41px] top-1.5 w-5 h-5 rounded-full border-4 border-white dark:border-slate-950 ${
                    exp.current ? 'bg-primary-600' : 'bg-slate-400 dark:bg-slate-600'
                  }`}
                />
                <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary-50 dark:bg-primary-950/60 text-primary-700 dark:text-primary-300">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                    <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      {exp.duration}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-primary-600 dark:text-primary-400 shrink-0" />
                    {exp.designation}
                  </h3>
                  <p className="mt-1 text-slate-600 dark:text-slate-300 font-medium">
                    {exp.institution}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
