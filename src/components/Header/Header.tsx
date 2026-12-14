import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Globe,
  Grid,
  Maximize2,
  Menu,
  Minimize2,
  Moon,
  Search,
  Settings,
  ShoppingCart,
  Sun,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { NAVIGATION_SECTIONS } from '../../data/navigationData';
import type { LanguageCode } from '../../types/skote';
import { NotificationDropdown } from './NotificationDropdown';
import { UserDropdown } from './UserDropdown';
import { BrandLogoMark } from '../Sidebar/Sidebar';

const LANGUAGES: { code: LanguageCode; label: string; flag: string }[] = [
  { code: 'en', label: 'English', flag: 'US' },
  { code: 'es', label: 'Spanish', flag: 'ES' },
  { code: 'de', label: 'German', flag: 'DE' },
  { code: 'it', label: 'Italian', flag: 'IT' },
  { code: 'ru', label: 'Russian', flag: 'RU' },
];

const QUICK_APPS = [
  { name: 'Ecommerce', path: '/ecommerce/products', color: 'bg-[#556ee6]' },
  { name: 'Kanban', path: '/apps/kanban', color: 'bg-[#34c38f]' },
  { name: 'Calendar', path: '/apps/calendar', color: 'bg-[#f1b44c]' },
  { name: 'Chat', path: '/apps/chat', color: 'bg-[#50a5f1]' },
  { name: 'Invoices', path: '/invoices/list', color: 'bg-[#f46a6a]' },
  { name: 'CRM Deals', path: '/crm/deals', color: 'bg-[#74788d]' },
];

export const Header: React.FC = () => {
  const {
    settings,
    updateSettings,
    toggleTheme,
    language,
    setLanguage,
    setSettingsOpen,
    setMobileMenuOpen,
    mobileMenuOpen,
    cart,
    addToast,
  } = useTheme();

  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [appsOpen, setAppsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);
  const appsRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
      if (appsRef.current && !appsRef.current.contains(e.target as Node)) setAppsOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchFocused(false);
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const allRoutes = useMemo(() => {
    const list: { label: string; path: string; section: string }[] = [];
    NAVIGATION_SECTIONS.forEach((sec) => {
      sec.items.forEach((item) => {
        if (item.path) list.push({ label: item.label, path: item.path, section: sec.title });
        item.children?.forEach((c) => {
          if (c.path) list.push({ label: `${item.label} / ${c.label}`, path: c.path, section: sec.title });
        });
      });
    });
    return list;
  }, []);

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return allRoutes.filter((r) => r.label.toLowerCase().includes(q)).slice(0, 7);
  }, [allRoutes, searchQuery]);

  const handleToggleSidebar = () => {
    if (window.innerWidth < 1024) {
      setMobileMenuOpen(!mobileMenuOpen);
    } else if (settings.layoutType === 'vertical') {
      updateSettings({
        sidebarSize: settings.sidebarSize === 'condensed' ? 'default' : 'condensed',
      });
    } else {
      setMobileMenuOpen(!mobileMenuOpen);
    }
  };

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {
        addToast('Fullscreen', 'Browser prevented fullscreen transition.', 'warning');
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const isColored = settings.topbarTheme === 'colored';
  const isDarkBar = settings.topbarTheme === 'dark' || (settings.theme === 'dark' && settings.topbarTheme !== 'colored');

  const headerClasses = isColored
    ? 'bg-[#556ee6] text-white border-[#485ec4]'
    : isDarkBar
      ? 'bg-[#262b3c] text-[#a6b0cf] border-[#32394e]'
      : 'bg-white text-[#555b6d] border-[#eff2f7]';

  const iconBtnClass = isColored
    ? 'text-white/90 hover:bg-white/10'
    : isDarkBar
      ? 'text-[#a6b0cf] hover:bg-[#32394e]'
      : 'text-[#555b6d] hover:bg-[#f8f8fb]';

  const currentLang = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header
      className={`z-30 flex h-[70px] w-full items-center justify-between border-b px-4 shadow-[0_0.75rem_1.5rem_rgba(18,38,63,0.03)] transition-colors sm:px-6 ${headerClasses} ${
        settings.layoutPosition === 'fixed' ? 'sticky top-0' : ''
      }`}
    >
      {/* Left: Brand (in Horizontal) + Hamburger + Search */}
      <div className="flex items-center gap-3">
        {settings.layoutType === 'horizontal' && (
          <Link to="/" className="mr-3 flex items-center gap-2 whitespace-nowrap">
            <BrandLogoMark className="h-7 w-7" />
            <span className={`text-[18px] font-bold tracking-wider ${isColored || isDarkBar ? 'text-white' : 'text-[#495057]'}`}>
              VELORA
            </span>
          </Link>
        )}

        <button
          type="button"
          onClick={handleToggleSidebar}
          aria-label="Toggle navigation sidebar"
          className={`flex h-10 w-10 items-center justify-center rounded-md transition-colors ${iconBtnClass}`}
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Global Quick Search */}
        <div ref={searchRef} className="relative hidden md:block">
          <div className="relative">
            <Search
              className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${
                isColored ? 'text-white/75' : 'text-[#74788d]'
              }`}
            />
            <input
              type="search"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchMatches[0]) {
                  navigate(searchMatches[0].path);
                  setSearchQuery('');
                  setSearchFocused(false);
                }
              }}
              placeholder="Search..."
              aria-label="Global search"
              className={`h-9 w-56 rounded-full border-0 pl-10 pr-4 text-[13px] outline-none transition-all lg:w-64 ${
                isColored
                  ? 'bg-white/15 text-white placeholder:text-white/75 focus:bg-white/25'
                  : isDarkBar
                    ? 'bg-[#2a3042] text-[#eff2f7] placeholder:text-[#a6b0cf]'
                    : 'bg-[#f3f3f9] text-[#495057] placeholder:text-[#74788d] focus:ring-2 focus:ring-[#556ee6]/30'
              }`}
            />
          </div>

          {searchFocused && searchMatches.length > 0 && (
            <div className="skote-card absolute left-0 top-11 z-50 w-72 py-1.5 shadow-xl">
              <div className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#74788d]">
                Quick Jump
              </div>
              {searchMatches.map((m) => (
                <button
                  key={m.path}
                  type="button"
                  onClick={() => {
                    navigate(m.path);
                    setSearchQuery('');
                    setSearchFocused(false);
                  }}
                  className="flex w-full items-center justify-between px-3 py-2 text-start text-[13px] text-[#495057] hover:bg-[#f8f8fb] dark:text-[#eff2f7] dark:hover:bg-[#32394e]"
                >
                  <span className="truncate">{m.label}</span>
                  <span className="text-[11px] text-[#74788d]">{m.section}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right: Language, Apps, Cart, Fullscreen, Light/Dark, Notifications, User, Settings */}
      <div className="flex items-center gap-1 sm:gap-1.5">
        {/* Language Selector */}
        <div ref={langRef} className="relative">
          <button
            type="button"
            onClick={() => setLangOpen((o) => !o)}
            aria-label="Select language"
            aria-expanded={langOpen}
            className={`flex h-10 items-center gap-1.5 rounded-md px-2.5 text-[12px] font-semibold transition-colors ${iconBtnClass}`}
          >
            <Globe className="h-4 w-4" />
            <span className="hidden sm:inline">{currentLang.flag}</span>
          </button>

          {langOpen && (
            <div className="skote-card absolute right-0 top-12 z-50 w-40 py-1.5 shadow-xl">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => {
                    setLanguage(l.code);
                    setLangOpen(false);
                    addToast('Language Changed', `Interface locale switched to ${l.label}.`, 'info');
                  }}
                  className={`flex w-full items-center justify-between px-3.5 py-2 text-start text-[13px] hover:bg-[#f8f8fb] dark:hover:bg-[#32394e] ${
                    language === l.code
                      ? 'font-semibold text-[#556ee6]'
                      : 'text-[#495057] dark:text-[#eff2f7]'
                  }`}
                >
                  <span>{l.label}</span>
                  <span className="text-[11px] opacity-70">{l.flag}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Apps Quick Launcher */}
        <div ref={appsRef} className="relative hidden sm:block">
          <button
            type="button"
            onClick={() => setAppsOpen((o) => !o)}
            aria-label="Quick apps menu"
            aria-expanded={appsOpen}
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${iconBtnClass}`}
          >
            <Grid className="h-[18px] w-[18px]" />
          </button>

          {appsOpen && (
            <div className="skote-card absolute right-0 top-12 z-50 w-72 p-3 shadow-xl">
              <div className="mb-2 border-b border-[#eff2f7] pb-2 text-[13px] font-semibold text-[#495057] dark:border-[#32394e] dark:text-[#eff2f7]">
                Workspace Apps
              </div>
              <div className="grid grid-cols-3 gap-2">
                {QUICK_APPS.map((app) => (
                  <Link
                    key={app.path}
                    to={app.path}
                    onClick={() => setAppsOpen(false)}
                    className="flex flex-col items-center gap-1.5 rounded-md p-2.5 text-center transition-colors hover:bg-[#f8f8fb] dark:hover:bg-[#32394e]"
                  >
                    <span className={`flex h-8 w-8 items-center justify-center rounded-md text-xs font-bold text-white ${app.color}`}>
                      {app.name[0]}
                    </span>
                    <span className="text-[12px] text-[#495057] dark:text-[#eff2f7]">{app.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Cart Shortcut */}
        <Link
          to="/ecommerce/cart"
          aria-label="Shopping cart"
          className={`relative hidden h-10 w-10 items-center justify-center rounded-full transition-colors sm:flex ${iconBtnClass}`}
        >
          <ShoppingCart className="h-[18px] w-[18px]" />
          {cartCount > 0 && (
            <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#556ee6] px-1 text-[10px] font-bold text-white tabular-nums">
              {cartCount}
            </span>
          )}
        </Link>

        {/* Fullscreen Button */}
        <button
          type="button"
          onClick={handleFullscreen}
          aria-label="Toggle fullscreen"
          className={`hidden h-10 w-10 items-center justify-center rounded-full transition-colors md:flex ${iconBtnClass}`}
        >
          {isFullscreen ? <Minimize2 className="h-[18px] w-[18px]" /> : <Maximize2 className="h-[18px] w-[18px]" />}
        </button>

        {/* Light / Dark Mode Switch */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={settings.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${iconBtnClass}`}
        >
          {settings.theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
        </button>

        {/* Notifications */}
        <NotificationDropdown isColoredTopbar={isColored} />

        {/* User Profile */}
        <UserDropdown isColoredTopbar={isColored} />

        {/* Right Theme Settings Trigger */}
        <button
          type="button"
          onClick={() => setSettingsOpen(true)}
          aria-label="Open layout settings"
          className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${iconBtnClass}`}
        >
          <Settings className="h-[18px] w-[18px]" />
        </button>
      </div>
    </header>
  );
};
