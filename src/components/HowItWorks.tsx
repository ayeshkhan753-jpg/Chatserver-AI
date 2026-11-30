import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { TranslationContent } from '../data/translations';

interface HowItWorksProps {
  t: TranslationContent['howItWorks'];
}

const STEP_ICONS = [MessageCircle, Sparkles, ShieldCheck, CheckCircle2];

export const HowItWorks: React.FC<HowItWorksProps> = ({ t }) => {
  return (
    <section
      id="how-it-works"
      className="border-y border-slate-200/80 bg-slate-50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0B1220]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#0B1426] sm:text-3xl text-balance dark:text-white">
            {t.heading}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            {t.subheading}
          </p>
        </div>

        <div className="relative mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-9 right-10 left-10 hidden h-px bg-slate-200 dark:bg-slate-800 lg:block"
          />

          {t.steps.map((step, index) => {
            const Icon = STEP_ICONS[index] || CheckCircle2;
            return (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/90"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1426] text-[#25D366] dark:bg-[#25D366] dark:text-[#07131E]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="tabular-nums-ltr text-sm font-bold text-slate-400 dark:text-slate-500">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 text-base font-semibold text-[#0B1426] dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {step.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
