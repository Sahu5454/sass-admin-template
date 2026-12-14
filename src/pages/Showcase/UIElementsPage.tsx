import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { Breadcrumb } from '../../components/Common/Breadcrumb';
import { Modal } from '../../components/Common/Modal';
import { useTheme } from '../../context/ThemeContext';
import { ASSETS } from '../../data/dashboardData';

export type UIElementSection =
  | 'alerts'
  | 'buttons'
  | 'cards'
  | 'carousel'
  | 'dropdowns'
  | 'grid'
  | 'images'
  | 'modals'
  | 'progress'
  | 'notifications'
  | 'tabs'
  | 'typography';

const SLIDES = [
  { title: 'Analytics Engine', caption: 'Real-time multi-series financial tracking', image: ASSETS.headphonesImg },
  { title: 'Wearable Telemetry', caption: 'Unified inventory and customer telemetry', image: ASSETS.smartwatchImg },
];

export const UIElementsPage: React.FC<{ section: UIElementSection }> = ({ section }) => {
  const { addToast } = useTheme();
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([]);
  const [slideIdx, setSlideIdx] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'profile' | 'messages'>('home');
  const [openAcc, setOpenAcc] = useState<number>(0);

  const label = section.charAt(0).toUpperCase() + section.slice(1);

  return (
    <div className="space-y-6">
      <Breadcrumb title={label} breadcrumbItem={label} parentTitle="UI Elements" />

      {section === 'alerts' && (
        <div className="skote-card space-y-3 p-5">
          <h3 className="text-[15px] font-semibold">Dismissible Alerts</h3>
          {[
            { id: 'primary', text: 'A simple primary alert with Velora indigo accent.', cls: 'bg-[#556ee6]/15 text-[#556ee6] border-[#556ee6]/30' },
            { id: 'success', text: 'Operation completed successfully with zero warnings.', cls: 'bg-[#34c38f]/15 text-[#229a6f] border-[#34c38f]/30' },
            { id: 'warning', text: 'Approaching monthly storage threshold (82% used).', cls: 'bg-[#f1b44c]/15 text-[#c88a1e] border-[#f1b44c]/30' },
            { id: 'danger', text: 'Payment authorization failed for invoice #INV-043.', cls: 'bg-[#f46a6a]/15 text-[#d94646] border-[#f46a6a]/30' },
          ]
            .filter((a) => !dismissedAlerts.includes(a.id))
            .map((a) => (
              <div key={a.id} className={`flex items-center justify-between rounded-md border px-4 py-3 text-[13px] ${a.cls}`}>
                <span>{a.text}</span>
                <button
                  type="button"
                  onClick={() => setDismissedAlerts((prev) => [...prev, a.id])}
                  className="font-bold opacity-75 hover:opacity-100"
                >
                  ×
                </button>
              </div>
            ))}
        </div>
      )}

      {section === 'buttons' && (
        <div className="skote-card space-y-5 p-5">
          <h3 className="text-[15px] font-semibold">Theme Buttons</h3>
          <div className="flex flex-wrap gap-2.5">
            {[
              { label: 'Primary', cls: 'bg-[#556ee6] hover:bg-[#485ec4] text-white' },
              { label: 'Success', cls: 'bg-[#34c38f] hover:bg-[#2bb07f] text-white' },
              { label: 'Info', cls: 'bg-[#50a5f1] hover:bg-[#3d94e2] text-white' },
              { label: 'Warning', cls: 'bg-[#f1b44c] hover:bg-[#dfa035] text-white' },
              { label: 'Danger', cls: 'bg-[#f46a6a] hover:bg-[#e15555] text-white' },
              { label: 'Dark', cls: 'bg-[#343a40] hover:bg-[#23272b] text-white' },
            ].map((b) => (
              <button
                key={b.label}
                type="button"
                onClick={() => addToast('Button Clicked', `${b.label} action triggered.`, 'info')}
                className={`rounded-md px-4 py-2 text-[13px] font-medium transition-colors ${b.cls}`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {section === 'cards' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {['Standard Card', 'Featured Summary', 'Metric Panel'].map((title) => (
            <div key={title} className="skote-card p-5">
              <h3 className="text-[15px] font-semibold">{title}</h3>
              <p className="mt-2 text-[13px] text-[#74788d]">
                Consistent card elevation, subtle 1px border, and clean spacing across Light and Dark themes.
              </p>
              <button
                type="button"
                onClick={() => addToast(title, 'Card action executed.', 'success')}
                className="mt-4 rounded-md bg-[#556ee6] px-3.5 py-1.5 text-[12px] font-medium text-white"
              >
                Explore
              </button>
            </div>
          ))}
        </div>
      )}

      {section === 'carousel' && (
        <div className="skote-card mx-auto max-w-2xl overflow-hidden">
          <div className="relative h-72 bg-[#f8f8fb] dark:bg-[#222736]">
            <img
              src={SLIDES[slideIdx].image}
              alt={SLIDES[slideIdx].title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-5 text-white">
              <h3 className="text-[16px] font-semibold">{SLIDES[slideIdx].title}</h3>
              <p className="text-[12.5px] opacity-90">{SLIDES[slideIdx].caption}</p>
            </div>
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => setSlideIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length)}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/45 p-2 text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => setSlideIdx((i) => (i + 1) % SLIDES.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/45 p-2 text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {section === 'dropdowns' && (
        <div className="skote-card p-6">
          <div className="relative inline-block">
            <button
              type="button"
              onClick={() => setDropdownOpen((o) => !o)}
              className="inline-flex items-center gap-2 rounded-md bg-[#556ee6] px-4 py-2 text-[13px] font-medium text-white"
            >
              <span>Dropdown Menu</span>
              <ChevronDown className="h-4 w-4" />
            </button>
            {dropdownOpen && (
              <div className="skote-card absolute left-0 top-11 z-20 w-44 py-1.5 shadow-xl">
                {['Action', 'Another Action', 'Export Data'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setDropdownOpen(false);
                      addToast('Dropdown', `Selected "${item}"`, 'info');
                    }}
                    className="block w-full px-4 py-2 text-start text-[13px] hover:bg-[#f8f8fb] dark:hover:bg-[#32394e]"
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {section === 'grid' && (
        <div className="skote-card space-y-3 p-5 text-center text-[12px] font-semibold">
          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-4 rounded bg-[#556ee6]/15 p-3 text-[#556ee6]">col-span-4</div>
            <div className="col-span-4 rounded bg-[#556ee6]/15 p-3 text-[#556ee6]">col-span-4</div>
            <div className="col-span-4 rounded bg-[#556ee6]/15 p-3 text-[#556ee6]">col-span-4</div>
          </div>
          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-3 rounded bg-[#34c38f]/15 p-3 text-[#229a6f]">col-span-3</div>
            <div className="col-span-9 rounded bg-[#34c38f]/15 p-3 text-[#229a6f]">col-span-9</div>
          </div>
        </div>
      )}

      {section === 'images' && (
        <div className="skote-card grid grid-cols-1 gap-6 p-6 sm:grid-cols-3">
          <img src={ASSETS.henryAvatar} alt="Rounded Circle" referrerPolicy="no-referrer" className="h-32 w-32 rounded-full object-cover" />
          <img src={ASSETS.headphonesImg} alt="Rounded Thumbnail" referrerPolicy="no-referrer" className="h-32 w-48 rounded-lg object-cover" />
          <img src={ASSETS.smartwatchImg} alt="Product Showcase" referrerPolicy="no-referrer" className="h-32 w-48 rounded-md border border-[#eff2f7] p-1 object-cover" />
        </div>
      )}

      {section === 'modals' && (
        <div className="skote-card p-6">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="rounded-md bg-[#556ee6] px-4 py-2 text-[13px] font-medium text-white"
          >
            Launch Standard Modal
          </button>
          <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Velora Modal Dialog">
            <p className="text-[13px] text-[#74788d]">
              This accessible modal supports Escape key dismissal, backdrop click, and full Dark mode contrast.
            </p>
          </Modal>
        </div>
      )}

      {section === 'progress' && (
        <div className="skote-card space-y-4 p-6">
          {[
            { label: 'Q4 Target', pct: 75, color: 'bg-[#556ee6]' },
            { label: 'Inventory Sync', pct: 92, color: 'bg-[#34c38f]' },
            { label: 'Server Load', pct: 48, color: 'bg-[#f1b44c]' },
          ].map((bar) => (
            <div key={bar.label}>
              <div className="mb-1 flex justify-between text-[12.5px] font-medium tabular-nums">
                <span>{bar.label}</span>
                <span>{bar.pct}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#eff2f7] dark:bg-[#32394e]">
                <div className={`h-full rounded-full ${bar.color}`} style={{ width: `${bar.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {section === 'notifications' && (
        <div className="skote-card flex flex-wrap gap-3 p-6">
          <button
            type="button"
            onClick={() => addToast('Success Toast', 'Your changes have been saved.', 'success')}
            className="rounded-md bg-[#34c38f] px-4 py-2 text-[13px] font-medium text-white"
          >
            Trigger Success Toast
          </button>
          <button
            type="button"
            onClick={() => addToast('Warning Toast', 'API quota reaching 85%.', 'warning')}
            className="rounded-md bg-[#f1b44c] px-4 py-2 text-[13px] font-medium text-white"
          >
            Trigger Warning Toast
          </button>
        </div>
      )}

      {section === 'tabs' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="skote-card p-5">
            <div className="mb-4 flex border-b border-[#eff2f7] dark:border-[#32394e]">
              {(['home', 'profile', 'messages'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setActiveTab(t)}
                  className={`border-b-2 px-4 py-2 text-[13px] font-medium capitalize ${
                    activeTab === t ? 'border-[#556ee6] text-[#556ee6]' : 'border-transparent text-[#74788d]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <p className="text-[13px] text-[#74788d]">
              Active tab panel content for <strong className="text-[#495057] dark:text-[#eff2f7]">{activeTab}</strong>.
            </p>
          </div>

          <div className="skote-card divide-y divide-[#eff2f7] p-5 dark:divide-[#32394e]">
            {['Collapsible Group Item #1', 'Collapsible Group Item #2'].map((title, idx) => (
              <div key={title} className="py-2">
                <button
                  type="button"
                  onClick={() => setOpenAcc(openAcc === idx ? -1 : idx)}
                  className="flex w-full items-center justify-between py-2 text-start text-[13.5px] font-semibold"
                >
                  <span>{title}</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${openAcc === idx ? 'rotate-180' : ''}`} />
                </button>
                {openAcc === idx && (
                  <p className="pb-2 text-[13px] text-[#74788d]">
                    Expandable accordion body with accessible state toggle and clean hairline dividers.
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {section === 'typography' && (
        <div className="skote-card space-y-3 p-6">
          <h1 className="text-[28px] font-bold">Heading 1 — 28px Bold</h1>
          <h2 className="text-[22px] font-semibold">Heading 2 — 22px SemiBold</h2>
          <h3 className="text-[18px] font-semibold">Heading 3 — 18px SemiBold</h3>
          <p className="text-[14px] text-[#74788d]">Body prose set in Plus Jakarta Sans with tabular numerals 123,456.78.</p>
        </div>
      )}
    </div>
  );
};
