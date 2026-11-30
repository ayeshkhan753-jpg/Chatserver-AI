import React, { useEffect, useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { TranslationContent } from '../data/translations';
import { Lang } from '../types';

interface ContactSectionProps {
  lang: Lang;
  t: TranslationContent['contact'];
  selectedPlan: string | null;
}

interface FormErrors {
  name?: string;
  restaurant?: string;
  phone?: string;
  message?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  lang,
  t,
  selectedPlan,
}) => {
  const [name, setName] = useState('');
  const [restaurant, setRestaurant] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedPlan && !message) {
      setMessage(`${t.selectedPlanPrefix} ${selectedPlan}`);
    }
  }, [selectedPlan, t.selectedPlanPrefix]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = t.errors.name;
    }
    if (restaurant.trim().length < 2) {
      nextErrors.restaurant = t.errors.restaurant;
    }

    const cleanedPhone = phone.replace(/[\s\-()]/g, '');
    const validPhone = /^(\+?\d{10,15}|03\d{9})$/.test(cleanedPhone);
    if (!validPhone) {
      nextErrors.phone = t.errors.phone;
    }

    if (message.trim().length < 10) {
      nextErrors.message = t.errors.message;
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setRestaurant('');
    setPhone('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200/80 bg-slate-50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0B1220]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 rounded-3xl bg-[#0B1426] p-6 text-white sm:p-10 lg:grid-cols-12 lg:items-center dark:border dark:border-slate-800 dark:bg-[#0F1B33]">
          {/* CTA Banner Copy */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#25D366]">{t.ctaHighlight}</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
              {t.ctaHeading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {t.ctaSubheading}
            </p>
          </div>

          {/* Contact Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white p-6 text-slate-900 sm:p-7 dark:bg-slate-900 dark:text-slate-100">
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-[#128C7E] dark:bg-emerald-950/60 dark:text-[#25D366]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#0B1426] dark:text-white">
                    {t.successTitle}
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {t.successBody}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-[#0B1426] transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800"
                  >
                    {t.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#0B1426] dark:text-white">
                      {t.formHeading}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {t.formSubheading}
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        {t.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder={t.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#25D366] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-restaurant"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        {t.restaurantLabel}
                      </label>
                      <input
                        id="contact-restaurant"
                        type="text"
                        value={restaurant}
                        onChange={(e) => {
                          setRestaurant(e.target.value);
                          if (errors.restaurant) {
                            setErrors((prev) => ({ ...prev, restaurant: undefined }));
                          }
                        }}
                        placeholder={t.restaurantPlaceholder}
                        aria-invalid={Boolean(errors.restaurant)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#25D366] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                      />
                      {errors.restaurant && (
                        <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                          {errors.restaurant}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {t.phoneLabel}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder={t.phonePlaceholder}
                      aria-invalid={Boolean(errors.phone)}
                      className="tabular-nums-ltr mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#25D366] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {t.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      placeholder={t.messagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#25D366] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-[#07131E] transition-colors hover:bg-[#1ebe5b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1426]"
                  >
                    <span>{t.submitBtn}</span>
                    <Send
                      className={`h-4 w-4 ${lang === 'ur' ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
