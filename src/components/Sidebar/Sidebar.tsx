import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BarChart3,
  Briefcase,
  Calendar,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Compass,
  FileCode,
  FileText,
  FolderOpen,
  Home,
  Kanban,
  Layers,
  Layout,
  Mail,
  MapPin,
  MessageSquare,
  Palette,
  ShieldCheck,
  Sparkles,
  Store,
  Table,
  UserCheck,
  X,
} from 'lucide-react';
import { NAVIGATION_SECTIONS } from '../../data/navigationData';
import { useTheme } from '../../context/ThemeContext';
import type { NavItem } from '../../types/skote';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Home,
  Calendar,
  MessageSquare,
  FolderOpen,
  Store,
  Briefcase,
  Mail,
  FileText,
  Layers,
  Kanban,
  UserCheck,
  ShieldCheck,
  FileCode,
  Layout,
  Palette,
  ClipboardList,
  Table,
  BarChart3,
  Sparkles,
  MapPin,
  Compass,
};

export const SkoteLogoMark: React.FC<{ className?: string }> = ({ className = 'h-7 w-7' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <rect x="2" y="2" width="32" height="32" rx="8" fill="#556ee6" />
    <path
      d="M18 8L27 13V23L18 28L9 23V13L18 8Z"
      stroke="white"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path d="M18 14L22.5 16.6V21.4L18 24L13.5 21.4V16.6L18 14Z" fill="white" />
  </svg>
);

export const Sidebar: React.FC = () => {
  const location = useLocation();
  const { settings, updateSettings, mobileMenuOpen, setMobileMenuOpen, addToast } = useTheme();
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({ dashboard: true });

  const isCondensed = settings.sidebarSize === 'condensed';
  const isCompact = settings.sidebarSize === 'compact';

  // Expand parent submenu matching current route
  useEffect(() => {
    const matched: Record<string, boolean> = {};
    for (const sec of NAVIGATION_SECTIONS) {
      for (const item of sec.items) {
        if (item.children?.some((c) => c.path === location.pathname)) {
          matched[item.id] = true;
        }
      }
    }
    if (Object.keys(matched).length > 0) {
      setOpenMenus((prev) => ({ ...prev, ...matched }));
    }
  }, [location.pathname]);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, setMobileMenuOpen]);

  const toggleMenu = (id: string) => {
    setOpenMenus((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleActionItem = (item: NavItem) => {
    if (!item.actionType || !item.actionValue) return;
    if (item.actionType === 'layoutType') {
      updateSettings({ layoutType: item.actionValue as 'vertical' | 'horizontal' });
    } else if (item.actionType === 'layoutWidth') {
      updateSettings({ layoutWidth: item.actionValue as 'fluid' | 'boxed' });
    } else if (item.actionType === 'layoutPosition') {
      updateSettings({ layoutPosition: item.actionValue as 'fixed' | 'scrollable' });
    }
    addToast('Layout Updated', `Switched layout setting to ${item.label}.`, 'info');
  };

  const themeClasses = {
    dark: 'bg-[#2a3042] text-[#a6b0cf] border-[#32394e]',
    light: 'bg-white text-[#545a6d] border-[#eff2f7] dark:bg-[#2a3042] dark:text-[#a6b0cf] dark:border-[#32394e]',
    colored: 'bg-[#556ee6] text-white/85 border-white/10',
    brand: 'bg-[#0a1832] text-[#a6b0cf] border-white/10',
  }[settings.sidebarTheme];

  const isDarkSurface = settings.sidebarTheme !== 'light' || settings.theme === 'dark';

  const activeTextClass = isDarkSurface ? 'text-white font-medium' : 'text-[#556ee6] font-semibold';
  const hoverItemClass =
    settings.sidebarTheme === 'colored'
      ? 'hover:bg-white/10 hover:text-white'
      : isDarkSurface
        ? 'hover:bg-[#32394e]/60 hover:text-white'
        : 'hover:bg-[#f8f8fb] hover:text-[#556ee6]';

  const widthClass = isCondensed ? 'lg:w-[70px]' : isCompact ? 'lg:w-[190px]' : 'lg:w-[250px]';
  const positionSide = settings.rtl ? 'right-0 border-l' : 'left-0 border-r';

  return (
    <>
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/45 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Primary Sidebar"
        className={`fixed inset-y-0 z-50 flex flex-col transition-all duration-200 ${positionSide} ${themeClasses} w-[250px] ${widthClass} ${
          mobileMenuOpen
            ? 'translate-x-0'
            : settings.rtl
              ? 'translate-x-full lg:translate-x-0'
              : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Logo Box */}
        <div className="flex h-[70px] shrink-0 items-center justify-between px-5">
          <Link to="/" className="flex items-center gap-2.5 whitespace-nowrap">
            <SkoteLogoMark className="h-7 w-7 shrink-0" />
            {!isCondensed && (
              <span
                className={`text-[18px] font-bold tracking-wider ${
                  isDarkSurface ? 'text-white' : 'text-[#495057]'
                }`}
              >
                SKOTE
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close sidebar"
            className="rounded p-1 opacity-75 hover:opacity-100 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Nav */}
        <nav className="flex-1 overflow-y-auto px-3 pb-6 pt-2 skote-scroll">
          {NAVIGATION_SECTIONS.map((section) => (
            <div key={section.title} className="mb-4">
              {!isCondensed && (
                <div className="mb-1.5 px-3 text-[11px] font-semibold tracking-wider uppercase opacity-60">
                  {section.title}
                </div>
              )}

              <ul className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon ? ICON_MAP[item.icon] ?? Home : Home;
                  const hasChildren = Boolean(item.children && item.children.length > 0);
                  const isChildActive = item.children?.some((c) => c.path === location.pathname);
                  const isSelfActive = item.path === location.pathname;
                  const isActive = isSelfActive || isChildActive;
                  const isOpen = Boolean(openMenus[item.id]);

                  if (!hasChildren && item.path) {
                    return (
                      <li key={item.id} className="group relative">
                        <Link
                          to={item.path}
                          title={isCondensed ? item.label : undefined}
                          className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-[13px] transition-colors ${hoverItemClass} ${
                            isActive ? activeTextClass : ''
                          } ${isCondensed ? 'justify-center px-2' : ''}`}
                        >
                          <Icon className="h-[18px] w-[18px] shrink-0" />
                          {!isCondensed && <span className="truncate flex-1">{item.label}</span>}
                        </Link>
                      </li>
                    );
                  }

                  return (
                    <li key={item.id} className="group relative">
                      <button
                        type="button"
                        onClick={() => toggleMenu(item.id)}
                        aria-expanded={isOpen}
                        title={isCondensed ? item.label : undefined}
                        className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-[13px] transition-colors ${hoverItemClass} ${
                          isActive ? activeTextClass : ''
                        } ${isCondensed ? 'justify-center px-2' : ''}`}
                      >
                        <Icon className="h-[18px] w-[18px] shrink-0" />
                        {!isCondensed && (
                          <>
                            <span className="truncate flex-1 text-start">{item.label}</span>
                            {item.badge && (
                              <span className="rounded bg-[#556ee6] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                                {item.badge.text}
                              </span>
                            )}
                            {isOpen ? (
                              <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-75" />
                            ) : (
                              <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-75" />
                            )}
                          </>
                        )}
                      </button>

                      {/* Expanded Submenu */}
                      {!isCondensed && isOpen && item.children && (
                        <ul className="mt-0.5 space-y-0.5 ps-9 pe-2">
                          {item.children.map((child) => {
                            const childActive = child.path === location.pathname;
                            if (child.actionType) {
                              return (
                                <li key={child.id}>
                                  <button
                                    type="button"
                                    onClick={() => handleActionItem(child)}
                                    className={`block w-full rounded px-2.5 py-1.5 text-start text-[12.5px] transition-colors ${hoverItemClass}`}
                                  >
                                    {child.label}
                                  </button>
                                </li>
                              );
                            }
                            return (
                              <li key={child.id}>
                                <Link
                                  to={child.path || '/'}
                                  className={`block rounded px-2.5 py-1.5 text-[12.5px] transition-colors ${hoverItemClass} ${
                                    childActive ? activeTextClass : 'opacity-85'
                                  }`}
                                >
                                  {child.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}

                      {/* Condensed Mode Hover Flyout */}
                      {isCondensed && item.children && (
                        <div
                          className={`invisible absolute top-0 z-50 hidden w-48 rounded-md border p-2 shadow-xl group-hover:visible group-hover:block ${themeClasses} ${
                            settings.rtl ? 'right-full mr-1' : 'left-full ml-1'
                          }`}
                        >
                          <div className="mb-1 border-b border-current/10 px-2.5 py-1 text-[12px] font-semibold">
                            {item.label}
                          </div>
                          <ul className="space-y-0.5">
                            {item.children.map((child) =>
                              child.actionType ? (
                                <li key={child.id}>
                                  <button
                                    type="button"
                                    onClick={() => handleActionItem(child)}
                                    className={`block w-full rounded px-2.5 py-1.5 text-start text-[12px] ${hoverItemClass}`}
                                  >
                                    {child.label}
                                  </button>
                                </li>
                              ) : (
                                <li key={child.id}>
                                  <Link
                                    to={child.path || '/'}
                                    className={`block rounded px-2.5 py-1.5 text-[12px] ${hoverItemClass} ${
                                      child.path === location.pathname ? activeTextClass : ''
                                    }`}
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
};
