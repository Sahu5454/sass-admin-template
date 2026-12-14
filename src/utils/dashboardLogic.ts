import type { CartItem, DateRangeKey, InvoiceLineItem, KanbanTask, KpiStat } from '../types/skote';

export interface SortConfig<T> {
  key: keyof T;
  direction: 'asc' | 'desc';
}

export function filterAndSortRecords<T extends object>(
  records: T[],
  query: string,
  searchKeys: (keyof T)[],
  sort?: SortConfig<T> | null
): T[] {
  const normalized = query.trim().toLowerCase();
  const filtered = normalized
    ? records.filter((item) =>
        searchKeys.some((key) => {
          const val = item[key];
          return val !== undefined && val !== null && String(val).toLowerCase().includes(normalized);
        })
      )
    : [...records];

  if (!sort) {
    return filtered;
  }

  return filtered.sort((a, b) => {
    const valA = a[sort.key];
    const valB = b[sort.key];
    if (typeof valA === 'number' && typeof valB === 'number') {
      return sort.direction === 'asc' ? valA - valB : valB - valA;
    }
    const strA = String(valA ?? '').toLowerCase();
    const strB = String(valB ?? '').toLowerCase();
    if (strA < strB) return sort.direction === 'asc' ? -1 : 1;
    if (strA > strB) return sort.direction === 'asc' ? 1 : -1;
    return 0;
  });
}

export interface PaginatedResult<T> {
  items: T[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  startIndex: number;
  endIndex: number;
}

export function paginateItems<T>(items: T[], page: number, pageSize: number): PaginatedResult<T> {
  const safePageSize = Math.max(1, pageSize);
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safePageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const startIndex = totalItems === 0 ? 0 : (currentPage - 1) * safePageSize;
  const endIndex = Math.min(startIndex + safePageSize, totalItems);

  return {
    items: items.slice(startIndex, endIndex),
    totalItems,
    totalPages,
    currentPage,
    startIndex,
    endIndex,
  };
}

export function toCsvString<T extends Record<string, unknown>>(rows: T[], columns: { key: keyof T; label: string }[]): string {
  const escapeCell = (value: unknown): string => {
    const raw = value === null || value === undefined ? '' : String(value);
    if (raw.includes(',') || raw.includes('"') || raw.includes('\n')) {
      return `"${raw.replace(/"/g, '""')}"`;
    }
    return raw;
  };

  const header = columns.map((col) => escapeCell(col.label)).join(',');
  const body = rows.map((row) => columns.map((col) => escapeCell(row[col.key])).join(','));
  return [header, ...body].join('\n');
}

export function calculateCartTotals(
  items: CartItem[],
  couponCode = ''
): {
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
} {
  const subtotal = items.reduce((sum, item) => sum + item.price * Math.max(0, item.quantity), 0);
  const normalizedCode = couponCode.trim().toUpperCase();
  const discountRate = normalizedCode === 'VELORA15' ? 0.15 : normalizedCode === 'SAVE10' ? 0.1 : 0;
  const discount = Number((subtotal * discountRate).toFixed(2));
  const taxable = Math.max(0, subtotal - discount);
  const shipping = subtotal === 0 ? 0 : taxable >= 500 ? 0 : 25;
  const tax = Number((taxable * 0.08).toFixed(2));
  const total = Number((taxable + shipping + tax).toFixed(2));
  return { subtotal: Number(subtotal.toFixed(2)), discount, shipping, tax, total };
}

export function calculateInvoiceTotals(
  items: InvoiceLineItem[],
  taxRatePercent: number,
  discountAmount: number
): {
  subtotal: number;
  taxAmount: number;
  discount: number;
  total: number;
} {
  const subtotal = Number(
    items.reduce((sum, item) => sum + Math.max(0, item.quantity) * Math.max(0, item.unitPrice), 0).toFixed(2)
  );
  const discount = Math.min(subtotal, Math.max(0, discountAmount));
  const taxable = Math.max(0, subtotal - discount);
  const taxAmount = Number(((taxable * Math.max(0, taxRatePercent)) / 100).toFixed(2));
  const total = Number((taxable + taxAmount).toFixed(2));
  return { subtotal, taxAmount, discount, total };
}

export function moveKanbanTask(
  tasks: KanbanTask[],
  taskId: string,
  targetStatus: KanbanTask['status']
): KanbanTask[] {
  return tasks.map((task) => (task.id === taskId ? { ...task, status: targetStatus } : task));
}

export function getKpisByRange(range: DateRangeKey): KpiStat[] {
  if (range === 'last_quarter') {
    return [
      {
        id: 'orders',
        title: 'Orders',
        value: '3,842',
        numericValue: 3842,
        percentage: '+19.40%',
        isPositive: true,
        icon: 'cart',
        sparkline: [28, 35, 32, 45, 42, 58, 64],
      },
      {
        id: 'revenue',
        title: 'Revenue',
        value: '$108,450',
        numericValue: 108450,
        percentage: '+17.12%',
        isPositive: true,
        icon: 'dollar',
        sparkline: [42, 48, 44, 59, 63, 71, 80],
      },
      {
        id: 'customers',
        title: 'Customers',
        value: '48,910',
        numericValue: 48910,
        percentage: '+4.85%',
        isPositive: true,
        icon: 'users',
        sparkline: [30, 34, 38, 41, 45, 49, 53],
      },
      {
        id: 'avg_price',
        title: 'Average Price',
        value: '$18.4',
        numericValue: 18.4,
        percentage: '+9.20%',
        isPositive: true,
        icon: 'wallet',
        sparkline: [14, 15, 16, 15, 17, 18, 18.4],
      },
    ];
  }

  if (range === 'this_year') {
    return [
      {
        id: 'orders',
        title: 'Orders',
        value: '14,920',
        numericValue: 14920,
        percentage: '+24.80%',
        isPositive: true,
        icon: 'cart',
        sparkline: [40, 52, 48, 61, 70, 82, 95],
      },
      {
        id: 'revenue',
        title: 'Revenue',
        value: '$428,910',
        numericValue: 428910,
        percentage: '+21.35%',
        isPositive: true,
        icon: 'dollar',
        sparkline: [55, 62, 68, 74, 81, 90, 98],
      },
      {
        id: 'customers',
        title: 'Customers',
        value: '164,320',
        numericValue: 164320,
        percentage: '+11.40%',
        isPositive: true,
        icon: 'users',
        sparkline: [45, 48, 52, 57, 63, 68, 74],
      },
      {
        id: 'avg_price',
        title: 'Average Price',
        value: '$19.8',
        numericValue: 19.8,
        percentage: '+14.10%',
        isPositive: true,
        icon: 'wallet',
        sparkline: [15, 16, 16.8, 17.4, 18.2, 19.1, 19.8],
      },
    ];
  }

  // Default: 'this_month' matching exact prompt numbers
  return [
    {
      id: 'orders',
      title: 'Orders',
      value: '1,235',
      numericValue: 1235,
      percentage: '+16.24%',
      isPositive: true,
      icon: 'cart',
      sparkline: [22, 34, 28, 41, 36, 48, 55],
    },
    {
      id: 'revenue',
      title: 'Revenue',
      value: '$35,723',
      numericValue: 35723,
      percentage: '+14.58%',
      isPositive: true,
      icon: 'dollar',
      sparkline: [30, 38, 35, 49, 45, 58, 66],
    },
    {
      id: 'customers',
      title: 'Customers',
      value: '16,235',
      numericValue: 16235,
      percentage: '-5.21%',
      isPositive: false,
      icon: 'users',
      sparkline: [52, 48, 50, 44, 46, 41, 38],
    },
    {
      id: 'avg_price',
      title: 'Average Price',
      value: '$16.2',
      numericValue: 16.2,
      percentage: '+12.50%',
      isPositive: true,
      icon: 'wallet',
      sparkline: [12, 13.5, 13.2, 14.8, 15.1, 15.6, 16.2],
    },
  ];
}
