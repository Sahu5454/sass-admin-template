import React from 'react';
import { RotateCcw, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const ThemeSettings: React.FC = () => {
  const { settings, updateSettings, resetSettings, settingsOpen, setSettingsOpen } = useTheme();

  if (!settingsOpen) return null;

  const OptionPill: React.FC<{ active: boolean; label: string; onClick: () => void }> = ({
    active,
    label,
    onClick,
  }) => (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-md border px-3 py-1.5 text-[12px] font-medium transition-colors ${
        active
          ? 'border-[#556ee6] bg-[#556ee6] text-white'
          : 'border-[#eff2f7] bg-[#f8f8fb] text-[#495057] hover:border-[#556ee6]/50 dark:border-[#32394e] dark:bg-[#222736] dark:text-[#a6b0cf]'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]">
      <div className="flex-1" onClick={() => setSettingsOpen(false)} aria-hidden="true" />
      <aside
        aria-label="Theme and Layout Settings"
        className="flex h-full w-80 flex-col border-l border-[#eff2f7] bg-white shadow-2xl dark:border-[#32394e] dark:bg-[#2a3042]"
      >
        <div className="flex items-center justify-between border-b border-[#eff2f7] px-5 py-4 dark:border-[#32394e]">
          <h2 className="text-[15px] font-semibold text-[#495057] dark:text-[#eff2f7]">Layout Settings</h2>
          <button
            type="button"
            onClick={() => setSettingsOpen(false)}
            aria-label="Close layout settings"
            className="rounded-full p-1.5 text-[#74788d] hover:bg-[#f8f8fb] dark:text-[#a6b0cf] dark:hover:bg-[#32394e]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-5 skote-scroll">
          {/* Layouts */}
          <div>
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-[#74788d] dark:text-[#a6b0cf]">
              Layouts
            </p>
            <div className="grid grid-cols-2 gap-2">
              <OptionPill
                active={settings.layoutType === 'vertical'}
                label="Vertical"
                onClick={() => updateSettings({ layoutType: 'vertical' })}
              />
              <OptionPill
                active={settings.layoutType === 'horizontal'}
                label="Horizontal"
                onClick={() => updateSettings({ layoutType: 'horizontal' })}
              />
            </div>
          </div>

          {/* Color Mode */}
          <div>
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-[#74788d] dark:text-[#a6b0cf]">
              Theme Mode
            </p>
            <div className="grid grid-cols-2 gap-2">
              <OptionPill
                active={settings.theme === 'light'}
                label="Light"
                onClick={() => updateSettings({ theme: 'light', topbarTheme: 'light' })}
              />
              <OptionPill
                active={settings.theme === 'dark'}
                label="Dark"
                onClick={() => updateSettings({ theme: 'dark', topbarTheme: 'dark' })}
              />
            </div>
          </div>

          {/* Direction RTL */}
          <div>
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-[#74788d] dark:text-[#a6b0cf]">
              Direction
            </p>
            <div className="grid grid-cols-2 gap-2">
              <OptionPill active={!settings.rtl} label="LTR" onClick={() => updateSettings({ rtl: false })} />
              <OptionPill active={settings.rtl} label="RTL" onClick={() => updateSettings({ rtl: true })} />
            </div>
          </div>

          {/* Layout Width */}
          <div>
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-[#74788d] dark:text-[#a6b0cf]">
              Layout Width
            </p>
            <div className="grid grid-cols-2 gap-2">
              <OptionPill
                active={settings.layoutWidth === 'fluid'}
                label="Fluid"
                onClick={() => updateSettings({ layoutWidth: 'fluid' })}
              />
              <OptionPill
                active={settings.layoutWidth === 'boxed'}
                label="Boxed"
                onClick={() => updateSettings({ layoutWidth: 'boxed' })}
              />
            </div>
          </div>

          {/* Layout Position */}
          <div>
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-[#74788d] dark:text-[#a6b0cf]">
              Header Position
            </p>
            <div className="grid grid-cols-2 gap-2">
              <OptionPill
                active={settings.layoutPosition === 'fixed'}
                label="Fixed"
                onClick={() => updateSettings({ layoutPosition: 'fixed' })}
              />
              <OptionPill
                active={settings.layoutPosition === 'scrollable'}
                label="Scrollable"
                onClick={() => updateSettings({ layoutPosition: 'scrollable' })}
              />
            </div>
          </div>

          {/* Topbar Color */}
          <div>
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-[#74788d] dark:text-[#a6b0cf]">
              Topbar Color
            </p>
            <div className="grid grid-cols-3 gap-2">
              <OptionPill
                active={settings.topbarTheme === 'light'}
                label="Light"
                onClick={() => updateSettings({ topbarTheme: 'light' })}
              />
              <OptionPill
                active={settings.topbarTheme === 'dark'}
                label="Dark"
                onClick={() => updateSettings({ topbarTheme: 'dark' })}
              />
              <OptionPill
                active={settings.topbarTheme === 'colored'}
                label="Colored"
                onClick={() => updateSettings({ topbarTheme: 'colored' })}
              />
            </div>
          </div>

          {/* Sidebar Options */}
          {settings.layoutType === 'vertical' && (
            <>
              <div>
                <p className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-[#74788d] dark:text-[#a6b0cf]">
                  Sidebar Size
                </p>
                <div className="grid grid-cols-3 gap-2">
                  <OptionPill
                    active={settings.sidebarSize === 'default'}
                    label="Default"
                    onClick={() => updateSettings({ sidebarSize: 'default' })}
                  />
                  <OptionPill
                    active={settings.sidebarSize === 'compact'}
                    label="Compact"
                    onClick={() => updateSettings({ sidebarSize: 'compact' })}
                  />
                  <OptionPill
                    active={settings.sidebarSize === 'condensed'}
                    label="Icon"
                    onClick={() => updateSettings({ sidebarSize: 'condensed' })}
                  />
                </div>
              </div>

              <div>
                <p className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-[#74788d] dark:text-[#a6b0cf]">
                  Sidebar Color
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <OptionPill
                    active={settings.sidebarTheme === 'dark'}
                    label="Dark"
                    onClick={() => updateSettings({ sidebarTheme: 'dark' })}
                  />
                  <OptionPill
                    active={settings.sidebarTheme === 'light'}
                    label="Light"
                    onClick={() => updateSettings({ sidebarTheme: 'light' })}
                  />
                  <OptionPill
                    active={settings.sidebarTheme === 'colored'}
                    label="Colored"
                    onClick={() => updateSettings({ sidebarTheme: 'colored' })}
                  />
                  <OptionPill
                    active={settings.sidebarTheme === 'brand'}
                    label="Navy Brand"
                    onClick={() => updateSettings({ sidebarTheme: 'brand' })}
                  />
                </div>
              </div>
            </>
          )}
        </div>

        <div className="border-t border-[#eff2f7] p-4 dark:border-[#32394e]">
          <button
            type="button"
            onClick={resetSettings}
            className="flex w-full items-center justify-center gap-2 rounded-md border border-[#eff2f7] bg-[#f8f8fb] px-4 py-2 text-[13px] font-medium text-[#495057] hover:bg-[#eff2f7] dark:border-[#32394e] dark:bg-[#222736] dark:text-[#eff2f7] dark:hover:bg-[#32394e]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset to Default</span>
          </button>
        </div>
      </aside>
    </div>
  );
};
