import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCheck, Play, RotateCcw } from 'lucide-react';
import { Lang } from '../types';
import { TranslationContent } from '../data/translations';

interface HeroSectionProps {
  lang: Lang;
  t: TranslationContent['hero'];
}

interface MockMessage {
  id: number;
  sender: 'customer' | 'bot';
  textEn: string;
  textUr: string;
  time: string;
}

const SCRIPTED_CHAT: MockMessage[] = [
  {
    id: 1,
    sender: 'customer',
    textEn: 'Salam! Is Chicken Biryani and Mint Margarita available right now?',
    textUr: 'سلام! کیا ابھی چکن بریانی اور منٹ مارگریٹا دستیاب ہیں؟',
    time: '8:14 PM',
  },
  {
    id: 2,
    sender: 'bot',
    textEn:
      'Walaikum Assalam! Yes, both are freshly available:\n• Chicken Biryani — PKR 550\n• Mint Margarita — PKR 280\nHow many servings would you like?',
    textUr:
      'وعلیکم السلام! جی ہاں، دونوں تازہ دستیاب ہیں:\n• چکن بریانی — 550 روپے\n• منٹ مارگریٹا — 280 روپے\nآپ کو کتنی پلیٹس چاہئیں؟',
    time: '8:14 PM',
  },
  {
    id: 3,
    sender: 'customer',
    textEn: '2 Chicken Biryani and 2 Mint Margarita for Gulberg III please.',
    textUr: '2 چکن بریانی اور 2 منٹ مارگریٹا گلبرگ 3 کے لیے بھیج دیں۔',
    time: '8:15 PM',
  },
  {
    id: 4,
    sender: 'bot',
    textEn:
      'Order Confirmed (#CS-4083)\n• 2x Chicken Biryani: PKR 1,100\n• 2x Mint Margarita: PKR 560\n• Delivery (Gulberg III): PKR 120\nTotal: PKR 1,780 · ETA 30 mins. Saved to kitchen sheet!',
    textUr:
      'آرڈر کنفرم ہو گیا (#CS-4083)\n• 2x چکن بریانی: 1,100 روپے\n• 2x منٹ مارگریٹا: 560 روپے\n• ڈلیوری (گلبرگ 3): 120 روپے\nکل بل: 1,780 روپے · متوقع وقت 30 منٹ۔ کچن کو اطلاع بھیج دی گئی!',
    time: '8:15 PM',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, t }) => {
  const [visibleCount, setVisibleCount] = useState<number>(1);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [cycleKey, setCycleKey] = useState<number>(0);

  useEffect(() => {
    setVisibleCount(1);
    setIsTyping(true);

    const timers: number[] = [];

    timers.push(
      window.setTimeout(() => {
        setIsTyping(false);
        setVisibleCount(2);
      }, 1100)
    );

    timers.push(
      window.setTimeout(() => {
        setVisibleCount(3);
        setIsTyping(true);
      }, 2800)
    );

    timers.push(
      window.setTimeout(() => {
        setIsTyping(false);
        setVisibleCount(4);
      }, 4000)
    );

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [cycleKey]);

  const handleReplay = () => {
    setCycleKey((prev) => prev + 1);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 bg-white py-14 sm:py-20 lg:py-24 dark:border-slate-800/80 dark:bg-[#070D19]"
    >
      {/* Subtle architectural grid tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,211,102,0.08),transparent_48%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(37,211,102,0.10),transparent_48%)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <p className="mb-4 text-sm font-semibold tracking-normal text-[#128C7E] dark:text-[#25D366]">
            {t.eyebrow}
          </p>

          <h1 className="max-w-2xl text-[clamp(2.15rem,4.2vw,3.6rem)] font-extrabold leading-[1.12] tracking-tight text-[#0B1426] text-balance dark:text-white">
            {t.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {t.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#07131E] shadow-sm transition-all duration-150 hover:bg-[#1ebe5b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1426]"
            >
              <span>{t.startTrial}</span>
              <ArrowRight
                className={`h-4 w-4 ${lang === 'ur' ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </a>

            <a
              href="#demo"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1426] transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
            >
              <Play className="h-4 w-4 fill-current text-[#128C7E] dark:text-[#25D366]" aria-hidden="true" />
              <span>{t.watchDemo}</span>
            </a>
          </div>

          <p className="mt-7 text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.trustLine}
          </p>
        </motion.div>

        {/* Right Animated Phone Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="mx-auto max-w-[390px] rounded-[28px] border border-slate-200 bg-[#0B1426] p-2.5 shadow-xl dark:border-slate-700/80 dark:bg-slate-900">
            <div className="overflow-hidden rounded-[22px] bg-white dark:bg-[#0B141A]">
              {/* WhatsApp Header */}
              <div className="flex items-center justify-between gap-3 bg-[#075E54] px-4 py-3 text-white dark:bg-[#1F2C34]">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-xs font-extrabold text-[#07131E]">
                    CS
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">
                      {t.mockupHeaderTitle}
                    </p>
                    <p className="truncate text-[11px] text-emerald-100/90">
                      {t.mockupHeaderSub}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleReplay}
                  aria-label={t.replayLabel}
                  title={t.replayLabel}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Chat Thread */}
              <div className="whatsapp-pattern-light dark:whatsapp-pattern-dark flex h-[370px] flex-col justify-end gap-2.5 overflow-y-auto p-3.5">
                {SCRIPTED_CHAT.slice(0, visibleCount).map((msg) => {
                  const isCustomer = msg.sender === 'customer';
                  const body = lang === 'ur' ? msg.textUr : msg.textEn;

                  return (
                    <motion.div
                      key={`${cycleKey}-${msg.id}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className={`flex ${isCustomer ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed shadow-xs whitespace-pre-line ${
                          isCustomer
                            ? 'rounded-br-sm bg-[#D9FDD3] text-slate-900 dark:bg-[#005C4B] dark:text-slate-100'
                            : 'rounded-bl-sm bg-white text-slate-800 dark:bg-[#202C33] dark:text-slate-100'
                        }`}
                      >
                        <p>{body}</p>
                        <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-slate-500 dark:text-slate-400">
                          <span className="tabular-nums-ltr">{msg.time}</span>
                          {isCustomer && (
                            <CheckCheck className="h-3 w-3 text-[#0284C7] dark:text-[#53BDEB]" aria-hidden="true" />
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm bg-white px-3.5 py-2.5 shadow-xs dark:bg-[#202C33]">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.2s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.1s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
