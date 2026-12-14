import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RECENT_ACTIVITIES } from '../../data/dashboardData';
import { Avatar } from '../Common/Avatar';

export const ActivityTimeline: React.FC = () => {
  return (
    <div className="skote-card flex h-full flex-col p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-[15px] font-semibold text-[#495057] dark:text-[#eff2f7]">Recent Activity</h3>
        <Link
          to="/profile/activity"
          className="text-[12px] font-medium text-[#556ee6] hover:underline"
        >
          View All
        </Link>
      </div>

      <ol className="relative flex-1 space-y-5 border-s border-dashed border-[#ced4da] ps-5 dark:border-[#32394e]">
        {RECENT_ACTIVITIES.map((item) => (
          <li key={item.id} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -start-[26px] top-1 flex h-3 w-3 items-center justify-center rounded-full border-2 border-white dark:border-[#2a3042] ${
                item.active ? 'bg-[#556ee6]' : 'bg-[#ced4da] dark:bg-[#495057]'
              }`}
            />
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-[12px] font-semibold text-[#495057] dark:text-[#eff2f7]">
                  <span>{item.user}</span>
                  <span className="text-[#74788d] dark:text-[#a6b0cf]" aria-hidden="true">·</span>
                  <span className="font-normal text-[#74788d] dark:text-[#a6b0cf] tabular-nums">{item.time}</span>
                </div>
                <p className="mt-1 text-[13px] font-medium text-[#495057] dark:text-[#eff2f7]">{item.title}</p>
                <p className="mt-0.5 text-[12px] text-[#74788d] dark:text-[#a6b0cf]">{item.description}</p>
              </div>
              <Avatar src={item.avatar} name={item.user} size="sm" />
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-5 pt-2 text-center">
        <Link
          to="/profile/activity"
          className="inline-flex items-center gap-1.5 rounded-md bg-[#556ee6]/10 px-4 py-2 text-[12px] font-medium text-[#556ee6] hover:bg-[#556ee6] hover:text-white transition-colors"
        >
          <span>View More</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
};
