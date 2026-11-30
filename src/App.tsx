/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { DashboardPreview } from './components/DashboardPreview';
import { FaqSection } from './components/FaqSection';
import { FeaturesGrid } from './components/FeaturesGrid';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowItWorks } from './components/HowItWorks';
import { LiveDemo } from './components/LiveDemo';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ProblemSolution } from './components/ProblemSolution';
import { TestimonialsSection } from './components/TestimonialsSection';
import { INITIAL_DASHBOARD_ORDERS } from './data/menuData';
import { TRANSLATIONS } from './data/translations';
import { DashboardOrder, Lang, Theme } from './types';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<Theme>('light');
  const [orders, setOrders] = useState<DashboardOrder[]>(INITIAL_DASHBOARD_ORDERS);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  // Sync HTML dir and lang attributes for seamless Urdu RTL layout
  useEffect(() => {
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  // Sync dark mode class on root <html> element
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const t = TRANSLATIONS[lang];

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleOrderPlaced = (newOrder: DashboardOrder) => {
    setOrders((prev) => [newOrder, ...prev]);
  };

  const handleCompleteOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: 'completed' } : order
      )
    );
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors duration-200 dark:bg-[#070D19] dark:text-slate-100">
      <Navbar
        lang={lang}
        onToggleLang={setLang}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        t={t.nav}
      />

      <main>
        <HeroSection lang={lang} t={t.hero} />
        <ProblemSolution t={t.problemSolution} />
        <FeaturesGrid t={t.features} />
        <HowItWorks t={t.howItWorks} />
        <LiveDemo lang={lang} t={t.demo} onOrderPlaced={handleOrderPlaced} />
        <DashboardPreview
          lang={lang}
          t={t.dashboard}
          orders={orders}
          onCompleteOrder={handleCompleteOrder}
        />
        <PricingSection t={t.pricing} onSelectPlan={setSelectedPlan} />
        <TestimonialsSection t={t.testimonials} />
        <FaqSection t={t.faq} />
        <ContactSection lang={lang} t={t.contact} selectedPlan={selectedPlan} />
      </main>

      <Footer t={t.footer} navT={t.nav} />
    </div>
  );
}
