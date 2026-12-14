import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { NAVIGATION_SECTIONS } from '../data/navigationData';
import { Sidebar } from '../components/Sidebar/Sidebar';
import { Header } from '../components/Header/Header';
import { Footer } from '../components/Common/Footer';
import { ThemeSettings } from '../components/Header/ThemeSettings';
import { ToastContainer } from '../components/Common/ToastContainer';

const HorizontalNavbar: React.FC = () => {
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const topItems: { id: string; label: string; path?: string; children?: { id: string; label: string; path: string }[] }[] = [
    {
      id: 'h-dash',
      label: 'Dashboards',
      children: [
        { id: 'hd-1', label: 'Default', path: '/' },
        { id: 'hd-2', label: 'SaaS', path: '/dashboard/saas' },
        { id: 'hd-3', label: 'Crypto', path: '/dashboard/crypto' },
        { id: 'hd-4', label: 'Blog', path: '/dashboard/blog' },
        { id: 'hd-5', label: 'Jobs', path: '/dashboard/jobs' },
      ],
    },
    {
      id: 'h-apps',
      label: 'Apps',
      children: [
        { id: 'ha-1', label: 'Calendar', path: '/apps/calendar' },
        { id: 'ha-2', label: 'Chat', path: '/apps/chat' },
        { id: 'ha-3', label: 'Email Inbox', path: '/apps/email-inbox' },
        { id: 'ha-4', label: 'Kanban Board', path: '/apps/kanban' },
        { id: 'ha-5', label: 'File Manager', path: '/apps/file-manager' },
      ],
    },
    {
      id: 'h-ecom',
      label: 'Ecommerce',
      children: [
        { id: 'he-1', label: 'Product Grid', path: '/ecommerce/product-grid' },
        { id: 'he-2', label: 'Products', path: '/ecommerce/products' },
        { id: 'he-3', label: 'Orders', path: '/ecommerce/orders' },
        { id: 'he-4', label: 'Customers', path: '/ecommerce/customers' },
        { id: 'he-5', label: 'Cart', path: '/ecommerce/cart' },
        { id: 'he-6', label: 'Checkout', path: '/ecommerce/checkout' },
      ],
    },
    {
      id: 'h-crm',
      label: 'CRM & Projects',
      children: [
        { id: 'hc-1', label: 'CRM Contacts', path: '/crm/contacts' },
        { id: 'hc-2', label: 'CRM Deals', path: '/crm/deals' },
        { id: 'hc-3', label: 'Project Grid', path: '/projects/grid' },
        { id: 'hc-4', label: 'Invoice List', path: '/invoices/list' },
      ],
    },
    {
      id: 'h-comp',
      label: 'Components',
      children: [
        { id: 'hcm-1', label: 'UI Alerts', path: '/ui/alerts' },
        { id: 'hcm-2', label: 'Forms Validation', path: '/forms/validation' },
        { id: 'hcm-3', label: 'Editable Tables', path: '/tables/editable' },
        { id: 'hcm-4', label: 'ApexCharts', path: '/charts/apex' },
        { id: 'hcm-5', label: 'Icons', path: '/icons/boxicons' },
        { id: 'hcm-6', label: 'Vector Maps', path: '/maps/vector' },
      ],
    },
    {
      id: 'h-pages',
      label: 'Pages',
      children: [
        { id: 'hp-1', label: 'User Profile', path: '/profile' },
        { id: 'hp-2', label: 'Pricing', path: '/extra/pricing' },
        { id: 'hp-3', label: 'FAQs', path: '/extra/faqs' },
        { id: 'hp-4', label: 'Login', path: '/auth/login' },
      ],
    },
  ];

  return (
    <nav
      aria-label="Horizontal navigation"
      className="hidden border-b border-[#eff2f7] bg-white px-6 shadow-sm lg:block dark:border-[#32394e] dark:bg-[#2a3042]"
    >
      <ul className="flex items-center gap-1">
        {topItems.map((item) => {
          const isOpen = openMenu === item.id;
          const hasChildren = Boolean(item.children?.length);
          const isActive =
            item.path === location.pathname || item.children?.some((c) => c.path === location.pathname);

          return (
            <li
              key={item.id}
              className="relative"
              onMouseEnter={() => setOpenMenu(item.id)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              {hasChildren ? (
                <button
                  type="button"
                  onClick={() => setOpenMenu(isOpen ? null : item.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-3.5 text-[13px] font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#556ee6]'
                      : 'text-[#545a6d] hover:text-[#556ee6] dark:text-[#a6b0cf] dark:hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              ) : (
                <Link
                  to={item.path || '/'}
                  className={`block px-3.5 py-3.5 text-[13px] font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#556ee6]'
                      : 'text-[#545a6d] hover:text-[#556ee6] dark:text-[#a6b0cf] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              )}

              {hasChildren && isOpen && (
                <div className="skote-card absolute left-0 top-full z-40 min-w-[200px] py-2 shadow-xl">
                  {item.children?.map((child) => (
                    <Link
                      key={child.id}
                      to={child.path || '/'}
                      onClick={() => setOpenMenu(null)}
                      className={`block px-4 py-2 text-[13px] hover:bg-[#f8f8fb] dark:hover:bg-[#32394e] ${
                        child.path === location.pathname
                          ? 'font-semibold text-[#556ee6]'
                          : 'text-[#495057] dark:text-[#eff2f7]'
                      }`}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export const LayoutWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { settings } = useTheme();
  const location = useLocation();

  const isStandaloneAuth =
    location.pathname.startsWith('/auth/') || location.pathname.startsWith('/utility/maintenance') ||
    location.pathname.startsWith('/utility/coming-soon') ||
    location.pathname.startsWith('/utility/404') ||
    location.pathname.startsWith('/utility/500');

  if (isStandaloneAuth) {
    return (
      <div className="min-h-screen bg-[#f8f8fb] dark:bg-[#222736]">
        {children}
        <ToastContainer />
      </div>
    );
  }

  const isVertical = settings.layoutType === 'vertical';
  const sidebarOffsetClass = !isVertical
    ? ''
    : settings.sidebarSize === 'condensed'
      ? settings.rtl
        ? 'lg:pr-[70px]'
        : 'lg:pl-[70px]'
      : settings.sidebarSize === 'compact'
        ? settings.rtl
          ? 'lg:pr-[190px]'
          : 'lg:pl-[190px]'
        : settings.rtl
          ? 'lg:pr-[250px]'
          : 'lg:pl-[250px]';

  const boxedShellClass = settings.layoutWidth === 'boxed' ? 'mx-auto max-w-[1320px] shadow-xl' : 'w-full';

  return (
    <div className={`min-h-screen bg-[#f8f8fb] dark:bg-[#222736] ${boxedShellClass}`}>
      {isVertical && <Sidebar />}
      {!isVertical && <div className="lg:hidden"><Sidebar /></div>}

      <div className={`flex min-h-screen flex-col transition-all duration-200 ${sidebarOffsetClass}`}>
        <Header />
        {!isVertical && <HorizontalNavbar />}

        <main className="flex-1 p-4 sm:p-6">
          <div className={settings.layoutWidth === 'boxed' ? 'mx-auto max-w-[1260px]' : 'w-full'}>
            {children}
          </div>
        </main>

        <Footer />
      </div>

      <ThemeSettings />
      <ToastContainer />
    </div>
  );
};
