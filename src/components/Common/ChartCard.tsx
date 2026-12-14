import React from 'react';
import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';
import { useTheme } from '../../context/ThemeContext';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  type: 'line' | 'area' | 'bar' | 'donut' | 'pie' | 'radialBar';
  series: React.ComponentProps<typeof Chart>['series'];
  options: ApexOptions;
  height?: number;
  headerRight?: React.ReactNode;
  children?: React.ReactNode;
}

export const ChartCard: React.FC<ChartCardProps> = ({
  title,
  subtitle,
  type,
  series,
  options,
  height = 300,
  headerRight,
  children,
}) => {
  const { settings } = useTheme();
  const isDark = settings.theme === 'dark';

  const mergedOptions: ApexOptions = {
    ...options,
    chart: {
      fontFamily: '"Plus Jakarta Sans", sans-serif',
      toolbar: { show: false },
      background: 'transparent',
      ...options.chart,
    },
    theme: {
      mode: isDark ? 'dark' : 'light',
      ...options.theme,
    },
    grid: {
      borderColor: isDark ? '#32394e' : '#eff2f7',
      strokeDashArray: 3,
      ...options.grid,
    },
  };

  return (
    <div className="skote-card flex h-full flex-col p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-[15px] font-semibold text-[#495057] dark:text-[#eff2f7]">{title}</h3>
          {subtitle && <p className="mt-0.5 text-[12px] text-[#74788d] dark:text-[#a6b0cf]">{subtitle}</p>}
        </div>
        {headerRight}
      </div>
      {children}
      <div className="w-full flex-1 min-h-0">
        <Chart type={type} series={series} options={mergedOptions} height={height} width="100%" />
      </div>
    </div>
  );
};
