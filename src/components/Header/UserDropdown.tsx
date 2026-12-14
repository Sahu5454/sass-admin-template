import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Lock, LogOut, Settings, User, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Avatar } from '../Common/Avatar';
import { useTheme } from '../../context/ThemeContext';

export const UserDropdown: React.FC<{ isColoredTopbar?: boolean }> = ({ isColoredTopbar }) => {
  const { userProfile } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="User profile menu"
        className={`flex items-center gap-2.5 rounded-md px-2 py-1.5 transition-colors ${
          isColoredTopbar
            ? 'text-white hover:bg-white/10'
            : 'text-[#495057] hover:bg-[#f8f8fb] dark:text-[#eff2f7] dark:hover:bg-[#32394e]'
        }`}
      >
        <Avatar src={userProfile.avatar} name={userProfile.name} size="sm" />
        <div className="hidden text-start md:block">
          <div className="text-[13px] font-medium leading-tight whitespace-nowrap">{userProfile.name}</div>
          <div
            className={`text-[11px] leading-tight whitespace-nowrap ${
              isColoredTopbar ? 'text-white/75' : 'text-[#74788d] dark:text-[#a6b0cf]'
            }`}
          >
            {userProfile.role}
          </div>
        </div>
        <ChevronDown className="hidden h-3.5 w-3.5 opacity-75 md:block" />
      </button>

      {open && (
        <div className="skote-card absolute right-0 top-12 z-50 w-52 py-1.5 shadow-xl">
          <Link
            to="/profile"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-4 py-2 text-[13px] text-[#495057] hover:bg-[#f8f8fb] dark:text-[#eff2f7] dark:hover:bg-[#32394e]"
          >
            <User className="h-4 w-4 text-[#74788d]" />
            <span>Profile</span>
          </Link>
          <Link
            to="/dashboard/crypto"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-4 py-2 text-[13px] text-[#495057] hover:bg-[#f8f8fb] dark:text-[#eff2f7] dark:hover:bg-[#32394e]"
          >
            <Wallet className="h-4 w-4 text-[#74788d]" />
            <span>My Wallet</span>
          </Link>
          <Link
            to="/profile/settings"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-4 py-2 text-[13px] text-[#495057] hover:bg-[#f8f8fb] dark:text-[#eff2f7] dark:hover:bg-[#32394e]"
          >
            <Settings className="h-4 w-4 text-[#74788d]" />
            <span>Settings</span>
          </Link>
          <Link
            to="/auth/lock-screen"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-4 py-2 text-[13px] text-[#495057] hover:bg-[#f8f8fb] dark:text-[#eff2f7] dark:hover:bg-[#32394e]"
          >
            <Lock className="h-4 w-4 text-[#74788d]" />
            <span>Lock Screen</span>
          </Link>
          <div className="my-1 border-t border-[#eff2f7] dark:border-[#32394e]" />
          <Link
            to="/auth/login"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-4 py-2 text-[13px] text-[#f46a6a] hover:bg-[#f46a6a]/10"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </Link>
        </div>
      )}
    </div>
  );
};
