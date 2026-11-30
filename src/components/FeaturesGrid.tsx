import React from 'react';
import { motion } from 'motion/react';
import {
  BellRing,
  Calculator,
  CheckCircle2,
  ClipboardList,
  FileSpreadsheet,
  Headphones,
  Languages,
  TrendingUp,
} from 'lucide-react';
import { TranslationContent } from '../data/translations';

interface FeaturesGridProps {
  t: TranslationContent['features'];
}

const FEATURE_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  support: Headphones,
  form: ClipboardList,
  validation: Calculator,
  confirm: CheckCircle2,
  notify: BellRing,
  sheets: FileSpreadsheet,
  summary: TrendingUp,
  multilang: Languages,
};

export const FeaturesGrid: React.FC<FeaturesGridProps> = ({ t }) => {
  return (
    <section id="features" className="bg-white py-16 sm:py-20 dark:bg-[#070D19]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#0B1426] sm:text-3xl text-balance dark:text-white">
            {t.heading}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            {t.subheading}
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.cards.map((card, index) => {
            const Icon = FEATURE_ICON_MAP[card.id] || CheckCircle2;
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="group rounded-2xl border border-slate-200 bg-white p-5 transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-slate-700"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#128C7E] transition-colors duration-150 group-hover:bg-[#25D366] group-hover:text-[#07131E] dark:bg-emerald-950/60 dark:text-[#25D366]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="mt-4 text-base font-semibold text-[#0B1426] dark:text-white">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {card.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
