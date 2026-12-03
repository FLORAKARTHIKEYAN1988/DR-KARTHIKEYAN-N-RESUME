import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Download } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Contact() {
  const { personal } = resumeData;

  return (
    <section id="contact" className="py-20 bg-white dark:bg-slate-900/40">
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
              Get in Touch
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400 text-lg">
              Available for academic collaborations, research guidance, and invited talks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-950/60 text-primary-600 dark:text-primary-400 flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-slate-900 dark:text-white">Email</h3>
              <div className="space-y-1 text-sm">
                <a
                  href={`mailto:${personal.email}`}
                  className="block text-primary-600 dark:text-primary-400 hover:underline break-all"
                >
                  {personal.email}
                </a>
                <a
                  href={`mailto:${personal.officialEmail}`}
                  className="block text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 hover:underline break-all"
                >
                  {personal.officialEmail}
                </a>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-950/60 text-primary-600 dark:text-primary-400 flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-slate-900 dark:text-white">Phone</h3>
              <div className="space-y-1 text-sm">
                {personal.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="block text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-950/60 text-primary-600 dark:text-primary-400 flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-slate-900 dark:text-white">Address</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {personal.address}
              </p>
            </div>
          </div>

          <div className="p-8 rounded-2xl bg-gradient-to-r from-primary-600 to-accent-600 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="font-display text-2xl font-bold">
                Download Full Curriculum Vitae
              </h3>
              <p className="text-primary-100 text-sm sm:text-base">
                Includes complete list of conferences, FDPs, workshops, and NPTEL/Spoken Tutorial records.
              </p>
            </div>
            <a
              href={personal.resumeUrl}
              download={personal.resumeFileName}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-primary-700 font-semibold shadow-sm hover:bg-slate-50 transition-colors shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
