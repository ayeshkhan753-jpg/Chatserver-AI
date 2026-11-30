import React from 'react';
import { Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle } from 'lucide-react';
import { TranslationContent } from '../data/translations';

interface FooterProps {
  t: TranslationContent['footer'];
  navT: TranslationContent['nav'];
}

export const Footer: React.FC<FooterProps> = ({ t, navT }) => {
  return (
    <>
      <footer className="border-t border-slate-200 bg-white py-12 dark:border-slate-800 dark:bg-[#070D19]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <a
                href="#top"
                className="inline-flex items-center gap-2.5 text-lg font-bold text-[#0B1426] dark:text-white"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#25D366] text-[#07131E]">
                  <MessageCircle className="h-4 w-4 stroke-[2.4]" aria-hidden="true" />
                </span>
                <span>ChatServe AI</span>
              </a>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {t.tagline}
              </p>

              <div className="mt-5 flex items-center gap-3">
                <a
                  href="#contact"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-[#25D366] hover:text-[#0B1426] dark:border-slate-800 dark:text-slate-400 dark:hover:text-white"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-[#25D366] hover:text-[#0B1426] dark:border-slate-800 dark:text-slate-400 dark:hover:text-white"
                >
                  <Facebook className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-[#25D366] hover:text-[#0B1426] dark:border-slate-800 dark:text-slate-400 dark:hover:text-white"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                {t.quickLinksTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <a href="#features" className="hover:text-[#0B1426] dark:hover:text-white">
                    {navT.features}
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-[#0B1426] dark:hover:text-white">
                    {navT.howItWorks}
                  </a>
                </li>
                <li>
                  <a href="#demo" className="hover:text-[#0B1426] dark:hover:text-white">
                    {navT.demo}
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-[#0B1426] dark:hover:text-white">
                    {navT.pricing}
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#0B1426] dark:hover:text-white">
                    {navT.faq}
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                {t.contactTitle}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-[#128C7E] dark:text-[#25D366]" aria-hidden="true" />
                  <span>{t.cityLine}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#128C7E] dark:text-[#25D366]" aria-hidden="true" />
                  <a
                    href={`mailto:${t.emailLine}`}
                    className="hover:text-[#0B1426] dark:hover:text-white"
                  >
                    {t.emailLine}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <p>{t.copyright}</p>
          </div>
        </div>
      </footer>

      {/* Compact Floating WhatsApp Action Button (links smoothly to Live Simulator) */}
      <a
        href="#demo"
        aria-label={t.floatingCta}
        className="fixed bottom-5 end-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-xs font-bold text-[#07131E] shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#1ebe5b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1426]"
      >
        <MessageCircle className="h-4 w-4 stroke-[2.4]" aria-hidden="true" />
        <span className="hidden sm:inline">{t.floatingCta}</span>
      </a>
    </>
  );
};
