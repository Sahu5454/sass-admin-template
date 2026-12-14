export type ThemeMode = 'light' | 'dark';
export type LayoutType = 'vertical' | 'horizontal';
export type LayoutWidth = 'fluid' | 'boxed';
export type LayoutPosition = 'fixed' | 'scrollable';
export type TopbarTheme = 'light' | 'dark' | 'colored';
export type SidebarTheme = 'dark' | 'light' | 'colored' | 'brand';
export type SidebarSize = 'default' | 'compact' | 'condensed';
export type LanguageCode = 'en' | 'es' | 'de' | 'it' | 'ru';

export interface LayoutSettings {
  theme: ThemeMode;
  rtl: boolean;
  layoutType: LayoutType;
  layoutWidth: LayoutWidth;
  layoutPosition: LayoutPosition;
  topbarTheme: TopbarTheme;
  sidebarTheme: SidebarTheme;
  sidebarSize: SidebarSize;
}

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  variant: 'success' | 'info' | 'warning' | 'danger';
}

export interface NavItem {
  id: string;
  label: string;
  icon?: string;
  path?: string;
  badge?: { text: string; color: 'primary' | 'success' | 'danger' | 'warning' | 'info' };
  actionType?: 'layoutType' | 'layoutWidth' | 'layoutPosition';
  actionValue?: string;
  children?: NavItem[];
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export type DateRangeKey = 'this_month' | 'last_quarter' | 'this_year';

export interface KpiStat {
  id: string;
  title: string;
  value: string;
  numericValue: number;
  percentage: string;
  isPositive: boolean;
  icon: string;
  sparkline: number[];
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  time: string;
  user: string;
  avatar?: string;
  active?: boolean;
}

export interface OrderRecord {
  id: string;
  customer: string;
  avatar?: string;
  product: string;
  date: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Refunded';
  paymentMethod: 'Mastercard' | 'Visa' | 'PayPal' | 'Stripe';
  email: string;
  shippingAddress: string;
}

export interface TopProduct {
  id: string;
  name: string;
  category: string;
  image?: string;
  price: number;
  sales: number;
  revenue: number;
}

export interface CountryStat {
  id: string;
  country: string;
  code: string;
  sales: number;
  percentage: number;
}

export interface TransactionRecord {
  id: string;
  billingName: string;
  date: string;
  total: number;
  status: 'Paid' | 'Chargeback' | 'Refund';
  method: 'Mastercard' | 'Visa' | 'PayPal';
}

export interface ProductItem {
  id: string;
  name: string;
  category: 'Electronics' | 'Wearables' | 'Accessories' | 'Furniture';
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  stock: number;
  discount?: number;
  image?: string;
  description: string;
  colors: string[];
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  color: string;
  image?: string;
}

export interface CustomerItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  rating: number;
  walletBalance: number;
  joiningDate: string;
  avatar?: string;
}

export interface KanbanTask {
  id: string;
  title: string;
  description: string;
  status: 'upcoming' | 'inprogress' | 'completed';
  priority: 'Low' | 'Medium' | 'High';
  dueDate: string;
  assignees: string[];
  budget: number;
  comments: number;
}

export interface InvoiceLineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface InvoiceRecord {
  id: string;
  clientName: string;
  clientEmail: string;
  clientAddress: string;
  issueDate: string;
  dueDate: string;
  status: 'Paid' | 'Pending' | 'Overdue';
  taxRate: number;
  discount: number;
  items: InvoiceLineItem[];
}

export interface ChatThread {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  online: boolean;
  unread: number;
  lastSeen: string;
  messages: {
    id: string;
    sender: 'me' | 'them';
    text: string;
    time: string;
  }[];
}

export interface EmailMessage {
  id: string;
  from: string;
  email: string;
  subject: string;
  preview: string;
  body: string;
  date: string;
  folder: 'inbox' | 'starred' | 'sent' | 'drafts' | 'trash';
  read: boolean;
  starred: boolean;
}

export interface CrmContact {
  id: string;
  name: string;
  company: string;
  role: string;
  email: string;
  phone: string;
  location: string;
  avatar?: string;
  value: number;
}

export interface CrmDeal {
  id: string;
  title: string;
  company: string;
  owner: string;
  stage: 'Discovery' | 'Proposal' | 'Negotiation' | 'Closed Won';
  amount: number;
  probability: number;
  closeDate: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  client: string;
  description: string;
  status: 'In Progress' | 'Completed' | 'Delayed';
  progress: number;
  dueDate: string;
  budget: number;
  team: string[];
}
