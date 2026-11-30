import { Lang } from '../types';

export interface TranslationContent {
  nav: {
    features: string;
    howItWorks: string;
    demo: string;
    pricing: string;
    faq: string;
    getDemo: string;
    menuLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    startTrial: string;
    watchDemo: string;
    trustLine: string;
    mockupHeaderTitle: string;
    mockupHeaderSub: string;
    replayLabel: string;
  };
  problemSolution: {
    heading: string;
    subheading: string;
    problemLabel: string;
    solutionLabel: string;
    items: Array<{
      problemTitle: string;
      problemDesc: string;
      solutionTitle: string;
      solutionDesc: string;
    }>;
  };
  features: {
    heading: string;
    subheading: string;
    cards: Array<{
      title: string;
      description: string;
      id: string;
    }>;
  };
  howItWorks: {
    heading: string;
    subheading: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  demo: {
    heading: string;
    subheading: string;
    botName: string;
    botStatus: string;
    resetBtn: string;
    inputPlaceholder: string;
    sendBtn: string;
    suggestions: string[];
    formTitle: string;
    formNameLabel: string;
    formNamePlaceholder: string;
    formAreaLabel: string;
    formAreaPlaceholder: string;
    formSubmit: string;
    formValidationError: string;
    subtotalLabel: string;
    deliveryLabel: string;
    totalLabel: string;
    initialGreeting: string;
  };
  dashboard: {
    heading: string;
    subheading: string;
    liveSyncNote: string;
    kpiOrders: string;
    kpiRevenue: string;
    kpiAvgOrder: string;
    kpiReplyTime: string;
    replyTimeValue: string;
    chartTitleToday: string;
    chartTitleWeek: string;
    toggleToday: string;
    toggleWeek: string;
    topItemsTitle: string;
    ordersTableTitle: string;
    filterAll: string;
    filterPending: string;
    filterCompleted: string;
    colOrder: string;
    colCustomer: string;
    colItems: string;
    colTotal: string;
    colStatus: string;
    colAction: string;
    statusPending: string;
    statusCompleted: string;
    markDone: string;
    doneLabel: string;
    emptyOrders: string;
  };
  pricing: {
    heading: string;
    subheading: string;
    monthly: string;
    yearly: string;
    saveBadge: string;
    perMonth: string;
    billedYearly: string;
    popularLabel: string;
    ctaLabel: string;
    plans: Array<{
      id: string;
      name: string;
      audience: string;
      monthlyPkr: number;
      yearlyMonthlyPkr: number;
      features: string[];
      popular?: boolean;
    }>;
  };
  testimonials: {
    heading: string;
    subheading: string;
    items: Array<{
      name: string;
      role: string;
      restaurant: string;
      city: string;
      quote: string;
      metric: string;
      image: string;
    }>;
  };
  faq: {
    heading: string;
    subheading: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  contact: {
    ctaHeading: string;
    ctaSubheading: string;
    ctaHighlight: string;
    formHeading: string;
    formSubheading: string;
    nameLabel: string;
    namePlaceholder: string;
    restaurantLabel: string;
    restaurantPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    selectedPlanPrefix: string;
    submitBtn: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
    errors: {
      name: string;
      restaurant: string;
      phone: string;
      message: string;
    };
  };
  footer: {
    tagline: string;
    quickLinksTitle: string;
    productTitle: string;
    contactTitle: string;
    cityLine: string;
    emailLine: string;
    copyright: string;
    floatingCta: string;
  };
}

export const TRANSLATIONS: Record<Lang, TranslationContent> = {
  en: {
    nav: {
      features: 'Features',
      howItWorks: 'How It Works',
      demo: 'Demo',
      pricing: 'Pricing',
      faq: 'FAQ',
      getDemo: 'Get Free Demo',
      menuLabel: 'Toggle navigation menu',
    },
    hero: {
      eyebrow: 'Built for Pakistani Restaurants, Cafes & Cloud Kitchens',
      headline: 'Let AI Take Orders on WhatsApp While You Cook',
      subheadline:
        'ChatServe AI replies to every customer in seconds, collects complete food orders inside WhatsApp, calculates totals in PKR, and logs every ticket straight to your kitchen.',
      startTrial: 'Start Free Trial',
      watchDemo: 'Watch Demo',
      trustLine: 'Supports English, Urdu, and Roman Urdu · Works with WhatsApp Business · Zero commission per order',
      mockupHeaderTitle: 'Lahore Spice Kitchen · AI',
      mockupHeaderSub: 'Automated WhatsApp Order Desk',
      replayLabel: 'Replay chat',
    },
    problemSolution: {
      heading: 'Stop Losing Dinner Rush Orders to Busy Phones',
      subheading:
        'When your kitchen is packed, manual WhatsApp replies fall behind. ChatServe AI handles every message accurately so your staff can focus on cooking.',
      problemLabel: 'Common Bottleneck',
      solutionLabel: 'ChatServe AI Solution',
      items: [
        {
          problemTitle: 'Missed Messages During Peak Hours',
          problemDesc:
            'Between 8 PM and 11 PM, dozens of hungry customers message at once. Unanswered chats mean lost orders to competitors.',
          solutionTitle: 'Instant Replies Under 2 Seconds',
          solutionDesc:
            'ChatServe AI greets every customer immediately—even if 50 people message at the exact same minute.',
        },
        {
          problemTitle: 'Manual Order Mistakes & Wrong Totals',
          problemDesc:
            'Hand-typing items, quantities, and delivery charges leads to missing drinks, wrong addresses, and miscalculated PKR bills.',
          solutionTitle: 'Validated In-Chat Order Form',
          solutionDesc:
            'Customers select exact dishes and quantities inside WhatsApp. Totals, delivery fees, and area details are verified automatically.',
        },
        {
          problemTitle: 'Slow Back-and-Forth Conversations',
          problemDesc:
            'Staff waste hours sending menu photos, answering "is biryani available?", and confirming opening timings one by one.',
          solutionTitle: '24/7 Smart Menu & Support Desk',
          solutionDesc:
            'AI answers menu, price, spice level, and timing questions instantly in Urdu, Roman Urdu, or English.',
        },
      ],
    },
    features: {
      heading: 'Everything Your Restaurant Needs on WhatsApp',
      subheading:
        'Designed around real Pakistani restaurant workflows—from front-desk inquiry to Google Sheets kitchen tracking.',
      cards: [
        {
          id: 'support',
          title: 'AI Customer Support',
          description:
            'Instantly answers questions about today’s menu, item prices in PKR, branch timings, and live dish availability.',
        },
        {
          id: 'form',
          title: 'Smart Order Form Inside WhatsApp',
          description:
            'Customers pick items, portions, and delivery area without leaving WhatsApp or downloading any extra app.',
        },
        {
          id: 'validation',
          title: 'Automatic Validation & PKR Totals',
          description:
            'Checks stock availability, enforces minimum order rules, adds delivery charges, and computes exact PKR totals.',
        },
        {
          id: 'confirm',
          title: 'Instant Customer Confirmation',
          description:
            'Sends a clear itemized receipt with order ID and estimated preparation time the moment an order is placed.',
        },
        {
          id: 'notify',
          title: 'Instant Owner & Kitchen Alert',
          description:
            'Pings the owner or kitchen manager on WhatsApp and the web dashboard as soon as a verified order arrives.',
        },
        {
          id: 'sheets',
          title: 'Automatic Google Sheets Sync',
          description:
            'Every confirmed order is logged automatically into your Google Sheet with customer phone, items, area, and PKR amount.',
        },
        {
          id: 'summary',
          title: 'Daily Sales Summary',
          description:
            'Receive an end-of-night report showing total orders, gross PKR revenue, and your top-selling dishes.',
        },
        {
          id: 'multilang',
          title: 'Urdu, Roman Urdu & English',
          description:
            'Understands "2 chicken biryani bhej dein", pure Urdu script, or English—and replies naturally in the customer’s language.',
        },
      ],
    },
    howItWorks: {
      heading: 'From First Message to Kitchen Ticket in Four Steps',
      subheading: 'No complicated POS hardware or customer app downloads required.',
      steps: [
        {
          number: '01',
          title: 'Customer Sends a Message',
          description:
            'A hungry customer messages your restaurant WhatsApp number in English, Urdu, or Roman Urdu asking for the menu or food.',
        },
        {
          number: '02',
          title: 'AI Replies Instantly',
          description:
            'ChatServe AI responds within seconds with live menu availability, PKR prices, and an interactive in-chat order form.',
        },
        {
          number: '03',
          title: 'Order Is Validated',
          description:
            'The system checks dish availability, verifies delivery neighborhood and contact details, and calculates the exact PKR bill.',
        },
        {
          number: '04',
          title: 'Order Is Confirmed & Saved',
          description:
            'Customer receives an itemized confirmation, your kitchen gets notified immediately, and the row is saved to Google Sheets.',
        },
      ],
    },
    demo: {
      heading: 'Try the Interactive WhatsApp Simulator',
      subheading:
        'Tap a quick prompt or type in English or Roman Urdu (e.g. "biryani hai?") to test how ChatServe AI handles real orders.',
      botName: 'ChatServe AI · Spice Garden',
      botStatus: 'Automated Order Assistant',
      resetBtn: 'Reset Chat',
      inputPlaceholder: 'Type a message or tap a suggestion below...',
      sendBtn: 'Send',
      suggestions: [
        "What's on the menu?",
        'Is Chicken Biryani available?',
        'I want to order',
        'Biryani aur Zinger bhej dein',
      ],
      formTitle: 'Smart WhatsApp Order Form',
      formNameLabel: 'Your Name',
      formNamePlaceholder: 'e.g. Ali Raza',
      formAreaLabel: 'Delivery Area',
      formAreaPlaceholder: 'e.g. Gulberg III, Lahore',
      formSubmit: 'Confirm Order',
      formValidationError: 'Please add at least 1 dish and enter your name & delivery area.',
      subtotalLabel: 'Subtotal',
      deliveryLabel: 'Delivery Fee',
      totalLabel: 'Total Payable',
      initialGreeting:
        'Assalam-o-Alaikum! Welcome to Spice Garden. Ask me about our menu, dish availability, timings, or tap "I want to order" to place a delivery order.',
    },
    dashboard: {
      heading: 'Real-Time Owner Dashboard Preview',
      subheading:
        'Track every WhatsApp order, monitor daily PKR sales, and mark kitchen tickets completed—orders you place in the demo above appear right here.',
      liveSyncNote: 'Synced with Google Sheets & WhatsApp',
      kpiOrders: "Today's Orders",
      kpiRevenue: 'Total Revenue',
      kpiAvgOrder: 'Average Order Value',
      kpiReplyTime: 'Avg AI Reply Time',
      replyTimeValue: '1.4 sec',
      chartTitleToday: 'Hourly Orders (Today)',
      chartTitleWeek: 'Weekly Revenue (PKR)',
      toggleToday: 'Today',
      toggleWeek: '7 Days',
      topItemsTitle: 'Top-Selling Dishes',
      ordersTableTitle: 'Live Kitchen Order Queue',
      filterAll: 'All',
      filterPending: 'Pending',
      filterCompleted: 'Completed',
      colOrder: 'Order ID',
      colCustomer: 'Customer & Area',
      colItems: 'Items',
      colTotal: 'Amount',
      colStatus: 'Status',
      colAction: 'Kitchen',
      statusPending: 'Pending',
      statusCompleted: 'Completed',
      markDone: 'Complete',
      doneLabel: 'Served',
      emptyOrders: 'No orders match this status filter right now.',
    },
    pricing: {
      heading: 'Simple, Transparent Pricing in PKR',
      subheading: 'Zero per-order commissions. Keep 100% of every biryani and burger you sell.',
      monthly: 'Monthly',
      yearly: 'Yearly',
      saveBadge: 'Save 20%',
      perMonth: '/month',
      billedYearly: 'billed yearly',
      popularLabel: 'Most Popular',
      ctaLabel: 'Choose Plan',
      plans: [
        {
          id: 'starter',
          name: 'Starter',
          audience: 'For cafes, bakeries & single-kitchen startups',
          monthlyPkr: 4900,
          yearlyMonthlyPkr: 3920,
          features: [
            'Up to 600 WhatsApp orders / month',
            '1 WhatsApp Business number',
            'Urdu, Roman Urdu & English AI replies',
            'Automatic PKR bill calculation',
            'Google Sheets order logging',
          ],
        },
        {
          id: 'growth',
          name: 'Growth',
          audience: 'For busy dine-in & delivery restaurants',
          monthlyPkr: 9900,
          yearlyMonthlyPkr: 7920,
          popular: true,
          features: [
            'Up to 2,500 WhatsApp orders / month',
            'Up to 2 branch numbers',
            'Smart in-chat order form & menu sync',
            'Instant owner alerts & daily sales summary',
            'Priority WhatsApp onboarding support',
          ],
        },
        {
          id: 'pro',
          name: 'Pro',
          audience: 'For multi-branch chains & cloud kitchens',
          monthlyPkr: 18900,
          yearlyMonthlyPkr: 15120,
          features: [
            'Unlimited WhatsApp orders',
            'Up to 5 branches with area routing',
            'Custom POS / webhook & Google Sheets sync',
            'Branch-wise revenue & staff analytics',
            'Dedicated account manager',
          ],
        },
      ],
    },
    testimonials: {
      heading: 'Trusted by Kitchens Across Pakistan',
      subheading: 'See how local restaurants cut missed orders and speed up dinner rush service.',
      items: [
        {
          name: 'Tariq Mahmood',
          role: 'Owner',
          restaurant: 'Lahore Darbar Kitchen',
          city: 'Lahore',
          quote:
            'Before ChatServe AI, we missed 15 to 20 WhatsApp messages every Friday night. Now every customer gets the menu and confirms their biryani order in under a minute.',
          metric: '+38% WhatsApp orders in 60 days',
          image: '/src/assets/images/owner_tariq_lahore_1796032088675.jpg',
        },
        {
          name: 'Ayesha Siddiqui',
          role: 'Founder',
          restaurant: 'The Flour & Co. Bakery',
          city: 'Karachi',
          quote:
            'Our customers love typing in Roman Urdu. The bot calculates cake and platter totals without a single mistake and logs everything neatly into our Google Sheet.',
          metric: 'Zero manual billing errors',
          image: '/src/assets/images/owner_ayesha_karachi_1796032090122.jpg',
        },
        {
          name: 'Bilal Ahmed Khan',
          role: 'Managing Partner',
          restaurant: "Khan's Cloud Kitchen",
          city: 'Islamabad',
          quote:
            'Instead of paying 25% commission to delivery apps, we redirect regulars to our WhatsApp. ChatServe AI handles the entire order flow while my chefs focus on the grill.',
          metric: 'PKR 185,000 saved monthly in fees',
          image: '/src/assets/images/owner_bilal_islamabad_1796032090356.jpg',
        },
      ],
    },
    faq: {
      heading: 'Frequently Asked Questions',
      subheading: 'Clear answers about setup, WhatsApp requirements, languages, and pricing.',
      items: [
        {
          question: 'How fast can we set up ChatServe AI for our restaurant?',
          answer:
            'Most restaurants go live within 24 hours. Share your menu PDF or list with PKR prices and delivery areas, and our team configures your WhatsApp assistant and Google Sheet sync for you.',
        },
        {
          question: 'Do we need the official WhatsApp Business API?',
          answer:
            'Yes, ChatServe AI connects safely through Meta-approved WhatsApp Business API so your number never gets blocked during peak dinner hours. We handle the entire verification and onboarding step-by-step.',
        },
        {
          question: 'Does it really understand Roman Urdu and Urdu script?',
          answer:
            'Yes. Customers can message in English ("2 zinger burgers"), Roman Urdu ("half karahi aur 2 mint margarita bhej dein"), or Urdu script. The AI understands local dish names, portions, and area names accurately.',
        },
        {
          question: 'How do I receive orders in my kitchen?',
          answer:
            'Orders appear immediately in your ChatServe Owner Dashboard, trigger an instant WhatsApp alert to your kitchen manager, and add a clean row to your connected Google Sheet.',
        },
        {
          question: 'Can I mark an item out of stock during the day?',
          answer:
            'Yes. With one tap in your dashboard or a quick message from the owner number, you can pause any dish (such as Seekh Kebab or Biryani) and the AI stops taking orders for it immediately.',
        },
        {
          question: 'Is our customer and sales data secure?',
          answer:
            'All messages and order records are encrypted in transit and stored securely. Your customer phone numbers and sales history belong strictly to your restaurant and are never shared with third parties.',
        },
        {
          question: 'Can I cancel or switch plans anytime?',
          answer:
            'Yes. There are no long-term lock-in contracts on monthly plans. You can upgrade, downgrade, or cancel before your next billing date with zero penalty.',
        },
      ],
    },
    contact: {
      ctaHeading: 'Ready to Automate Your WhatsApp Orders?',
      ctaSubheading:
        'Book a personalized 15-minute walkthrough with your own restaurant menu. Go live in 24 hours with a 7-day free trial.',
      ctaHighlight: '7-Day Free Trial · Free Menu Setup · Cancel Anytime',
      formHeading: 'Request Your Free Demo',
      formSubheading: 'Leave your details and our onboarding team will message you on WhatsApp.',
      nameLabel: 'Your Full Name',
      namePlaceholder: 'e.g. Tariq Mahmood',
      restaurantLabel: 'Restaurant / Cafe Name',
      restaurantPlaceholder: 'e.g. Lahore Spice Kitchen',
      phoneLabel: 'WhatsApp Phone Number',
      phonePlaceholder: '+92 300 1234567',
      messageLabel: 'Tell us about your daily orders or branches',
      messagePlaceholder: 'We handle ~60 delivery orders daily in Lahore and want Google Sheets sync.',
      selectedPlanPrefix: 'Selected plan:',
      submitBtn: 'Request Free Demo',
      successTitle: 'Demo Request Received!',
      successBody:
        'Thank you! Our team will reach out on your WhatsApp number within 2 business hours with a custom demo tailored to your menu.',
      sendAnother: 'Submit Another Request',
      errors: {
        name: 'Please enter your full name (at least 2 characters).',
        restaurant: 'Please enter your restaurant or kitchen name.',
        phone: 'Enter a valid phone number (e.g. 03001234567 or +92 300 1234567).',
        message: 'Please include a short note about your restaurant (at least 10 characters).',
      },
    },
    footer: {
      tagline:
        'WhatsApp AI order automation built for restaurants, bakeries, cafes, and cloud kitchens across Pakistan and South Asia.',
      quickLinksTitle: 'Navigation',
      productTitle: 'Capabilities',
      contactTitle: 'Support & Reach',
      cityLine: 'Lahore · Karachi · Islamabad',
      emailLine: 'hello@chatserve.ai',
      copyright: '© 2026 ChatServe AI. All rights reserved.',
      floatingCta: 'Try AI Chat',
    },
  },
  ur: {
    nav: {
      features: 'خصوصیات',
      howItWorks: 'طریقہ کار',
      demo: 'لائیو ڈیمو',
      pricing: 'پیکجز',
      faq: 'سوالات',
      getDemo: 'مفت ڈیمو لیں',
      menuLabel: 'مینو کھولیں یا بند کریں',
    },
    hero: {
      eyebrow: 'پاکستانی ریسٹورنٹس، کیفے اور کلاؤڈ کچنز کے لیے خاص نظام',
      headline: 'آپ کھانا پکائیں، واٹس ایپ پر آرڈرز AI خود لے گا',
      subheadline:
        'چیٹ سرو AI ہر گاہک کو چند سیکنڈ میں جواب دیتا ہے، واٹس ایپ کے اندر مکمل آرڈر لیتا ہے، روپے میں بل بناتا ہے اور سیدھا کچن کو بھیجتا ہے۔',
      startTrial: 'مفت آزمائش شروع کریں',
      watchDemo: 'ڈیمو دیکھیں',
      trustLine: 'انگلش، اردو اور رومن اردو سپورٹ · واٹس ایپ بزنس کے ساتھ ہم آہنگ · آرڈر پر کوئی کمیشن نہیں',
      mockupHeaderTitle: 'لاہور اسپائس کچن · AI',
      mockupHeaderSub: 'خودکار واٹس ایپ آرڈر ڈیسک',
      replayLabel: 'چیٹ دوبارہ چلائیں',
    },
    problemSolution: {
      heading: 'مصروف اوقات میں واٹس ایپ آرڈرز ضائع ہونا بند کریں',
      subheading:
        'جب کچن میں رش ہو تو دستی جواب دینا مشکل ہو جاتا ہے۔ چیٹ سرو AI ہر پیغام کا درست جواب دیتا ہے تاکہ آپ کھانے کے معیار پر توجہ دیں۔',
      problemLabel: 'عام مسئلہ',
      solutionLabel: 'چیٹ سرو AI کا حل',
      items: [
        {
          problemTitle: 'رش کے اوقات میں پیغامات رہ جانا',
          problemDesc:
            'رات 8 سے 11 بجے کے درمیان درجنوں گاہک ایک ساتھ پیغام بھیجتے ہیں۔ دیر سے جواب دینے پر گاہک کہیں اور چلے جاتے ہیں۔',
          solutionTitle: '2 سیکنڈ سے کم میں فوری جواب',
          solutionDesc:
            'چاہے ایک منٹ میں 50 گاہک پیغام بھیجیں، چیٹ سرو AI سب کو فوراً خوش آمدید کہہ کر آرڈر شروع کر دیتا ہے۔',
        },
        {
          problemTitle: 'دستی آرڈرز میں غلطیاں اور غلط بل',
          problemDesc:
            'ہاتھ سے آئٹمز اور ڈلیوری چارجز لکھنے میں کولڈ ڈرنک رہ جانا، غلط پتہ یا روپے کے حساب میں غلطی عام بات ہے۔',
          solutionTitle: 'خودکار تصدیق شدہ آرڈر فارم',
          solutionDesc:
            'گاہک واٹس ایپ کے اندر ڈشز اور مقدار منتخب کرتے ہیں۔ کل بل، ڈلیوری فیس اور علاقہ خود بخود چیک ہوتا ہے۔',
        },
        {
          problemTitle: 'بار بار ایک جیسے سوالوں کے جواب',
          problemDesc:
            'عملہ مینو کی تصاویر بھیجنے، "بریانی دستیاب ہے؟" اور اوقاتِ کار بتانے میں قیمتی وقت ضائع کرتا ہے۔',
          solutionTitle: '24 گھنٹے اسمارٹ مینو اور سپورٹ',
          solutionDesc:
            'AI اردو، رومن اردو یا انگلش میں مینو، قیمتیں اور اوقات فوراً بتاتا ہے۔',
        },
      ],
    },
    features: {
      heading: 'آپ کے ریسٹورنٹ کے لیے واٹس ایپ کی مکمل آٹومیشن',
      subheading:
        'پاکستانی ریسٹورنٹس کے روزمرہ کام کے مطابق تیار کردہ—کسٹمر سپورٹ سے گوگل شیٹس تک۔',
      cards: [
        {
          id: 'support',
          title: 'AI کسٹمر سپورٹ',
          description:
            'مینو، روپے میں قیمتوں، برانچ کے اوقات اور ڈش کی دستیابی کے سوالات کے فوری جوابات۔',
        },
        {
          id: 'form',
          title: 'واٹس ایپ میں اسمارٹ آرڈر فارم',
          description:
            'گاہک بغیر کسی نئی ایپ کے واٹس ایپ کے اندر ہی ڈشز، مقدار اور علاقہ منتخب کر سکتے ہیں۔',
        },
        {
          id: 'validation',
          title: 'خودکار جانچ اور روپے میں بل',
          description:
            'اسٹاک چیک کرتا ہے، کم از کم آرڈر کی شرط لاگو کرتا ہے اور ڈلیوری چارجز سمیت درست کل بل بناتا ہے۔',
        },
        {
          id: 'confirm',
          title: 'گاہک کو فوری تصدیق',
          description:
            'آرڈر مکمل ہوتے ہی گاہک کو آرڈر نمبر، تفصیلی رسید اور تیاری کا متوقع وقت مل جاتا ہے۔',
        },
        {
          id: 'notify',
          title: 'مالک اور کچن کو فوری اطلاع',
          description:
            'تصدیق شدہ آرڈر آتے ہی ریسٹورنٹ مالک یا کچن مینیجر کو واٹس ایپ اور ڈیش بورڈ پر اطلاع ملتی ہے۔',
        },
        {
          id: 'sheets',
          title: 'گوگل شیٹس میں خودکار ریکارڈ',
          description:
            'ہر آرڈر گاہک کے نمبر، اشیاء، علاقے اور روپے کی رقم کے ساتھ خودکار طریقے سے گوگل شیٹ میں محفوظ ہوتا ہے۔',
        },
        {
          id: 'summary',
          title: 'روزانہ سیلز کی رپورٹ',
          description:
            'دن کے اختتام پر کل آرڈرز، کل آمدنی اور سب سے زیادہ بکنے والی ڈشز کا خلاصہ حاصل کریں۔',
        },
        {
          id: 'multilang',
          title: 'اردو، رومن اردو اور انگلش',
          description:
            'گاہک چاہے رومن اردو میں لکھے یا اردو اور انگلش میں، AI اسی زبان میں فطری انداز میں جواب دیتا ہے۔',
        },
      ],
    },
    howItWorks: {
      heading: 'پہلے پیغام سے کچن ٹکٹ تک صرف چار آسان مراحل',
      subheading: 'نہ مہنگے پی او ایس ہارڈویئر کی ضرورت، نہ گاہک کے لیے الگ ایپ۔',
      steps: [
        {
          number: '01',
          title: 'گاہک پیغام بھیجتا ہے',
          description:
            'گاہک آپ کے واٹس ایپ نمبر پر انگلش، اردو یا رومن اردو میں مینو یا آرڈر کے لیے رابطہ کرتا ہے۔',
        },
        {
          number: '02',
          title: 'AI فوراً جواب دیتا ہے',
          description:
            'چیٹ سرو AI چند سیکنڈ میں تازہ مینو، روپے میں قیمتیں اور آسان آرڈر فارم بھیج دیتا ہے۔',
        },
        {
          number: '03',
          title: 'آرڈر کی تصدیق ہوتی ہے',
          description:
            'نظام ڈش کی دستیابی، علاقے اور رابطے کی تفصیل چیک کر کے مکمل بل کا حساب لگاتا ہے۔',
        },
        {
          number: '04',
          title: 'آرڈر محفوظ اور کچن میں روانہ',
          description:
            'گاہک کو رسید ملتی ہے، کچن کو فوری اطلاع جاتی ہے اور ریکارڈ گوگل شیٹ میں محفوظ ہو جاتا ہے۔',
        },
      ],
    },
    demo: {
      heading: 'لائیو واٹس ایپ سمیولیٹر خود آزمائیں',
      subheading:
        'نیچے دیے گئے بٹن دبائیں یا خود انگلش / رومن اردو میں پیغام لکھ کر دیکھیں کہ چیٹ سرو AI آرڈر کیسے لیتا ہے۔',
      botName: 'چیٹ سرو AI · اسپائس گارڈن',
      botStatus: 'خودکار آرڈر اسسٹنٹ',
      resetBtn: 'چیٹ ری سیٹ کریں',
      inputPlaceholder: 'پیغام لکھیں یا نیچے سے انتخاب کریں...',
      sendBtn: 'بھیجیں',
      suggestions: [
        'مینو میں کیا دستیاب ہے؟',
        'کیا چکن بریانی دستیاب ہے؟',
        'مجھے آرڈر دینا ہے',
        'Biryani aur Zinger bhej dein',
      ],
      formTitle: 'اسمارٹ واٹس ایپ آرڈر فارم',
      formNameLabel: 'آپ کا نام',
      formNamePlaceholder: 'مثلاً علی رضا',
      formAreaLabel: 'ڈلیوری کا علاقہ',
      formAreaPlaceholder: 'مثلاً گلبرگ 3، لاہور',
      formSubmit: 'آرڈر کنفرم کریں',
      formValidationError: 'براہ کرم کم از کم ایک ڈش منتخب کریں اور نام و علاقہ درج کریں۔',
      subtotalLabel: 'ذیلی کل',
      deliveryLabel: 'ڈلیوری فیس',
      totalLabel: 'کل قابلِ ادائیگی رقم',
      initialGreeting:
        'السلام علیکم! اسپائس گارڈن میں خوش آمدید۔ آپ مینو، ڈشز کی دستیابی یا اوقات پوچھ سکتے ہیں، یا آرڈر دینے کے لیے "مجھے آرڈر دینا ہے" منتخب کریں۔',
    },
    dashboard: {
      heading: 'اونر ڈیش بورڈ کا لائیو جائزہ',
      subheading:
        'آج کے تمام واٹس ایپ آرڈرز، کل آمدنی اور کچن کی صورتحال ایک جگہ دیکھیں۔ اوپر ڈیمو میں دیا گیا آرڈر یہاں فوراً شامل ہو گا۔',
      liveSyncNote: 'گوگل شیٹس اور واٹس ایپ سے منسلک',
      kpiOrders: 'آج کے آرڈرز',
      kpiRevenue: 'کل آمدنی',
      kpiAvgOrder: 'اوسط آرڈر مالیت',
      kpiReplyTime: 'اوسط AI جوابی وقت',
      replyTimeValue: '1.4 سیکنڈ',
      chartTitleToday: 'گھنٹوں کے لحاظ سے آرڈرز (آج)',
      chartTitleWeek: 'ہفتہ وار آمدنی (روپے)',
      toggleToday: 'آج',
      toggleWeek: '7 دن',
      topItemsTitle: 'سب سے زیادہ بکنے والی ڈشز',
      ordersTableTitle: 'لائیو کچن آرڈر قطار',
      filterAll: 'تمام',
      filterPending: 'زیرِ تیاری',
      filterCompleted: 'مکمل',
      colOrder: 'آرڈر آئی ڈی',
      colCustomer: 'گاہک اور علاقہ',
      colItems: 'اشیاء',
      colTotal: 'رقم',
      colStatus: 'حالت',
      colAction: 'کچن عمل',
      statusPending: 'زیرِ تیاری',
      statusCompleted: 'مکمل',
      markDone: 'مکمل کریں',
      doneLabel: 'تیار',
      emptyOrders: 'اس فلٹر کے تحت فی الحال کوئی آرڈر موجود نہیں۔',
    },
    pricing: {
      heading: 'پاکستانی روپے میں سادہ اور شفاف پیکجز',
      subheading: 'آرڈر پر صفر کمیشن۔ اپنی کمائی کا 100 فیصد خود رکھیں۔',
      monthly: 'ماہانہ',
      yearly: 'سالانہ',
      saveBadge: '20% بچت',
      perMonth: '/ماہ',
      billedYearly: 'سالانہ ادائیگی پر',
      popularLabel: 'سب سے مقبول',
      ctaLabel: 'پیکج منتخب کریں',
      plans: [
        {
          id: 'starter',
          name: 'اسٹارٹر',
          audience: 'کیفے، بیکری اور نئے کچنز کے لیے',
          monthlyPkr: 4900,
          yearlyMonthlyPkr: 3920,
          features: [
            'ماہانہ 600 واٹس ایپ آرڈرز تک',
            '1 واٹس ایپ بزنس نمبر',
            'اردو، رومن اردو اور انگلش AI جوابات',
            'روپے میں خودکار بل کا حساب',
            'گوگل شیٹس میں آرڈرز کا ریکارڈ',
          ],
        },
        {
          id: 'growth',
          name: 'گروتھ',
          audience: 'مصروف ڈائن اِن اور ڈلیوری ریسٹورنٹس کے لیے',
          monthlyPkr: 9900,
          yearlyMonthlyPkr: 7920,
          popular: true,
          features: [
            'ماہانہ 2,500 واٹس ایپ آرڈرز تک',
            '2 برانچ نمبرز تک سہولت',
            'واٹس ایپ میں اسمارٹ آرڈر فارم',
            'مالک کو فوری الرٹ اور روزانہ سیلز خلاصہ',
            'ترجیحی آن بورڈنگ سپورٹ',
          ],
        },
        {
          id: 'pro',
          name: 'پرو',
          audience: 'ملٹی برانچ چینز اور کلاؤڈ کچنز کے لیے',
          monthlyPkr: 18900,
          yearlyMonthlyPkr: 15120,
          features: [
            'لامحدود واٹس ایپ آرڈرز',
            '5 برانچز تک خودکار علاقہ تقسیم',
            'کسٹم POS اور گوگل شیٹس انضمام',
            'برانچ کے لحاظ سے آمدنی کا تجزیہ',
            'مخصوص اکاؤنٹ مینیجر',
          ],
        },
      ],
    },
    testimonials: {
      heading: 'پاکستان بھر کے ریسٹورنٹ مالکان کا اعتماد',
      subheading: 'دیکھیں مقامی ریسٹورنٹس نے کس طرح ضائع ہونے والے آرڈرز بچائے اور رفتار بڑھائی۔',
      items: [
        {
          name: 'طارق محمود',
          role: 'مالک',
          restaurant: 'لاہور دربار کچن',
          city: 'لاہور',
          quote:
            'چیٹ سرو AI سے پہلے جمعہ کی رات 15 سے 20 واٹس ایپ پیغامات رہ جاتے تھے۔ اب ہر گاہک کو فوراً مینو ملتا ہے اور ایک منٹ میں بریانی کا آرڈر کنفرم ہو جاتا ہے۔',
          metric: '60 دن میں +38% واٹس ایپ آرڈرز',
          image: '/src/assets/images/owner_tariq_lahore_1796032088675.jpg',
        },
        {
          name: 'عائشہ صدیقی',
          role: 'بانی',
          restaurant: 'دی فلاور اینڈ کو بیکری',
          city: 'کراچی',
          quote:
            'ہمارے گاہک رومن اردو میں میسج کرنا پسند کرتے ہیں۔ بوٹ بغیر کسی غلطی کے کیک اور پلیٹرز کا کل حساب لگاتا ہے اور سب گوگل شیٹ میں محفوظ کر دیتا ہے۔',
          metric: 'بلنگ میں صفر غلطیاں',
          image: '/src/assets/images/owner_ayesha_karachi_1796032090122.jpg',
        },
        {
          name: 'بلال احمد خان',
          role: 'منیجنگ پارٹنر',
          restaurant: 'خانز کلاؤڈ کچن',
          city: 'اسلام آباد',
          quote:
            'ڈلیوری ایپس کو 25 فیصد کمیشن دینے کے بجائے ہم اپنے مستقل گاہکوں کو واٹس ایپ پر لائے۔ چیٹ سرو AI پورا آرڈر سنبھالتا ہے اور شیفس کچن پر توجہ دیتے ہیں۔',
          metric: 'ماہانہ 185,000 روپے کمیشن کی بچت',
          image: '/src/assets/images/owner_bilal_islamabad_1796032090356.jpg',
        },
      ],
    },
    faq: {
      heading: 'اکثر پوچھے جانے والے سوالات',
      subheading: 'سیٹ اپ، واٹس ایپ بزنس API، زبانوں اور پیکجز سے متعلق واضح جوابات۔',
      items: [
        {
          question: 'ہمارے ریسٹورنٹ کے لیے چیٹ سرو AI کتنی جلدی شروع ہو سکتا ہے؟',
          answer:
            'زیادہ تر ریسٹورنٹس 24 گھنٹوں میں لائیو ہو جاتے ہیں۔ بس اپنا مینو، روپے میں قیمتیں اور ڈلیوری کے علاقے بھیجیں، ہماری ٹیم پورا سسٹم اور گوگل شیٹ تیار کر دیتی ہے۔',
        },
        {
          question: 'کیا اس کے لیے آفیشل واٹس ایپ بزنس API ضروری ہے؟',
          answer:
            'جی ہاں، چیٹ سرو AI میٹا کی منظور شدہ آفیشل واٹس ایپ بزنس API کے ذریعے جڑتا ہے تاکہ مصروف اوقات میں آپ کا نمبر کبھی بلاک نہ ہو۔ تصدیق کا پورا عمل ہم خود مکمل کرواتے ہیں۔',
        },
        {
          question: 'کیا یہ واقعی رومن اردو اور اردو دونوں سمجھتا ہے؟',
          answer:
            'جی بالکل۔ گاہک انگلش، رومن اردو یا اردو رسم الخط میں پیغام بھیج سکتے ہیں۔ AI مقامی کھانوں کے نام، مقدار اور علاقے آسانی سے سمجھ کر جواب دیتا ہے۔',
        },
        {
          question: 'کچن میں آرڈرز کیسے موصول ہوں گے؟',
          answer:
            'ہر آرڈر فوراً اونر ڈیش بورڈ میں نظر آتا ہے، کچن مینیجر کو واٹس ایپ پر پیغام جاتا ہے اور آپ کی گوگل شیٹ میں خودکار اندراج ہو جاتا ہے۔',
        },
        {
          question: 'اگر دن کے وقت کوئی ڈش ختم ہو جائے تو کیا کریں؟',
          answer:
            'ڈیش بورڈ میں ایک کلک یا مالک کے نمبر سے ایک پیغام بھیج کر آپ کسی بھی ڈش کو عارضی طور پر بند کر سکتے ہیں، جس کے بعد AI اس کا آرڈر لینا روک دیتا ہے۔',
        },
        {
          question: 'کیا ہمارے گاہکوں اور سیلز کا ڈیٹا محفوظ رہتا ہے؟',
          answer:
            'تمام پیغامات اور آرڈر ریکارڈ انکرپٹڈ اور محفوظ رہتے ہیں۔ گاہکوں کے فون نمبرز اور سیلز ڈیٹا صرف آپ کے ریسٹورنٹ کی ملکیت ہیں۔',
        },
        {
          question: 'کیا میں کسی بھی وقت پلان تبدیل یا ختم کر سکتا ہوں؟',
          answer:
            'جی ہاں، ماہانہ پیکجز میں کوئی طویل معاہدہ نہیں۔ آپ اگلی بلنگ تاریخ سے پہلے کسی بھی وقت پلان اپ گریڈ، کم یا ختم کر سکتے ہیں۔',
        },
      ],
    },
    contact: {
      ctaHeading: 'اپنے واٹس ایپ آرڈرز خودکار بنانے کے لیے تیار ہیں؟',
      ctaSubheading:
        'اپنے ریسٹورنٹ کے اصل مینو کے ساتھ 15 منٹ کا ذاتی ڈیمو بک کریں۔ 7 دن کی مفت آزمائش کے ساتھ 24 گھنٹوں میں لائیو ہوں۔',
      ctaHighlight: '7 دن مفت آزمائش · مفت مینو سیٹ اپ · کسی بھی وقت منسوخ کریں',
      formHeading: 'مفت ڈیمو کی درخواست کریں',
      formSubheading: 'اپنی تفصیلات درج کریں، ہماری ٹیم واٹس ایپ پر آپ سے رابطہ کرے گی۔',
      nameLabel: 'آپ کا پورا نام',
      namePlaceholder: 'مثلاً طارق محمود',
      restaurantLabel: 'ریسٹورنٹ یا کیفے کا نام',
      restaurantPlaceholder: 'مثلاً لاہور اسپائس کچن',
      phoneLabel: 'واٹس ایپ فون نمبر',
      phonePlaceholder: '+92 300 1234567',
      messageLabel: 'روزانہ آرڈرز یا برانچز کے بارے میں بتائیں',
      messagePlaceholder: 'ہم لاہور میں روزانہ تقریباً 60 ڈلیوری آرڈرز سنبھالتے ہیں اور گوگل شیٹس چاہتے ہیں۔',
      selectedPlanPrefix: 'منتخب کردہ پیکج:',
      submitBtn: 'مفت ڈیمو حاصل کریں',
      successTitle: 'ڈیمو کی درخواست موصول ہو گئی!',
      successBody:
        'شکریہ! ہماری ٹیم 2 کاروباری گھنٹوں کے اندر آپ کے واٹس ایپ نمبر پر آپ کے مینو کے مطابق ڈیمو لے کر رابطہ کرے گی۔',
      sendAnother: 'ایک اور درخواست بھیجیں',
      errors: {
        name: 'براہ کرم اپنا پورا نام درج کریں (کم از کم 2 حروف)۔',
        restaurant: 'براہ کرم اپنے ریسٹورنٹ یا کچن کا نام درج کریں۔',
        phone: 'درست پاکستانی فون نمبر درج کریں (مثلاً 03001234567 یا +92 300 1234567)۔',
        message: 'براہ کرم اپنے ریسٹورنٹ کے بارے میں مختصر تفصیل لکھیں (کم از کم 10 حروف)۔',
      },
    },
    footer: {
      tagline:
        'پاکستان اور جنوبی ایشیا کے ریسٹورنٹس، بیکریوں، کیفے اور کلاؤڈ کچنز کے لیے واٹس ایپ AI آرڈر آٹومیشن پلیٹ فارم۔',
      quickLinksTitle: 'فوری روابط',
      productTitle: 'سہولیات',
      contactTitle: 'رابطہ اور معاونت',
      cityLine: 'لاہور · کراچی · اسلام آباد',
      emailLine: 'hello@chatserve.ai',
      copyright: '© 2026 چیٹ سرو AI۔ جملہ حقوق محفوظ ہیں۔',
      floatingCta: 'AI چیٹ آزمائیں',
    },
  },
};
