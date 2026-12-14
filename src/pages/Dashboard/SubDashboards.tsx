import React, { useState } from 'react';
import { Briefcase, Coins, FileText, TrendingUp, Users } from 'lucide-react';
import { Breadcrumb } from '../../components/Common/Breadcrumb';
import { ChartCard } from '../../components/Common/ChartCard';
import { useTheme } from '../../context/ThemeContext';

export const SaasDashboard: React.FC = () => {
  const [period, setPeriod] = useState<'monthly' | 'annual'>('monthly');

  return (
    <div className="space-y-6">
      <Breadcrumb
        title="SaaS Dashboard"
        breadcrumbItem="SaaS"
        actions={
          <div className="inline-flex rounded-md border border-[#eff2f7] bg-white p-0.5 dark:border-[#32394e] dark:bg-[#2a3042]">
            <button
              type="button"
              onClick={() => setPeriod('monthly')}
              className={`rounded px-3 py-1 text-[12px] font-medium ${
                period === 'monthly' ? 'bg-[#556ee6] text-white' : 'text-[#74788d]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setPeriod('annual')}
              className={`rounded px-3 py-1 text-[12px] font-medium ${
                period === 'annual' ? 'bg-[#556ee6] text-white' : 'text-[#74788d]'
              }`}
            >
              Annual
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {[
          { label: 'Active Subscriptions', value: period === 'monthly' ? '2,482' : '28,940', delta: '+11.4%' },
          { label: 'Monthly Recurring Revenue', value: period === 'monthly' ? '$64,320' : '$742,100', delta: '+18.2%' },
          { label: 'Net Retention Rate', value: '108.4%', delta: '+2.1%' },
        ].map((card) => (
          <div key={card.label} className="skote-card p-5">
            <p className="text-[13px] text-[#74788d] dark:text-[#a6b0cf]">{card.label}</p>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-[22px] font-bold text-[#495057] tabular-nums dark:text-[#eff2f7]">{card.value}</span>
              <span className="rounded bg-[#34c38f]/15 px-2 py-0.5 text-[11px] font-semibold text-[#229a6f] dark:text-[#34c38f]">
                {card.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <ChartCard
            title="MRR Growth & Churn Analysis"
            type="area"
            height={310}
            series={[
              {
                name: 'New MRR ($k)',
                data: period === 'monthly' ? [24, 31, 38, 42, 48, 56, 64] : [180, 240, 310, 420, 510, 620, 742],
              },
              {
                name: 'Expansion ($k)',
                data: period === 'monthly' ? [12, 16, 19, 22, 26, 29, 34] : [85, 112, 145, 190, 230, 285, 340],
              },
            ]}
            options={{
              colors: ['#556ee6', '#34c38f'],
              stroke: { curve: 'smooth', width: 2.5 },
              xaxis: { categories: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'] },
              dataLabels: { enabled: false },
            }}
          />
        </div>
        <div className="xl:col-span-4">
          <ChartCard
            title="Plan Distribution"
            type="donut"
            height={310}
            series={[48, 34, 18]}
            options={{
              labels: ['Enterprise', 'Pro Team', 'Starter'],
              colors: ['#556ee6', '#34c38f', '#f1b44c'],
              legend: { position: 'bottom' },
            }}
          />
        </div>
      </div>
    </div>
  );
};

export const CryptoDashboard: React.FC = () => {
  const { addToast } = useTheme();
  const [orderSide, setOrderSide] = useState<'buy' | 'sell'>('buy');
  const [btcAmount, setBtcAmount] = useState('0.25');

  const coins = [
    { symbol: 'BTC', name: 'Bitcoin', price: '$67,420.00', change: '+4.18%', positive: true },
    { symbol: 'ETH', name: 'Ethereum', price: '$3,180.50', change: '+2.64%', positive: true },
    { symbol: 'SOL', name: 'Solana', price: '$168.40', change: '-1.22%', positive: false },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb title="Crypto Dashboard" breadcrumbItem="Crypto" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {coins.map((c) => (
          <div key={c.symbol} className="skote-card flex items-center justify-between p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f1b44c]/15 font-bold text-[#c88a1e] dark:text-[#f1b44c]">
                <Coins className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[14px] font-semibold text-[#495057] dark:text-[#eff2f7]">{c.name}</p>
                <p className="text-[12px] text-[#74788d]">{c.symbol}/USD</p>
              </div>
            </div>
            <div className="text-end">
              <p className="text-[15px] font-bold text-[#495057] tabular-nums dark:text-[#eff2f7]">{c.price}</p>
              <p className={`text-[12px] font-semibold tabular-nums ${c.positive ? 'text-[#34c38f]' : 'text-[#f46a6a]'}`}>
                {c.change}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <ChartCard
            title="BTC / USD Portfolio Valuation"
            type="area"
            height={300}
            series={[{ name: 'BTC Price ($)', data: [58400, 60120, 59800, 62400, 64900, 65800, 67420] }]}
            options={{
              colors: ['#f1b44c'],
              stroke: { curve: 'smooth', width: 2.5 },
              xaxis: { categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
              dataLabels: { enabled: false },
            }}
          />
        </div>

        <div className="skote-card p-5 xl:col-span-4">
          <h3 className="mb-4 text-[15px] font-semibold text-[#495057] dark:text-[#eff2f7]">Quick Trade</h3>
          <div className="mb-4 grid grid-cols-2 gap-2 rounded-md bg-[#f8f8fb] p-1 dark:bg-[#222736]">
            <button
              type="button"
              onClick={() => setOrderSide('buy')}
              className={`rounded py-1.5 text-[12.5px] font-semibold ${
                orderSide === 'buy' ? 'bg-[#34c38f] text-white' : 'text-[#74788d]'
              }`}
            >
              Buy BTC
            </button>
            <button
              type="button"
              onClick={() => setOrderSide('sell')}
              className={`rounded py-1.5 text-[12.5px] font-semibold ${
                orderSide === 'sell' ? 'bg-[#f46a6a] text-white' : 'text-[#74788d]'
              }`}
            >
              Sell BTC
            </button>
          </div>
          <label className="block text-[12px] font-medium text-[#74788d]">Amount (BTC)</label>
          <input
            type="number"
            step="0.01"
            min="0.01"
            value={btcAmount}
            onChange={(e) => setBtcAmount(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-[#ced4da] bg-white px-3 py-2 text-[13px] tabular-nums dark:border-[#32394e] dark:bg-[#222736] dark:text-[#eff2f7]"
          />
          <p className="mt-3 text-[12.5px] text-[#74788d] tabular-nums">
            Estimated Total:{' '}
            <strong className="text-[#495057] dark:text-[#eff2f7]">
              ${(Number(btcAmount || 0) * 67420).toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </strong>
          </p>
          <button
            type="button"
            onClick={() =>
              addToast(
                'Order Executed',
                `${orderSide === 'buy' ? 'Bought' : 'Sold'} ${btcAmount} BTC at market price.`,
                'success'
              )
            }
            className="mt-4 w-full rounded-md bg-[#556ee6] py-2 text-[13px] font-semibold text-white hover:bg-[#485ec4]"
          >
            {orderSide === 'buy' ? 'Place Buy Order' : 'Place Sell Order'}
          </button>
        </div>
      </div>
    </div>
  );
};

export const BlogDashboard: React.FC = () => {
  const posts = [
    { title: 'Designing Scalable Design Systems in 2026', date: '14 Oct, 2026', views: '12,480', comments: 42 },
    { title: 'Optimizing Enterprise Tables for Accessibility', date: '10 Oct, 2026', views: '8,920', comments: 28 },
    { title: 'Understanding SaaS Cohort Retention Curves', date: '04 Oct, 2026', views: '6,310', comments: 19 },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb title="Blog Dashboard" breadcrumbItem="Blog" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {[
          { label: 'Total Posts', value: '120', Icon: FileText },
          { label: 'Monthly Visitors', value: '86,420', Icon: Users },
          { label: 'Engagement Rate', value: '68.4%', Icon: TrendingUp },
        ].map(({ label, value, Icon }) => (
          <div key={label} className="skote-card flex items-center justify-between p-5">
            <div>
              <p className="text-[13px] text-[#74788d] dark:text-[#a6b0cf]">{label}</p>
              <p className="mt-1.5 text-[22px] font-bold text-[#495057] tabular-nums dark:text-[#eff2f7]">{value}</p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#556ee6]/15 text-[#556ee6]">
              <Icon className="h-5 w-5" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <ChartCard
            title="Visitors & Page Views"
            type="bar"
            height={290}
            series={[
              { name: 'Unique Visitors', data: [4200, 5100, 4800, 6300, 7100, 6900, 8200] },
              { name: 'Page Views', data: [9800, 11400, 10800, 14200, 16500, 15900, 18400] },
            ]}
            options={{
              colors: ['#556ee6', '#50a5f1'],
              xaxis: { categories: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'] },
              dataLabels: { enabled: false },
            }}
          />
        </div>
        <div className="skote-card p-5 xl:col-span-5">
          <h3 className="mb-4 text-[15px] font-semibold text-[#495057] dark:text-[#eff2f7]">Popular Posts</h3>
          <div className="divide-y divide-[#eff2f7] dark:divide-[#32394e]">
            {posts.map((post) => (
              <div key={post.title} className="py-3.5 first:pt-0 last:pb-0">
                <p className="font-medium text-[#495057] dark:text-[#eff2f7]">{post.title}</p>
                <div className="mt-1.5 flex items-center gap-3 text-[12px] text-[#74788d] tabular-nums">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.views} views</span>
                  <span>·</span>
                  <span>{post.comments} comments</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const JobsDashboard: React.FC = () => {
  const openings = [
    { role: 'Senior Frontend Architect', dept: 'Engineering', applicants: 48, type: 'Full Time', location: 'Remote' },
    { role: 'Product Designer (Design Systems)', dept: 'Design', applicants: 34, type: 'Full Time', location: 'San Francisco' },
    { role: 'Data Visualization Specialist', dept: 'Analytics', applicants: 22, type: 'Contract', location: 'London' },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb title="Jobs Dashboard" breadcrumbItem="Jobs" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-4">
        {[
          { label: 'Job Views', value: '14,487', delta: '+18.4%' },
          { label: 'New Applications', value: '4,321', delta: '+9.2%' },
          { label: 'Interviews Scheduled', value: '312', delta: '+6.8%' },
          { label: 'Hires Completed', value: '48', delta: '+12.0%' },
        ].map((item) => (
          <div key={item.label} className="skote-card p-5">
            <p className="text-[13px] text-[#74788d] dark:text-[#a6b0cf]">{item.label}</p>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-[20px] font-bold text-[#495057] tabular-nums dark:text-[#eff2f7]">{item.value}</span>
              <span className="text-[12px] font-semibold text-[#34c38f] tabular-nums">{item.delta}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-6">
          <ChartCard
            title="Applications Received vs Hired"
            type="line"
            height={280}
            series={[
              { name: 'Applications', data: [120, 145, 162, 189, 210, 240, 265] },
              { name: 'Shortlisted', data: [38, 44, 52, 61, 68, 74, 82] },
            ]}
            options={{
              colors: ['#556ee6', '#34c38f'],
              stroke: { curve: 'smooth', width: 2.5 },
              xaxis: { categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
            }}
          />
        </div>
        <div className="skote-card p-5 xl:col-span-6">
          <h3 className="mb-4 text-[15px] font-semibold text-[#495057] dark:text-[#eff2f7]">Active Job Openings</h3>
          <div className="space-y-3">
            {openings.map((job) => (
              <div
                key={job.role}
                className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#eff2f7] p-3.5 dark:border-[#32394e]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#556ee6]/15 text-[#556ee6]">
                    <Briefcase className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#495057] dark:text-[#eff2f7]">{job.role}</p>
                    <p className="text-[12px] text-[#74788d]">
                      {job.dept} · {job.location} · {job.type}
                    </p>
                  </div>
                </div>
                <span className="rounded bg-[#556ee6]/15 px-2.5 py-1 text-[12px] font-semibold text-[#556ee6] tabular-nums">
                  {job.applicants} applicants
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
