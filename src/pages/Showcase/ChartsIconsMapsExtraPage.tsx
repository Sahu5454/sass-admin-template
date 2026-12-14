import React, { useState } from 'react';
import {
  Activity,
  Award,
  Bell,
  Bookmark,
  Camera,
  Check,
  ChevronDown,
  Clock,
  Cloud,
  Compass,
  CreditCard,
  Database,
  Folder,
  Globe,
  Heart,
  Home,
  Layers,
  Lock,
  Mail,
  MapPin,
  Search,
  Settings,
  Shield,
  ShoppingBag,
  Star,
  TrendingUp,
  User,
  Zap,
} from 'lucide-react';
import { Breadcrumb } from '../../components/Common/Breadcrumb';
import { ChartCard } from '../../components/Common/ChartCard';
import { Avatar } from '../../components/Common/Avatar';
import { useTheme } from '../../context/ThemeContext';
import { ASSETS, CRM_CONTACTS, INITIAL_PRODUCTS } from '../../data/dashboardData';

export const ChartsShowcasePage: React.FC<{ library: 'ApexCharts' | 'Chart.js' | 'ECharts' | 'Knob Charts' }> = ({
  library,
}) => {
  return (
    <div className="space-y-6">
      <Breadcrumb title={library} breadcrumbItem={library} parentTitle="Charts" />

      {library === 'Knob Charts' ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'CPU Utilization', val: 72, color: '#556ee6' },
            { label: 'Goal Completion', val: 86, color: '#34c38f' },
            { label: 'Storage Used', val: 54, color: '#f1b44c' },
            { label: 'Error Budget', val: 24, color: '#f46a6a' },
          ].map((k) => (
            <ChartCard
              key={k.label}
              title={k.label}
              type="radialBar"
              height={240}
              series={[k.val]}
              options={{
                colors: [k.color],
                labels: [k.label],
                plotOptions: { radialBar: { hollow: { size: '62%' } } },
              }}
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <ChartCard
            title={`${library} — Revenue Trend`}
            type="line"
            height={300}
            series={[
              { name: '2026', data: [34, 48, 42, 61, 58, 74, 82] },
              { name: '2025', data: [28, 35, 39, 44, 48, 56, 63] },
            ]}
            options={{
              colors: ['#556ee6', '#34c38f'],
              stroke: { curve: 'smooth', width: 2.5 },
              xaxis: { categories: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'] },
            }}
          />
          <ChartCard
            title={`${library} — Channel Volume`}
            type="bar"
            height={300}
            series={[{ name: 'Units', data: [44, 55, 57, 56, 61, 58, 63] }]}
            options={{
              colors: ['#50a5f1'],
              xaxis: { categories: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'] },
              dataLabels: { enabled: false },
            }}
          />
        </div>
      )}
    </div>
  );
};

export const IconsShowcasePage: React.FC<{ family: 'Boxicons' | 'Material Design Icons' | 'Font Awesome' }> = ({
  family,
}) => {
  const { addToast } = useTheme();
  const [search, setSearch] = useState('');

  const icons = [
    { name: 'activity', Icon: Activity },
    { name: 'award', Icon: Award },
    { name: 'bell', Icon: Bell },
    { name: 'bookmark', Icon: Bookmark },
    { name: 'camera', Icon: Camera },
    { name: 'clock', Icon: Clock },
    { name: 'cloud', Icon: Cloud },
    { name: 'compass', Icon: Compass },
    { name: 'credit-card', Icon: CreditCard },
    { name: 'database', Icon: Database },
    { name: 'folder', Icon: Folder },
    { name: 'globe', Icon: Globe },
    { name: 'heart', Icon: Heart },
    { name: 'home', Icon: Home },
    { name: 'layers', Icon: Layers },
    { name: 'lock', Icon: Lock },
    { name: 'mail', Icon: Mail },
    { name: 'map-pin', Icon: MapPin },
    { name: 'settings', Icon: Settings },
    { name: 'shield', Icon: Shield },
    { name: 'shopping-bag', Icon: ShoppingBag },
    { name: 'star', Icon: Star },
    { name: 'trending-up', Icon: TrendingUp },
    { name: 'user', Icon: User },
    { name: 'zap', Icon: Zap },
  ].filter((i) => i.name.includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <Breadcrumb title={family} breadcrumbItem={family} parentTitle="Icons" />

      <div className="skote-card p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="text-[13px] text-[#74788d]">Click any icon to copy its class/symbol name.</p>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter icons..."
            className="h-8 w-48 rounded-md border border-[#ced4da] px-3 text-[12.5px] dark:border-[#32394e] dark:bg-[#222736]"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {icons.map(({ name, Icon }) => (
            <button
              key={name}
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(name).catch(() => {});
                addToast('Copied', `Icon "${name}" copied to clipboard.`, 'info');
              }}
              className="flex flex-col items-center gap-2 rounded-md border border-[#eff2f7] p-4 hover:border-[#556ee6] hover:text-[#556ee6] dark:border-[#32394e]"
            >
              <Icon className="h-5 w-5" />
              <span className="text-[11.5px]">{name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export const MapsShowcasePage: React.FC<{ mapType: 'Google Maps' | 'Vector Maps' }> = ({ mapType }) => {
  const [selectedRegion, setSelectedRegion] = useState('North America');
  const regions = [
    { name: 'North America', hubs: 14, revenue: '$184,200', coords: '37.77° N, 122.41° W' },
    { name: 'Europe', hubs: 9, revenue: '$128,450', coords: '51.50° N, 0.12° W' },
    { name: 'Asia Pacific', hubs: 11, revenue: '$96,800', coords: '35.67° N, 139.65° E' },
  ];

  const active = regions.find((r) => r.name === selectedRegion) ?? regions[0];

  return (
    <div className="space-y-6">
      <Breadcrumb title={mapType} breadcrumbItem={mapType} parentTitle="Maps" />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="skote-card p-5 xl:col-span-8">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[15px] font-semibold">Global Fulfillment Network</h3>
            <span className="text-[12px] text-[#74788d] tabular-nums">{active.coords}</span>
          </div>

          <div className="relative flex h-72 items-center justify-center overflow-hidden rounded-md bg-[#f8f8fb] dark:bg-[#222736]">
            <svg viewBox="0 0 800 380" className="h-full w-full text-[#ced4da] dark:text-[#32394e]" fill="currentColor">
              <path d="M85 85 L220 75 L255 140 L185 190 L110 175 Z" />
              <path d="M210 205 L285 215 L265 320 L215 300 Z" />
              <path d="M350 75 L485 68 L510 140 L375 150 Z" />
              <path d="M380 165 L495 165 L475 290 L395 275 Z" />
              <path d="M520 80 L710 95 L695 210 L545 195 Z" />
              <path d="M620 235 L720 245 L705 315 L625 305 Z" />
            </svg>

            {regions.map((r, i) => {
              const positions = [
                'left-[22%] top-[34%]',
                'left-[52%] top-[28%]',
                'left-[76%] top-[38%]',
              ];
              const isSelected = r.name === selectedRegion;
              return (
                <button
                  key={r.name}
                  type="button"
                  onClick={() => setSelectedRegion(r.name)}
                  className={`absolute ${positions[i]} flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-semibold shadow-md transition-transform ${
                    isSelected ? 'scale-110 bg-[#556ee6] text-white' : 'bg-white text-[#495057] dark:bg-[#2a3042] dark:text-white'
                  }`}
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{r.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="skote-card space-y-4 p-5 xl:col-span-4">
          <h3 className="text-[15px] font-semibold">Region Telemetry</h3>
          <div className="space-y-2">
            {regions.map((r) => (
              <button
                key={r.name}
                type="button"
                onClick={() => setSelectedRegion(r.name)}
                className={`flex w-full items-center justify-between rounded-md border p-3 text-start text-[13px] ${
                  r.name === selectedRegion
                    ? 'border-[#556ee6] bg-[#556ee6]/10 text-[#556ee6]'
                    : 'border-[#eff2f7] dark:border-[#32394e]'
                }`}
              >
                <span className="font-semibold">{r.name}</span>
                <span className="tabular-nums">{r.revenue}</span>
              </button>
            ))}
          </div>
          <div className="rounded-md bg-[#f8f8fb] p-4 text-[13px] dark:bg-[#222736]">
            <p className="font-semibold">{active.name}</p>
            <p className="mt-1 text-[#74788d]">Active Distribution Hubs: {active.hubs}</p>
            <p className="text-[#74788d]">Quarterly Volume: {active.revenue}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ExtraPage: React.FC<{
  section: 'pricing' | 'faqs' | 'timeline' | 'gallery' | 'search' | 'contacts';
}> = ({ section }) => {
  const { addToast } = useTheme();
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [searchTerm, setSearchTerm] = useState('Headphones');

  const label = section.charAt(0).toUpperCase() + section.slice(1);

  return (
    <div className="space-y-6">
      <Breadcrumb title={label} breadcrumbItem={label} parentTitle="Extra Pages" />

      {section === 'pricing' && (
        <div className="space-y-6">
          <div className="flex items-center justify-center gap-3">
            <span className={!annual ? 'font-semibold text-[#556ee6]' : 'text-[#74788d]'}>Monthly</span>
            <button
              type="button"
              onClick={() => setAnnual((a) => !a)}
              aria-label="Toggle annual pricing"
              className={`relative h-6 w-11 rounded-full transition-colors ${annual ? 'bg-[#556ee6]' : 'bg-[#ced4da]'}`}
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                  annual ? 'left-6' : 'left-1'
                }`}
              />
            </button>
            <span className={annual ? 'font-semibold text-[#556ee6]' : 'text-[#74788d]'}>Annual (Save 20%)</span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { name: 'Starter', monthly: 19, features: ['Up to 5 team members', '10 GB storage', 'Email support'] },
              { name: 'Professional', monthly: 39, features: ['Up to 25 team members', '100 GB storage', 'Priority support'] },
              { name: 'Enterprise', monthly: 79, features: ['Unlimited seats', '1 TB storage', 'Dedicated SLA'] },
            ].map((plan) => {
              const price = annual ? Math.round(plan.monthly * 0.8) : plan.monthly;
              return (
                <div key={plan.name} className="skote-card flex flex-col justify-between p-6 text-center">
                  <div>
                    <h3 className="text-[16px] font-semibold">{plan.name}</h3>
                    <div className="my-4 text-[32px] font-bold text-[#556ee6] tabular-nums">
                      ${price}
                      <span className="text-[13px] font-normal text-[#74788d]">/mo</span>
                    </div>
                    <ul className="space-y-2 text-[13px] text-[#74788d]">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center justify-center gap-1.5">
                          <Check className="h-4 w-4 text-[#34c38f]" /> {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToast('Plan Selected', `Selected ${plan.name} at $${price}/mo.`, 'success')}
                    className="mt-6 w-full rounded-md bg-[#556ee6] py-2 font-semibold text-white hover:bg-[#485ec4]"
                  >
                    Sign up Now
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {section === 'faqs' && (
        <div className="skote-card mx-auto max-w-3xl divide-y divide-[#eff2f7] p-6 dark:divide-[#32394e]">
          {[
            { q: 'How do I switch between Vertical and Horizontal layouts?', a: 'Open the Layout Settings drawer from the gear icon in the top header and pick Vertical or Horizontal.' },
            { q: 'Does Velora support RTL and Dark Mode?', a: 'Yes, both RTL direction and Dark Mode are synced globally via ThemeContext.' },
            { q: 'Can I export dashboard reports to CSV?', a: 'Click Export CSV on the Default Dashboard header to download filtered order reports.' },
          ].map((item, idx) => (
            <div key={item.q} className="py-3">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                className="flex w-full items-center justify-between py-1.5 text-start font-semibold"
              >
                <span>{item.q}</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === idx && <p className="mt-2 text-[13px] text-[#74788d]">{item.a}</p>}
            </div>
          ))}
        </div>
      )}

      {section === 'timeline' && (
        <div className="skote-card p-6">
          <ol className="space-y-6 border-s-2 border-[#556ee6]/30 ps-6">
            {[
              { date: '14 Oct, 2026', title: 'v2.4 Analytics Engine Released', desc: 'Added dynamic date range scaling and interactive sparklines.' },
              { date: '08 Oct, 2026', title: 'E-Commerce Checkout Revamp', desc: 'Introduced 2-step shipping & coupon validation.' },
              { date: '01 Oct, 2026', title: 'Dark & RTL Theme Audit', desc: 'Verified WCAG AA contrast across all 30+ workspace screens.' },
            ].map((ev) => (
              <li key={ev.title}>
                <span className="text-[12px] font-semibold text-[#556ee6] tabular-nums">{ev.date}</span>
                <h4 className="mt-0.5 text-[15px] font-semibold">{ev.title}</h4>
                <p className="mt-1 text-[13px] text-[#74788d]">{ev.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      )}

      {section === 'gallery' && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: 'Studio Wireless Headphones', src: ASSETS.headphonesImg },
            { title: 'Minimalist Smart Watch Pro', src: ASSETS.smartwatchImg },
            { title: 'Himanshu — Workspace Lead', src: ASSETS.henryAvatar },
          ].map((g) => (
            <div key={g.title} className="skote-card overflow-hidden">
              <img src={g.src} alt={g.title} referrerPolicy="no-referrer" className="h-56 w-full object-cover" />
              <div className="p-3.5 text-[13px] font-semibold">{g.title}</div>
            </div>
          ))}
        </div>
      )}

      {section === 'search' && (
        <div className="skote-card space-y-4 p-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#74788d]" />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search catalog..."
              className="h-10 w-full rounded-md border border-[#ced4da] pl-9 pr-3 text-[13px] dark:border-[#32394e] dark:bg-[#222736]"
            />
          </div>
          <div className="divide-y divide-[#eff2f7] dark:divide-[#32394e]">
            {INITIAL_PRODUCTS.filter((p) =>
              p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
              p.description.toLowerCase().includes(searchTerm.toLowerCase())
            ).map((p) => (
              <div key={p.id} className="py-3">
                <h4 className="font-semibold text-[#556ee6]">{p.name}</h4>
                <p className="text-[12.5px] text-[#74788d]">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === 'contacts' && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {CRM_CONTACTS.map((c) => (
            <div key={c.id} className="skote-card p-5 text-center">
              <div className="flex justify-center">
                <Avatar src={c.avatar} name={c.name} size="lg" />
              </div>
              <h3 className="mt-3 text-[15px] font-semibold">{c.name}</h3>
              <p className="text-[12.5px] text-[#74788d]">{c.role}</p>
              <p className="mt-2 text-[12px] text-[#556ee6]">{c.email}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
