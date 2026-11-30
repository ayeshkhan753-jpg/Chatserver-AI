import React, { useState } from 'react';
import { CheckCircle2, Clock, FileSpreadsheet } from 'lucide-react';
import { HOURLY_CHART_DATA, WEEKLY_CHART_DATA } from '../data/menuData';
import { TranslationContent } from '../data/translations';
import { DashboardOrder, Lang, OrderStatus } from '../types';

interface DashboardPreviewProps {
  lang: Lang;
  t: TranslationContent['dashboard'];
  orders: DashboardOrder[];
  onCompleteOrder: (orderId: string) => void;
}

export const DashboardPreview: React.FC<DashboardPreviewProps> = ({
  lang,
  t,
  orders,
  onCompleteOrder,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [chartRange, setChartRange] = useState<'today' | 'week'>('today');
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  const extraOrdersCount = Math.max(0, orders.length - 5);
  const baseOrdersToday = 117 + extraOrdersCount;
  const baseRevenuePkr = 163100 + orders.slice(0, extraOrdersCount).reduce((s, o) => s + o.totalPkr, 0);
  const avgOrderPkr = Math.round(baseRevenuePkr / baseOrdersToday);

  const filteredOrders =
    statusFilter === 'all' ? orders : orders.filter((o) => o.status === statusFilter);

  const chartData = chartRange === 'today' ? HOURLY_CHART_DATA : WEEKLY_CHART_DATA;
  const maxChartVal = Math.max(
    ...chartData.map((d) => (chartRange === 'today' ? d.orders : d.revenuePkr))
  );

  const topSelling = [
    {
      name: lang === 'ur' ? 'چکن بریانی' : 'Chicken Biryani',
      units: 46 + extraOrdersCount,
      share: 88,
    },
    {
      name: lang === 'ur' ? 'زنگر برگر' : 'Zinger Burger',
      units: 39,
      share: 74,
    },
    {
      name: lang === 'ur' ? 'چکن کڑاہی (ہاف)' : 'Chicken Karahi (Half)',
      units: 24,
      share: 58,
    },
    {
      name: lang === 'ur' ? 'منٹ مارگریٹا' : 'Mint Margarita',
      units: 52,
      share: 94,
    },
  ];

  return (
    <section className="border-y border-slate-200/80 bg-slate-50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0B1220]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-[#0B1426] sm:text-3xl text-balance dark:text-white">
              {t.heading}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              {t.subheading}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#128C7E] dark:text-[#25D366]">
            <FileSpreadsheet className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.liveSyncNote}</span>
          </div>
        </div>

        {/* Dashboard Shell */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          {/* 4-Column KPI Strip */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.kpiOrders}
              </p>
              <p className="tabular-nums-ltr mt-1.5 text-2xl font-bold text-[#0B1426] sm:text-3xl dark:text-white">
                {baseOrdersToday}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.kpiRevenue}
              </p>
              <p className="tabular-nums-ltr mt-1.5 text-2xl font-bold text-[#0B1426] sm:text-3xl dark:text-white">
                PKR {baseRevenuePkr.toLocaleString('en-PK')}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.kpiAvgOrder}
              </p>
              <p className="tabular-nums-ltr mt-1.5 text-2xl font-bold text-[#0B1426] sm:text-3xl dark:text-white">
                PKR {avgOrderPkr.toLocaleString('en-PK')}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.kpiReplyTime}
              </p>
              <p className="mt-1.5 text-2xl font-bold text-[#128C7E] sm:text-3xl dark:text-[#25D366]">
                {t.replyTimeValue}
              </p>
            </div>
          </div>

          {/* Chart & Top Sellers Grid */}
          <div className="mt-6 grid gap-8 lg:grid-cols-12 pb-6 border-b border-slate-200 dark:border-slate-800">
            {/* Bar Chart */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-[#0B1426] dark:text-white">
                  {chartRange === 'today' ? t.chartTitleToday : t.chartTitleWeek}
                </h3>

                <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-800 dark:bg-slate-950">
                  <button
                    type="button"
                    onClick={() => setChartRange('today')}
                    className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                      chartRange === 'today'
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                        : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {t.toggleToday}
                  </button>
                  <button
                    type="button"
                    onClick={() => setChartRange('week')}
                    className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                      chartRange === 'week'
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                        : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {t.toggleWeek}
                  </button>
                </div>
              </div>

              {/* Clean Responsive Bar Chart */}
              <div
                className="mt-6 grid h-52 items-end gap-3 pt-6"
                style={{ gridTemplateColumns: `repeat(${chartData.length}, minmax(0, 1fr))` }}
              >
                {chartData.map((point, idx) => {
                  const val = chartRange === 'today' ? point.orders : point.revenuePkr;
                  const pct = Math.max(12, Math.round((val / maxChartVal) * 100));
                  const isHovered = hoveredBar === idx;

                  return (
                    <div
                      key={point.label}
                      onMouseEnter={() => setHoveredBar(idx)}
                      onMouseLeave={() => setHoveredBar(null)}
                      className="flex h-full flex-col items-center justify-end gap-2"
                    >
                      <span
                        className={`tabular-nums-ltr text-[11px] font-semibold transition-opacity ${
                          isHovered
                            ? 'text-[#0B1426] opacity-100 dark:text-white'
                            : 'text-slate-500 opacity-85 dark:text-slate-400'
                        }`}
                      >
                        {chartRange === 'today'
                          ? point.orders
                          : `${Math.round(point.revenuePkr / 1000)}k`}
                      </span>

                      <div className="flex w-full flex-1 items-end justify-center">
                        <div
                          className={`w-full max-w-[38px] rounded-t-lg transition-all duration-200 ${
                            isHovered
                              ? 'bg-[#25D366]'
                              : 'bg-[#0B1426]/85 dark:bg-[#25D366]/80'
                          }`}
                          style={{ height: `${pct}%` }}
                          aria-label={`${point.label}: ${
                            chartRange === 'today'
                              ? `${point.orders} orders`
                              : `PKR ${point.revenuePkr.toLocaleString('en-PK')}`
                          }`}
                        />
                      </div>

                      <span className="tabular-nums-ltr text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {point.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Top Selling Dishes */}
            <div className="lg:col-span-5">
              <h3 className="text-sm font-semibold text-[#0B1426] dark:text-white">
                {t.topItemsTitle}
              </h3>

              <div className="mt-5 space-y-4">
                {topSelling.map((dish) => (
                  <div key={dish.name}>
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span className="text-slate-700 dark:text-slate-200">{dish.name}</span>
                      <span className="tabular-nums-ltr font-semibold text-slate-900 dark:text-white">
                        {dish.units}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-[#25D366]"
                        style={{ width: `${dish.share}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Live Orders Table */}
          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm font-semibold text-[#0B1426] dark:text-white">
                {t.ordersTableTitle}
              </h3>

              <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-800 dark:bg-slate-950">
                {(['all', 'pending', 'completed'] as const).map((status) => {
                  const label =
                    status === 'all'
                      ? t.filterAll
                      : status === 'pending'
                        ? t.filterPending
                        : t.filterCompleted;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setStatusFilter(status)}
                      className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                        statusFilter === status
                          ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                          : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredOrders.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                {t.emptyOrders}
              </p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-start text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
                      <th className="py-2.5 pe-4 text-start">{t.colOrder}</th>
                      <th className="py-2.5 pe-4 text-start">{t.colCustomer}</th>
                      <th className="py-2.5 pe-4 text-start">{t.colItems}</th>
                      <th className="py-2.5 pe-4 text-end">{t.colTotal}</th>
                      <th className="py-2.5 pe-4 text-start">{t.colStatus}</th>
                      <th className="py-2.5 text-end">{t.colAction}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {filteredOrders.map((order) => (
                      <tr
                        key={order.id}
                        className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                      >
                        <td className="tabular-nums-ltr py-3 pe-4 font-semibold text-[#0B1426] dark:text-white">
                          #{order.id}
                          <div className="text-[11px] font-normal text-slate-500 dark:text-slate-400">
                            {order.time}
                          </div>
                        </td>
                        <td className="py-3 pe-4">
                          <div className="font-medium text-slate-900 dark:text-slate-100">
                            {order.customerName}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {order.area}
                          </div>
                        </td>
                        <td className="py-3 pe-4 text-xs text-slate-600 dark:text-slate-300">
                          {lang === 'ur' ? order.itemsSummaryUr : order.itemsSummaryEn}
                        </td>
                        <td className="tabular-nums-ltr py-3 pe-4 text-end font-semibold text-[#0B1426] dark:text-white">
                          PKR {order.totalPkr.toLocaleString('en-PK')}
                        </td>
                        <td className="py-3 pe-4">
                          {order.status === 'pending' ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
                              <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{t.statusPending}</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#128C7E] dark:text-[#25D366]">
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{t.statusCompleted}</span>
                            </span>
                          )}
                        </td>
                        <td className="py-3 text-end">
                          {order.status === 'pending' ? (
                            <button
                              type="button"
                              onClick={() => onCompleteOrder(order.id)}
                              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-[#0B1426] transition-colors hover:border-[#25D366] hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:border-[#25D366]"
                            >
                              {t.markDone}
                            </button>
                          ) : (
                            <span className="text-xs text-slate-400 dark:text-slate-500">
                              {t.doneLabel}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
