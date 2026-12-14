import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { Avatar } from '../Common/Avatar';

export const WelcomeCard: React.FC = () => {
  const { userProfile } = useTheme();

  return (
    <div className="skote-card flex h-full flex-col overflow-hidden">
      {/* Top Indigo Banner */}
      <div className="relative bg-[#556ee6]/15 px-5 pb-8 pt-5 dark:bg-[#556ee6]/20">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[16px] font-semibold text-[#556ee6]">Welcome Back, {userProfile.name}!</h2>
            <p className="mt-1 text-[13px] text-[#556ee6]/85">Rudra Innovative · Velora Admin</p>
          </div>

          <svg viewBox="0 0 120 64" className="h-14 w-24 shrink-0 text-[#556ee6]/30" fill="none" aria-hidden="true">
            <rect x="14" y="10" width="92" height="44" rx="6" fill="currentColor" />
            <circle cx="38" cy="30" r="9" fill="#556ee6" fillOpacity="0.45" />
            <rect x="54" y="22" width="38" height="5" rx="2.5" fill="#556ee6" fillOpacity="0.5" />
            <rect x="54" y="32" width="26" height="5" rx="2.5" fill="#556ee6" fillOpacity="0.35" />
          </svg>
        </div>
      </div>

      {/* Avatar & Stats */}
      <div className="relative flex flex-1 flex-col justify-between px-5 pb-5 pt-0">
        <div className="-mt-7 mb-4 flex items-end justify-between gap-4">
          <div className="flex items-end gap-3">
            <div className="rounded-full border-4 border-white bg-white shadow-sm dark:border-[#2a3042] dark:bg-[#2a3042]">
              <Avatar src={userProfile.avatar} name={userProfile.name} size="lg" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <p className="text-[14px] font-semibold text-[#495057] dark:text-[#eff2f7] truncate">
              {userProfile.name}
            </p>
            <p className="mt-0.5 text-[12px] text-[#74788d] dark:text-[#a6b0cf] truncate">{userProfile.role}</p>
          </div>

          <div>
            <p className="text-[15px] font-semibold text-[#495057] tabular-nums dark:text-[#eff2f7]">125</p>
            <p className="mt-0.5 text-[12px] text-[#74788d] dark:text-[#a6b0cf]">Projects</p>
          </div>

          <div>
            <p className="text-[15px] font-semibold text-[#495057] tabular-nums dark:text-[#eff2f7]">$1,245</p>
            <p className="mt-0.5 text-[12px] text-[#74788d] dark:text-[#a6b0cf]">Revenue</p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#eff2f7] pt-4 dark:border-[#32394e]">
          <Link
            to="/profile"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#556ee6] px-3.5 py-2 text-[12px] font-medium text-white transition-colors hover:bg-[#485ec4]"
          >
            <span>View Profile</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <span className="text-[12px] text-[#34c38f] font-medium tabular-nums">+25.2% this month</span>
        </div>
      </div>
    </div>
  );
};
