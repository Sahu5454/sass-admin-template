import React from 'react';
import { MapPin } from 'lucide-react';
import { TOP_COUNTRIES } from '../../data/dashboardData';

const BAR_COLORS = ['bg-[#556ee6]', 'bg-[#34c38f]', 'bg-[#f1b44c]', 'bg-[#50a5f1]', 'bg-[#f46a6a]'];

export const TopCountries: React.FC = () => {
  return (
    <div className="skote-card flex h-full flex-col p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-[15px] font-semibold text-[#495057] dark:text-[#eff2f7]">Top Cities Selling Product</h3>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#556ee6]/15 text-[#556ee6]">
          <MapPin className="h-4 w-4" />
        </span>
      </div>

      <div className="mb-5 text-center">
        <p className="text-[24px] font-bold text-[#495057] tabular-nums dark:text-[#eff2f7]">5,141</p>
        <p className="text-[12.5px] text-[#74788d] dark:text-[#a6b0cf]">Global Market Orders</p>
      </div>

      <div className="space-y-4 flex-1">
        {TOP_COUNTRIES.map((item, idx) => (
          <div key={item.id}>
            <div className="mb-1.5 flex items-center justify-between text-[13px]">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-5 w-7 items-center justify-center rounded bg-[#f8f8fb] text-[10px] font-bold text-[#495057] border border-[#eff2f7] dark:bg-[#222736] dark:text-[#eff2f7] dark:border-[#32394e]">
                  {item.code}
                </span>
                <span className="font-medium text-[#495057] dark:text-[#eff2f7]">{item.country}</span>
              </div>
              <div className="flex items-center gap-2 tabular-nums">
                <span className="font-semibold text-[#495057] dark:text-[#eff2f7]">{item.sales.toLocaleString()}</span>
                <span className="text-[11.5px] text-[#74788d]">({item.percentage}%)</span>
              </div>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#eff2f7] dark:bg-[#32394e]">
              <div
                className={`h-full rounded-full ${BAR_COLORS[idx % BAR_COLORS.length]}`}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
