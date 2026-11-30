import React, { useEffect, useRef, useState } from 'react';
import { CheckCheck, Minus, Plus, RotateCcw, Send, ShoppingBag } from 'lucide-react';
import { RESTAURANT_MENU } from '../data/menuData';
import { TranslationContent } from '../data/translations';
import { ChatMessage, DashboardOrder, Lang, OrderLineItem } from '../types';

interface LiveDemoProps {
  lang: Lang;
  t: TranslationContent['demo'];
  onOrderPlaced: (order: DashboardOrder) => void;
}

const DELIVERY_FEE_PKR = 120;

function formatNowTime(): string {
  const now = new Date();
  return now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

function buildMenuReply(lang: Lang): string {
  if (lang === 'ur') {
    const lines = RESTAURANT_MENU.map(
      (item) => `• ${item.nameUr} — ${item.pricePkr.toLocaleString('en-PK')} روپے`
    );
    return `آج کا تازہ مینو حاضر ہے:\n${lines.join('\n')}\n\nآرڈر دینے کے لیے نیچے "مجھے آرڈر دینا ہے" منتخب کریں یا ڈش کا نام لکھیں۔`;
  }
  const lines = RESTAURANT_MENU.map(
    (item) => `• ${item.nameEn} — PKR ${item.pricePkr.toLocaleString('en-PK')}`
  );
  return `Here is today's fresh menu at Spice Garden:\n${lines.join('\n')}\n\nTap "I want to order" or tell me which dishes you'd like!`;
}

export const LiveDemo: React.FC<LiveDemoProps> = ({ lang, t, onOrderPlaced }) => {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'init-1',
      sender: 'bot',
      text: t.initialGreeting,
      timestamp: formatNowTime(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // In-chat Smart Order Form state
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'chicken-biryani': 2,
    'mint-margarita': 2,
  });
  const [customerName, setCustomerName] = useState('');
  const [deliveryArea, setDeliveryArea] = useState('');
  const [formError, setFormError] = useState('');
  const [orderSubmittedIds, setOrderSubmittedIds] = useState<Record<string, boolean>>({});

  const threadRef = useRef<HTMLDivElement | null>(null);
  const replyTimeoutRef = useRef<number | null>(null);

  // Sync initial greeting when user toggles EN/UR before chatting
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'init-1') {
        return [{ ...prev[0], text: t.initialGreeting }];
      }
      return prev;
    });
  }, [t.initialGreeting]);

  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if (replyTimeoutRef.current) {
        window.clearTimeout(replyTimeoutRef.current);
      }
    };
  }, []);

  const handleReset = () => {
    if (replyTimeoutRef.current) {
      window.clearTimeout(replyTimeoutRef.current);
    }
    setIsTyping(false);
    setInputValue('');
    setFormError('');
    setCustomerName('');
    setDeliveryArea('');
    setQuantities({ 'chicken-biryani': 2, 'mint-margarita': 2 });
    setOrderSubmittedIds({});
    setMessages([
      {
        id: 'init-1',
        sender: 'bot',
        text: t.initialGreeting,
        timestamp: formatNowTime(),
      },
    ]);
  };

  const generateBotResponse = (rawText: string): Omit<ChatMessage, 'id' | 'timestamp'> => {
    const q = rawText.toLowerCase();

    // Order intent (English, Roman Urdu, Urdu)
    if (
      q.includes('order') ||
      q.includes('bhej') ||
      q.includes('karna') ||
      q.includes('آرڈر') ||
      q.includes('منگوانا') ||
      q.includes('form')
    ) {
      return {
        sender: 'bot',
        text:
          lang === 'ur'
            ? 'زبردست! براہ کرم نیچے دیے گئے اسمارٹ آرڈر فارم میں اپنی پسندیدہ ڈشز اور علاقہ منتخب کریں:'
            : 'Sure! Please select your dishes and delivery details in the smart order form below:',
        showOrderForm: true,
      };
    }

    // Biryani availability / price
    if (q.includes('biryani') || q.includes('بریانی')) {
      return {
        sender: 'bot',
        text:
          lang === 'ur'
            ? 'جی ہاں! چکن بریانی ابھی گرما گرم دستیاب ہے (550 روپے فی پلیٹ، رائتے کے ساتھ)۔ کیا میں آپ کے لیے آرڈر فارم کھول دوں؟'
            : 'Yes! Chicken Biryani is freshly available right now at PKR 550 per serving (includes raita). Would you like to place an order?',
        showOrderForm: q.includes('aur') || q.includes('want') || q.includes('chahiye'),
      };
    }

    // Karahi / Zinger / Kebab / Margarita inquiries
    if (
      q.includes('karahi') ||
      q.includes('zinger') ||
      q.includes('kebab') ||
      q.includes('mint') ||
      q.includes('margarita') ||
      q.includes('کڑاہی') ||
      q.includes('زنگر') ||
      q.includes('کباب') ||
      q.includes('مارگریٹا')
    ) {
      return {
        sender: 'bot',
        text:
          lang === 'ur'
            ? 'جی ہاں، ہماری تمام باربی کیو، کڑاہی، زنگر برگر اور مشروبات دستیاب ہیں۔ آپ نیچے فارم سے فوراً آرڈر کر سکتے ہیں:'
            : 'Yes, all our BBQ, Karahi, Zinger Burgers, and Mint Margaritas are available! You can customize your order right here:',
        showOrderForm: true,
      };
    }

    // Timings / hours
    if (q.includes('time') || q.includes('timing') || q.includes('open') || q.includes('اوقات')) {
      return {
        sender: 'bot',
        text:
          lang === 'ur'
            ? 'ہم روزانہ دوپہر 12:00 بجے سے رات 1:00 بجے تک کھلے ہیں (جمعہ کے روز 2:00 بجے سے)۔ ڈلیوری اوسطاً 30 سے 40 منٹ میں پہنچتی ہے۔'
            : 'We are open daily from 12:00 PM to 1:00 AM (Fridays from 2:00 PM). Average delivery time is 30–40 minutes.',
      };
    }

    // Menu inquiry
    if (q.includes('menu') || q.includes('price') || q.includes('مینو') || q.includes('قیمت')) {
      return {
        sender: 'bot',
        text: buildMenuReply(lang),
      };
    }

    // Fallback helpful reply
    return {
      sender: 'bot',
      text:
        lang === 'ur'
          ? 'شکریہ! آپ مینو، چکن بریانی یا اوقات پوچھ سکتے ہیں، یا نیچے اسمارٹ فارم کے ذریعے اپنا آرڈر فوراً بک کروا سکتے ہیں:'
          : 'Thanks for messaging Spice Garden! You can ask about our menu or timings, or use the quick order form below to confirm your meal:',
      showOrderForm: true,
    };
  };

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    const customerMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'customer',
      text: trimmed,
      timestamp: formatNowTime(),
    };

    setMessages((prev) => [...prev, customerMsg]);
    setInputValue('');
    setIsTyping(true);

    replyTimeoutRef.current = window.setTimeout(() => {
      const response = generateBotResponse(trimmed);
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          timestamp: formatNowTime(),
          ...response,
        },
      ]);
    }, 650);
  };

  const updateQty = (itemId: string, delta: number) => {
    setFormError('');
    setQuantities((prev) => {
      const current = prev[itemId] || 0;
      const next = Math.max(0, Math.min(20, current + delta));
      return { ...prev, [itemId]: next };
    });
  };

  const selectedItems: OrderLineItem[] = RESTAURANT_MENU.filter(
    (item) => (quantities[item.id] || 0) > 0
  ).map((item) => ({
    itemId: item.id,
    nameEn: item.nameEn,
    nameUr: item.nameUr,
    quantity: quantities[item.id],
    unitPricePkr: item.pricePkr,
  }));

  const subtotalPkr = selectedItems.reduce(
    (sum, item) => sum + item.quantity * item.unitPricePkr,
    0
  );
  const totalPkr = subtotalPkr > 0 ? subtotalPkr + DELIVERY_FEE_PKR : 0;

  const handleConfirmOrder = (formMsgId: string) => {
    if (selectedItems.length === 0 || customerName.trim().length < 2 || deliveryArea.trim().length < 2) {
      setFormError(t.formValidationError);
      return;
    }

    setFormError('');
    const orderNumber = `CS-${Math.floor(4084 + Math.random() * 900)}`;
    const nowTime = formatNowTime();

    setOrderSubmittedIds((prev) => ({ ...prev, [formMsgId]: true }));

    const receiptMsg: ChatMessage = {
      id: `receipt-${Date.now()}`,
      sender: 'bot',
      text:
        lang === 'ur'
          ? `شکریہ ${customerName.trim()}! آپ کا آرڈر کنفرم ہو گیا ہے اور کچن و گوگل شیٹ میں محفوظ کر دیا گیا ہے۔`
          : `Thank you, ${customerName.trim()}! Your order is confirmed and saved to our kitchen queue & Google Sheet.`,
      timestamp: nowTime,
      orderReceipt: {
        orderId: orderNumber,
        customerName: customerName.trim(),
        area: deliveryArea.trim(),
        items: selectedItems,
        subtotalPkr,
        deliveryFeePkr: DELIVERY_FEE_PKR,
        totalPkr,
      },
    };

    setMessages((prev) => [...prev, receiptMsg]);

    // Sync order to Owner Dashboard Preview below
    onOrderPlaced({
      id: orderNumber,
      customerName: customerName.trim(),
      area: deliveryArea.trim(),
      itemsSummaryEn: selectedItems.map((i) => `${i.quantity}x ${i.nameEn}`).join(', '),
      itemsSummaryUr: selectedItems.map((i) => `${i.quantity}x ${i.nameUr}`).join('، '),
      totalPkr,
      status: 'pending',
      time: nowTime,
    });
  };

  return (
    <section id="demo" className="bg-white py-16 sm:py-20 dark:bg-[#070D19]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#0B1426] sm:text-3xl text-balance dark:text-white">
            {t.heading}
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            {t.subheading}
          </p>
        </div>

        <div className="mt-10 mx-auto max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg dark:border-slate-800 dark:bg-[#0B141A]">
          {/* WhatsApp Top Bar */}
          <div className="flex items-center justify-between gap-4 bg-[#075E54] px-4 py-3.5 text-white sm:px-6 dark:bg-[#1F2C34]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-xs font-extrabold text-[#07131E]">
                CS
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold sm:text-base">{t.botName}</p>
                <p className="truncate text-xs text-emerald-100/85">{t.botStatus}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.resetBtn}</span>
            </button>
          </div>

          {/* Chat Feed */}
          <div
            ref={threadRef}
            className="whatsapp-pattern-light dark:whatsapp-pattern-dark h-[440px] space-y-3 overflow-y-auto p-4 sm:p-5"
            aria-live="polite"
          >
            {messages.map((msg) => {
              const isCustomer = msg.sender === 'customer';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isCustomer ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[90%] sm:max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-xs whitespace-pre-line ${
                      isCustomer
                        ? 'rounded-br-sm bg-[#D9FDD3] text-slate-900 dark:bg-[#005C4B] dark:text-slate-100'
                        : 'rounded-bl-sm bg-white text-slate-800 dark:bg-[#202C33] dark:text-slate-100'
                    }`}
                  >
                    <p>{msg.text}</p>

                    {/* Interactive Smart In-Chat Order Form */}
                    {msg.showOrderForm && !orderSubmittedIds[msg.id] && (
                      <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-slate-900 dark:border-slate-700 dark:bg-[#111B21] dark:text-slate-100">
                        <div className="flex items-center gap-2 pb-2.5 border-b border-slate-200 dark:border-slate-700">
                          <ShoppingBag
                            className="h-4 w-4 text-[#128C7E] dark:text-[#25D366]"
                            aria-hidden="true"
                          />
                          <span className="text-xs font-bold">{t.formTitle}</span>
                        </div>

                        <div className="mt-2.5 space-y-2">
                          {RESTAURANT_MENU.map((item) => {
                            const qty = quantities[item.id] || 0;
                            return (
                              <div
                                key={item.id}
                                className="flex items-center justify-between gap-2 text-xs"
                              >
                                <div className="min-w-0">
                                  <p className="truncate font-medium">
                                    {lang === 'ur' ? item.nameUr : item.nameEn}
                                  </p>
                                  <p className="tabular-nums-ltr text-[11px] text-slate-500 dark:text-slate-400">
                                    PKR {item.pricePkr.toLocaleString('en-PK')}
                                  </p>
                                </div>

                                <div className="flex items-center gap-1.5 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => updateQty(item.id, -1)}
                                    aria-label={`Decrease ${item.nameEn}`}
                                    className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                                  >
                                    <Minus className="h-3 w-3" />
                                  </button>
                                  <span className="tabular-nums-ltr w-5 text-center font-semibold">
                                    {qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => updateQty(item.id, 1)}
                                    aria-label={`Increase ${item.nameEn}`}
                                    className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                                  >
                                    <Plus className="h-3 w-3" />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        <div className="mt-3 grid gap-2 sm:grid-cols-2">
                          <div>
                            <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                              {t.formNameLabel}
                            </label>
                            <input
                              type="text"
                              value={customerName}
                              onChange={(e) => setCustomerName(e.target.value)}
                              placeholder={t.formNamePlaceholder}
                              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#25D366] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                              {t.formAreaLabel}
                            </label>
                            <input
                              type="text"
                              value={deliveryArea}
                              onChange={(e) => setDeliveryArea(e.target.value)}
                              placeholder={t.formAreaPlaceholder}
                              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#25D366] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                            />
                          </div>
                        </div>

                        {/* Calculated PKR Totals */}
                        <div className="mt-3 space-y-1 border-t border-slate-200 pt-2.5 text-xs dark:border-slate-700">
                          <div className="flex justify-between text-slate-600 dark:text-slate-400">
                            <span>{t.subtotalLabel}</span>
                            <span className="tabular-nums-ltr font-medium">
                              PKR {subtotalPkr.toLocaleString('en-PK')}
                            </span>
                          </div>
                          <div className="flex justify-between text-slate-600 dark:text-slate-400">
                            <span>{t.deliveryLabel}</span>
                            <span className="tabular-nums-ltr font-medium">
                              PKR {(subtotalPkr > 0 ? DELIVERY_FEE_PKR : 0).toLocaleString('en-PK')}
                            </span>
                          </div>
                          <div className="flex justify-between font-bold text-[#0B1426] dark:text-white">
                            <span>{t.totalLabel}</span>
                            <span className="tabular-nums-ltr">
                              PKR {totalPkr.toLocaleString('en-PK')}
                            </span>
                          </div>
                        </div>

                        {formError && (
                          <p role="alert" className="mt-2 text-[11px] font-medium text-rose-600 dark:text-rose-400">
                            {formError}
                          </p>
                        )}

                        <button
                          type="button"
                          onClick={() => handleConfirmOrder(msg.id)}
                          className="mt-3 w-full rounded-lg bg-[#25D366] px-3 py-2 text-xs font-bold text-[#07131E] transition-colors hover:bg-[#1ebe5b]"
                        >
                          {t.formSubmit}
                        </button>
                      </div>
                    )}

                    {/* Formatted Order Receipt */}
                    {msg.orderReceipt && (
                      <div className="mt-2.5 rounded-xl border border-emerald-200 bg-emerald-50/80 p-3 text-xs text-slate-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-slate-100">
                        <div className="flex items-center justify-between font-bold pb-1.5 border-b border-emerald-200/80 dark:border-emerald-900/60">
                          <span className="tabular-nums-ltr">#{msg.orderReceipt.orderId}</span>
                          <span>{msg.orderReceipt.area}</span>
                        </div>
                        <ul className="mt-2 space-y-1">
                          {msg.orderReceipt.items.map((item) => (
                            <li key={item.itemId} className="flex justify-between gap-2">
                              <span>
                                {item.quantity}x {lang === 'ur' ? item.nameUr : item.nameEn}
                              </span>
                              <span className="tabular-nums-ltr font-medium">
                                PKR {(item.quantity * item.unitPricePkr).toLocaleString('en-PK')}
                              </span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-2 flex justify-between border-t border-emerald-200/80 pt-1.5 font-bold dark:border-emerald-900/60">
                          <span>{t.totalLabel}</span>
                          <span className="tabular-nums-ltr">
                            PKR {msg.orderReceipt.totalPkr.toLocaleString('en-PK')}
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-slate-500 dark:text-slate-400">
                      <span className="tabular-nums-ltr">{msg.timestamp}</span>
                      {isCustomer && (
                        <CheckCheck className="h-3 w-3 text-[#0284C7] dark:text-[#53BDEB]" aria-hidden="true" />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm bg-white px-4 py-3 shadow-xs dark:bg-[#202C33]">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.2s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.1s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" />
                </div>
              </div>
            )}
          </div>

          {/* Quick Suggestion Chips (Interactive prompt buttons) */}
          <div className="border-t border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-[#111B21]">
            <div className="flex flex-wrap gap-2">
              {t.suggestions.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#25D366] hover:text-[#0B1426] dark:border-slate-700 dark:bg-[#202C33] dark:text-slate-200 dark:hover:border-[#25D366]"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Text Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(inputValue);
            }}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3 sm:px-4 dark:border-slate-800 dark:bg-[#1F2C34]"
          >
            <label htmlFor="demo-chat-input" className="sr-only">
              {t.inputPlaceholder}
            </label>
            <input
              id="demo-chat-input"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={t.inputPlaceholder}
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-[#25D366] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#2A3942] dark:text-white dark:placeholder-slate-400"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              aria-label={t.sendBtn}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-4 text-sm font-semibold text-[#07131E] transition-colors hover:bg-[#1ebe5b] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className={`h-4 w-4 ${lang === 'ur' ? 'rotate-180' : ''}`} aria-hidden="true" />
              <span className="hidden sm:inline">{t.sendBtn}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
