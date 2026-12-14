import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { CartItem, LanguageCode, LayoutSettings, ToastMessage } from '../types/skote';
import { ASSETS } from '../data/dashboardData';

const DEFAULT_SETTINGS: LayoutSettings = {
  theme: 'light',
  rtl: false,
  layoutType: 'vertical',
  layoutWidth: 'fluid',
  layoutPosition: 'fixed',
  topbarTheme: 'light',
  sidebarTheme: 'dark',
  sidebarSize: 'default',
};

export interface UserProfile {
  name: string;
  role: string;
  email: string;
  phone: string;
  location: string;
  avatar: string;
}

interface ThemeContextValue {
  settings: LayoutSettings;
  updateSettings: (partial: Partial<LayoutSettings>) => void;
  resetSettings: () => void;
  toggleTheme: () => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  settingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  toasts: ToastMessage[];
  addToast: (title: string, message: string, variant?: ToastMessage['variant']) => void;
  removeToast: (id: string) => void;
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  updateCartQuantity: (productId: string, color: string, quantity: number) => void;
  removeFromCart: (productId: string, color: string) => void;
  clearCart: () => void;
  userProfile: UserProfile;
  updateUserProfile: (partial: Partial<UserProfile>) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<LayoutSettings>(() => {
    try {
      const saved = localStorage.getItem('velora_layout_settings');
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [language, setLanguage] = useState<LanguageCode>('en');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const [cart, setCart] = useState<CartItem[]>([
    {
      productId: 'prod-1',
      name: 'Studio Wireless ANC Headphones',
      price: 240,
      quantity: 1,
      color: 'Slate Blue',
      image: ASSETS.headphonesImg,
    },
    {
      productId: 'prod-2',
      name: 'Minimalist Smart Watch Pro',
      price: 320,
      quantity: 1,
      color: 'Indigo Strap',
      image: ASSETS.smartwatchImg,
    },
  ]);

  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Himanshu',
    role: 'Lead Developer',
    email: 'himanshu@rudrainnovative.in',
    phone: '+91 98765 43210',
    location: 'Rudra Innovative · India',
    avatar: ASSETS.henryAvatar,
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', settings.theme === 'dark');
    root.setAttribute('dir', settings.rtl ? 'rtl' : 'ltr');
    try {
      localStorage.setItem('velora_layout_settings', JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }, [settings]);

  const updateSettings = useCallback((partial: Partial<LayoutSettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  const toggleTheme = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
      topbarTheme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (title: string, message: string, variant: ToastMessage['variant'] = 'info') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, title, message, variant }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    []
  );

  const addToCart = useCallback(
    (item: CartItem) => {
      setCart((prev) => {
        const existing = prev.find((c) => c.productId === item.productId && c.color === item.color);
        if (existing) {
          return prev.map((c) =>
            c.productId === item.productId && c.color === item.color
              ? { ...c, quantity: c.quantity + item.quantity }
              : c
          );
        }
        return [...prev, item];
      });
      addToast('Added to Cart', `${item.name} (${item.color}) added to your cart.`, 'success');
    },
    [addToast]
  );

  const updateCartQuantity = useCallback((productId: string, color: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((c) => !(c.productId === productId && c.color === color)));
      return;
    }
    setCart((prev) =>
      prev.map((c) => (c.productId === productId && c.color === color ? { ...c, quantity } : c))
    );
  }, []);

  const removeFromCart = useCallback((productId: string, color: string) => {
    setCart((prev) => prev.filter((c) => !(c.productId === productId && c.color === color)));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const updateUserProfile = useCallback((partial: Partial<UserProfile>) => {
    setUserProfile((prev) => ({ ...prev, ...partial }));
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        settings,
        updateSettings,
        resetSettings,
        toggleTheme,
        language,
        setLanguage,
        settingsOpen,
        setSettingsOpen,
        mobileMenuOpen,
        setMobileMenuOpen,
        toasts,
        addToast,
        removeToast,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        userProfile,
        updateUserProfile,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
