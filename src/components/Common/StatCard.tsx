import React from 'react';
import Chart from 'react-apexcharts';
import { DollarSign, ShoppingCart, TrendingDown, TrendingUp, Users, Wallet } from 'lucide-react';
import type { KpiStat } from '../../types/skote';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  cart: ShoppingCart,
  dollar: DollarSign,
  users: Users,
  wallet: Wallet,
};

export const StatCard: React.FC<{ stat: KpiStat }> = ({ stat }) => {
  const Icon = ICON_MAP[stat.icon] ?? ShoppingCart;
  const sparkColor = stat.isPositive ? '#556ee6' : '#f46a6a';

  return (
    <div className="skote-card flex h-full flex-col justify-between overflow-hidden p-5 transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[13px] font-medium text-[#74788d] dark:text-[#a6b0cf]">{stat.title}</p>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight text-[#495057] tabular-nums dark:text-[#eff2f7]">
            {stat.value}
          </h2>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#556ee6] text-white shadow-sm">
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-4 flex items-end justify-between gap-2 pt-1">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5 text-[12px]">
          <span
            className={`inline-flex shrink-0 items-center gap-1 rounded px-1.5 py-0.5 font-semibold tabular-nums ${
              stat.isPositive
                ? 'bg-[#34c38f]/15 text-[#229a6f] dark:text-[#34c38f]'
                : 'bg-[#f46a6a]/15 text-[#d94646] dark:text-[#f46a6a]'
            }`}
          >
            {stat.isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            {stat.percentage}
          </span>
          <span className="truncate text-[#74788d] dark:text-[#a6b0cf]">From prev. period</span>
        </div>

        <div className="h-7 w-14 shrink-0 overflow-hidden" aria-hidden="true">
          <Chart
            type="area"
            height={28}
            width={56}
            series={[{ name: stat.title, data: stat.sparkline }]}
            options={{
              chart: { sparkline: { enabled: true }, animations: { enabled: false } },
              stroke: { curve: 'smooth', width: 2 },
              fill: {
                type: 'gradient',
                gradient: { opacityFrom: 0.35, opacityTo: 0.05 },
              },
              colors: [sparkColor],
              tooltip: { enabled: false },
            }}
          />
        </div>
      </div>
    </div>
  );
};
