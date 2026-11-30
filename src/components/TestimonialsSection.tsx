import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { TranslationContent } from '../data/translations';

interface TestimonialsSectionProps {
  t: TranslationContent['testimonials'];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ t }) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section className="border-y border-slate-200/80 bg-slate-50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0B1220]">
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
          {t.items.map((item) => {
            const initials = item.name
              .split(' ')
              .slice(0, 2)
              .map((part) => part[0])
              .join('');
            const imageFailed = failedImages[item.name];

            return (
              <article
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/90"
              >
                <div>
                  {/* 5-Star Rating */}
                  <div className="flex items-center gap-1 text-amber-500" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <p className="text-xs font-semibold text-[#128C7E] dark:text-[#25D366]">
                    {item.metric}
                  </p>

                  <div className="mt-3 flex items-center gap-3">
                    {imageFailed ? (
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0B1426] text-xs font-bold text-white dark:bg-[#25D366] dark:text-[#07131E]">
                        {initials}
                      </div>
                    ) : (
                      <img
                        src={item.image}
                        alt={`${item.name}, ${item.role} at ${item.restaurant}`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.name]: true }))
                        }
                        className="h-11 w-11 shrink-0 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#0B1426] dark:text-white">
                        {item.name}
                      </p>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {item.restaurant} · {item.city}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
