import React, { useEffect, useRef, useState } from 'react';
import { Bell, CheckCircle2, Clock, ShoppingBag, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Avatar } from '../Common/Avatar';
import { ASSETS } from '../../data/dashboardData';

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'order' | 'chat' | 'shipped';
  avatar?: string;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Your order is placed',
    message: 'New order #VL2546 from Claire Beaumont ($620.00)',
    time: '3 min ago',
    read: false,
    type: 'order',
  },
  {
    id: 'n2',
    title: 'Sarah Jenkins',
    message: 'Hey Himanshu, Q4 revenue charts are ready for review.',
    time: '1 hour ago',
    read: false,
    type: 'chat',
    avatar: ASSETS.sarahAvatar,
  },
  {
    id: 'n3',
    title: 'Your item is shipped',
    message: 'Order #VL2540 dispatched via Express Courier.',
    time: '2 hours ago',
    read: false,
    type: 'shipped',
  },
  {
    id: 'n4',
    title: 'Marcus Vance',
    message: 'Himanshu, staging deploy passed all checks with 0 errors.',
    time: '4 hours ago',
    read: true,
    type: 'chat',
    avatar: ASSETS.marcusAvatar,
  },
];

export const NotificationDropdown: React.FC<{ isColoredTopbar?: boolean }> = ({ isColoredTopbar }) => {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(INITIAL_NOTIFICATIONS);
  const ref = useRef<HTMLDivElement>(null);

  const unreadCount = items.filter((i) => !i.read).length;

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const markAllRead = () => {
    setItems((prev) => prev.map((i) => ({ ...i, read: true })));
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Notifications"
        aria-expanded={open}
        className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
          isColoredTopbar
            ? 'text-white/90 hover:bg-white/10'
            : 'text-[#555b6d] hover:bg-[#f8f8fb] dark:text-[#a6b0cf] dark:hover:bg-[#32394e]'
        }`}
      >
        <Bell className="h-[19px] w-[19px]" />
        {unreadCount > 0 && (
          <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#f46a6a] px-1 text-[10px] font-bold text-white tabular-nums">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="skote-card absolute right-0 top-12 z-50 w-80 overflow-hidden shadow-xl">
          <div className="flex items-center justify-between border-b border-[#eff2f7] px-4 py-3 dark:border-[#32394e]">
            <span className="text-[13px] font-semibold text-[#495057] dark:text-[#eff2f7]">
              Notifications ({unreadCount})
            </span>
            <button
              type="button"
              onClick={markAllRead}
              className="text-[12px] font-medium text-[#556ee6] hover:underline"
            >
              Mark all read
            </button>
          </div>

          <div className="max-h-72 overflow-y-auto divide-y divide-[#eff2f7] dark:divide-[#32394e] skote-scroll">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setItems((prev) => prev.map((n) => (n.id === item.id ? { ...n, read: true } : n)))
                }
                className={`flex w-full items-start gap-3 px-4 py-3 text-start transition-colors hover:bg-[#f8f8fb] dark:hover:bg-[#32394e]/50 ${
                  !item.read ? 'bg-[#556ee6]/[0.04]' : ''
                }`}
              >
                {item.avatar ? (
                  <Avatar src={item.avatar} name={item.title} size="sm" />
                ) : (
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white ${
                      item.type === 'order' ? 'bg-[#556ee6]' : item.type === 'shipped' ? 'bg-[#34c38f]' : 'bg-[#50a5f1]'
                    }`}
                  >
                    {item.type === 'order' ? (
                      <ShoppingBag className="h-4 w-4" />
                    ) : item.type === 'shipped' ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <MessageCircle className="h-4 w-4" />
                    )}
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-[13px] font-medium text-[#495057] dark:text-[#eff2f7]">
                      {item.title}
                    </p>
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-[12px] text-[#74788d] dark:text-[#a6b0cf]">
                    {item.message}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-[#74788d] dark:text-[#a6b0cf]">
                    <Clock className="h-3 w-3" />
                    {item.time}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="border-t border-[#eff2f7] p-2.5 text-center dark:border-[#32394e]">
            <Link
              to="/profile/activity"
              onClick={() => setOpen(false)}
              className="text-[12px] font-medium text-[#556ee6] hover:underline"
            >
              View All Activity
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
