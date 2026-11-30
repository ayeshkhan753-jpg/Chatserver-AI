import React from 'react';
import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { TranslationContent } from '../data/translations';

interface ProblemSolutionProps {
  t: TranslationContent['problemSolution'];
}

export const ProblemSolution: React.FC<ProblemSolutionProps> = ({ t }) => {
  return (
    <section className="bg-slate-50 py-16 sm:py-20 dark:bg-[#0B1220]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#0B1426] sm:text-3xl text-balance dark:text-white">
            {t.heading}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            {t.subheading}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {t.items.map((pair, idx) => (
            <motion.article
              key={pair.problemTitle}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/90"
            >
              {/* Pain Point */}
              <div className="pb-5 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2 text-xs font-semibold text-rose-700 dark:text-rose-400">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.problemLabel}</span>
                </div>
                <h3 className="mt-2.5 text-lg font-semibold text-[#0B1426] dark:text-white">
                  {pair.problemTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {pair.problemDesc}
                </p>
              </div>

              {/* AI Solution */}
              <div className="pt-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#128C7E] dark:text-[#25D366]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.solutionLabel}</span>
                </div>
                <h4 className="mt-2.5 text-base font-semibold text-[#0B1426] dark:text-white">
                  {pair.solutionTitle}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pair.solutionDesc}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
