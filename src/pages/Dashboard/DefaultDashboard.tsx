import React, { useMemo, useState } from 'react';
import { Calendar, Download } from 'lucide-react';
import { Breadcrumb } from '../../components/Common/Breadcrumb';
import { StatCard } from '../../components/Common/StatCard';
import { ChartCard } from '../../components/Common/ChartCard';
import { WelcomeCard } from '../../components/Dashboard/WelcomeCard';
import { ActivityTimeline } from '../../components/Dashboard/ActivityTimeline';
import { TopCountries } from '../../components/Dashboard/TopCountries';
import { TopProducts } from '../../components/Dashboard/TopProducts';
import { RecentOrders } from '../../components/Dashboard/RecentOrders';
import { TransactionsTable } from '../../components/Dashboard/TransactionsTable';
import {
  ACTIVITY_LINE_DATA,
  EARNING_CHART_BY_RANGE,
  RECENT_ORDERS,
  REVENUE_DONUT_DATA,
  SALES_ANALYTICS_BY_RANGE,
} from '../../data/dashboardData';
import { getKpisByRange, toCsvString } from '../../utils/dashboardLogic';
import type { DateRangeKey } from '../../types/skote';
import { useTheme } from '../../context/ThemeContext';

const RANGE_LABELS: Record<DateRangeKey, string> = {
  this_month: 'This Month',
  last_quarter: 'Last Quarter',
  this_year: 'This Year',
};

export const DefaultDashboard: React.FC = () => {
  const { addToast } = useTheme();
  const [dateRange, setDateRange] = useState<DateRangeKey>('this_month');

  const kpis = useMemo(() => getKpisByRange(dateRange), [dateRange]);
  const earningData = EARNING_CHART_BY_RANGE[dateRange];
  const salesData = SALES_ANALYTICS_BY_RANGE[dateRange];

  const handleExportCsv = () => {
    const csv = toCsvString(RECENT_ORDERS as unknown as Record<string, unknown>[], [
      { key: 'id', label: 'Order ID' },
      { key: 'customer', label: 'Customer' },
      { key: 'product', label: 'Product' },
      { key: 'date', label: 'Date' },
      { key: 'amount', label: 'Amount ($)' },
      { key: 'status', label: 'Status' },
    ]);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `velora-dashboard-${dateRange}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    addToast('Report Exported', `Downloaded ${RANGE_LABELS[dateRange]} orders report as CSV.`, 'success');
  };

  return (
    <div className="space-y-6">
      <Breadcrumb
        title="Dashboard"
        breadcrumbItem="Default"
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center rounded-md border border-[#eff2f7] bg-white px-2.5 py-1.5 shadow-xs dark:border-[#32394e] dark:bg-[#2a3042]">
              <Calendar className="mr-2 h-3.5 w-3.5 text-[#556ee6]" />
              <label htmlFor="dashboard-date-range" className="sr-only">
                Date range filter
              </label>
              <select
                id="dashboard-date-range"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value as DateRangeKey)}
                className="bg-transparent text-[12.5px] font-medium text-[#495057] outline-none dark:text-[#eff2f7]"
              >
                <option value="this_month" className="dark:bg-[#2a3042]">This Month</option>
                <option value="last_quarter" className="dark:bg-[#2a3042]">Last Quarter</option>
                <option value="this_year" className="dark:bg-[#2a3042]">This Year</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#556ee6] px-3.5 py-1.5 text-[12.5px] font-medium text-white shadow-xs transition-colors hover:bg-[#485ec4]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        }
      />

      {/* 4 KPI Stat Cards */}
      <section aria-label="Key Performance Metrics" className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </section>

      {/* Welcome Card + Earning Overview */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-4">
          <WelcomeCard />
        </div>
        <div className="xl:col-span-8">
          <ChartCard
            title="Earning Overview"
            subtitle={`Monthly Income & Expenses (${RANGE_LABELS[dateRange]})`}
            type="area"
            height={295}
            series={[
              { name: 'Income ($k)', data: earningData.income },
              { name: 'Expenses ($k)', data: earningData.expenses },
            ]}
            options={{
              colors: ['#556ee6', '#34c38f'],
              dataLabels: { enabled: false },
              stroke: { curve: 'smooth', width: 2.5 },
              fill: {
                type: 'gradient',
                gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0.04, stops: [0, 95, 100] },
              },
              xaxis: { categories: earningData.categories },
              yaxis: {
                labels: {
                  formatter: (val: number) => `$${val}k`,
                },
              },
              legend: { position: 'top', horizontalAlign: 'right' },
              tooltip: { y: { formatter: (val: number) => `$${val},000` } },
            }}
          />
        </div>
      </section>

      {/* Sales Analytics + Revenue Statistics */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <ChartCard
            title="Sales Analytics"
            subtitle="Monthly sales channel comparison"
            type="bar"
            height={300}
            series={[
              { name: 'Online Store', data: salesData.online },
              { name: 'Direct Retail', data: salesData.offline },
              { name: 'Marketing Campaigns', data: salesData.marketing },
            ]}
            options={{
              colors: ['#556ee6', '#f1b44c', '#34c38f'],
              plotOptions: {
                bar: {
                  horizontal: false,
                  columnWidth: '45%',
                  borderRadius: 4,
                },
              },
              dataLabels: { enabled: false },
              xaxis: { categories: salesData.categories },
              legend: { position: 'bottom' },
              tooltip: { y: { formatter: (val: number) => `${val}k units` } },
            }}
          />
        </div>

        <div className="xl:col-span-5">
          <ChartCard
            title="Revenue Statistics"
            subtitle="Share by revenue category"
            type="donut"
            height={300}
            series={REVENUE_DONUT_DATA.series}
            options={{
              labels: REVENUE_DONUT_DATA.labels,
              colors: ['#556ee6', '#34c38f', '#f1b44c', '#f46a6a'],
              legend: { position: 'bottom' },
              plotOptions: {
                pie: {
                  donut: {
                    size: '68%',
                    labels: {
                      show: true,
                      total: {
                        show: true,
                        label: 'Total',
                        formatter: () => '$35,723',
                      },
                    },
                  },
                },
              },
              dataLabels: {
                enabled: true,
                formatter: (val: number) => `${val.toFixed(0)}%`,
              },
            }}
          />
        </div>
      </section>

      {/* Weekly Activity Chart + Recent Activity + Top Countries */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-12">
        <div className="xl:col-span-4">
          <ChartCard
            title="Activity Chart"
            subtitle="Weekly visits vs conversions"
            type="line"
            height={285}
            series={[
              { name: 'Visits', data: ACTIVITY_LINE_DATA.visits },
              { name: 'Conversions', data: ACTIVITY_LINE_DATA.conversions },
            ]}
            options={{
              colors: ['#556ee6', '#50a5f1'],
              stroke: { curve: 'smooth', width: [2.5, 2.5] },
              markers: { size: 3.5 },
              xaxis: { categories: ACTIVITY_LINE_DATA.categories },
              legend: { position: 'bottom' },
            }}
          />
        </div>

        <div className="xl:col-span-4">
          <ActivityTimeline />
        </div>

        <div className="lg:col-span-2 xl:col-span-4">
          <TopCountries />
        </div>
      </section>

      {/* Top Selling Products + Recent Orders */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-5">
          <TopProducts />
        </div>
        <div className="xl:col-span-7">
          <RecentOrders />
        </div>
      </section>

      {/* Latest Transactions */}
      <section>
        <TransactionsTable />
      </section>
    </div>
  );
};
