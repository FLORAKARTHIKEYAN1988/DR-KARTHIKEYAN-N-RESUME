import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Skills() {
  return (
    <section id="skills" className="py-20">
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
              Areas of Specialization & Technical Skills
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400 text-lg">
              Core competencies across embedded systems, real-time operating systems, digital image processing, and deep learning.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {resumeData.skills.map((group) => (
              <div
                key={group.category}
                className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6"
              >
                <div className="flex items-center gap-2.5 text-primary-600 dark:text-primary-400 font-semibold text-lg">
                  <Cpu className="w-5 h-5" />
                  <h3>{group.category}</h3>
                </div>

                <div className="space-y-5">
                  {group.items.map((skill, idx) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between text-sm font-medium">
                        <span className="text-slate-800 dark:text-slate-200">{skill.name}</span>
                        <span className="text-slate-500 dark:text-slate-400">{skill.level}%</span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: idx * 0.1, ease: 'easeOut' }}
                          className="h-full rounded-full bg-gradient-to-r from-primary-600 to-accent-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
