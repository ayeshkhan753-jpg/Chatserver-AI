import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { TranslationContent } from '../data/translations';

interface PricingSectionProps {
  t: TranslationContent['pricing'];
  onSelectPlan: (planName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ t, onSelectPlan }) => {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="bg-white py-16 sm:py-20 dark:bg-[#070D19]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold tracking-tight text-[#0B1426] sm:text-3xl text-balance dark:text-white">
              {t.heading}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              {t.subheading}
            </p>
          </div>

          {/* Monthly / Yearly Billing Toggle */}
          <div
            role="group"
            aria-label="Billing cycle"
            className="inline-flex items-center self-start rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-900"
          >
            <button
              type="button"
              onClick={() => setYearly(false)}
              aria-pressed={!yearly}
              className={`rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                !yearly
                  ? 'bg-white text-[#0B1426] shadow-xs dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 hover:text-[#0B1426] dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {t.monthly}
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              aria-pressed={yearly}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                yearly
                  ? 'bg-white text-[#0B1426] shadow-xs dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 hover:text-[#0B1426] dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <span>{t.yearly}</span>
              <span className="text-[11px] font-bold text-[#128C7E] dark:text-[#25D366]">
                {t.saveBadge}
              </span>
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {t.plans.map((plan) => {
            const price = yearly ? plan.yearlyMonthlyPkr : plan.monthlyPkr;
            const isPopular = Boolean(plan.popular);

            return (
              <article
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-colors ${
                  isPopular
                    ? 'border-[#25D366] bg-[#0B1426] text-white dark:bg-[#0E1A2F]'
                    : 'border-slate-200 bg-white text-[#0B1426] dark:border-slate-800 dark:bg-slate-900/80 dark:text-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-bold">{plan.name}</h3>
                    {isPopular && (
                      <span className="text-xs font-bold text-[#25D366]">
                        {t.popularLabel}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-1.5 text-sm ${
                      isPopular ? 'text-slate-300' : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {plan.audience}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="tabular-nums-ltr text-3xl font-extrabold tracking-tight sm:text-4xl">
                      PKR {price.toLocaleString('en-PK')}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        isPopular ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {t.perMonth}
                    </span>
                  </div>

                  {yearly && (
                    <p
                      className={`mt-1 text-xs ${
                        isPopular ? 'text-emerald-300' : 'text-[#128C7E] dark:text-[#25D366]'
                      }`}
                    >
                      {t.billedYearly}
                    </p>
                  )}

                  <ul className="mt-6 space-y-3 border-t border-slate-200/20 pt-6 text-sm">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isPopular ? 'text-[#25D366]' : 'text-[#128C7E] dark:text-[#25D366]'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={
                            isPopular ? 'text-slate-100' : 'text-slate-700 dark:text-slate-300'
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  onClick={() => onSelectPlan(plan.name)}
                  className={`mt-8 inline-flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-bold transition-colors ${
                    isPopular
                      ? 'bg-[#25D366] text-[#07131E] hover:bg-[#1ebe5b]'
                      : 'border border-slate-300 bg-slate-50 text-[#0B1426] hover:border-slate-400 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700'
                  }`}
                >
                  {t.ctaLabel}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
