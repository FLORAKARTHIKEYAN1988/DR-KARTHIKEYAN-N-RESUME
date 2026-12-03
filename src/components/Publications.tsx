import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Search } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Publications() {
  const [query, setQuery] = useState('');

  const filtered = resumeData.publications.filter(
    (pub) =>
      pub.title.toLowerCase().includes(query.toLowerCase()) ||
      pub.journal.toLowerCase().includes(query.toLowerCase()) ||
      pub.authors.toLowerCase().includes(query.toLowerCase()) ||
      pub.date.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section id="publications" className="py-20 bg-white dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="space-y-10"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                Journal Publications
              </h2>
              <p className="mt-3 text-slate-600 dark:text-slate-400 text-lg">
                Peer-reviewed research articles in image processing, medical imaging, IoT, and embedded systems.
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter publications..."
                aria-label="Filter publications"
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((pub) => (
              <motion.article
                key={pub.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35 }}
                className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-primary-300 dark:hover:border-primary-700 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-600 dark:text-primary-400">
                      <BookOpen className="w-3.5 h-3.5" />
                      {pub.date}
                    </span>
                    {pub.indexed && (
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-accent-500/15 text-accent-600 dark:text-accent-400">
                        {pub.indexed}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {pub.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{pub.authors}</p>
                </div>

                <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 space-y-1">
                  <div className="font-semibold text-slate-700 dark:text-slate-300">
                    {pub.journal}
                  </div>
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    <span>{pub.volumeIssue}</span>
                    <span>•</span>
                    <span>Pages: {pub.pages}</span>
                    <span>•</span>
                    <span>{pub.issn}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
