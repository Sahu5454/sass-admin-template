import React, { useMemo, useState } from 'react';
import { ArrowUpDown, Eye, Search } from 'lucide-react';
import { RECENT_ORDERS } from '../../data/dashboardData';
import { filterAndSortRecords, paginateItems, type SortConfig } from '../../utils/dashboardLogic';
import type { OrderRecord } from '../../types/skote';
import { Avatar } from '../Common/Avatar';
import { Modal } from '../Common/Modal';

export const RecentOrders: React.FC = () => {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortConfig<OrderRecord> | null>(null);
  const [page, setPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);

  const processed = useMemo(
    () => filterAndSortRecords(RECENT_ORDERS, query, ['id', 'customer', 'product', 'status'], sort),
    [query, sort]
  );

  const paginated = useMemo(() => paginateItems(processed, page, 5), [processed, page]);

  const handleSort = (key: keyof OrderRecord) => {
    setSort((prev) =>
      prev && prev.key === key
        ? { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
        : { key, direction: 'asc' }
    );
  };

  const badgeClass = (status: OrderRecord['status']) => {
    if (status === 'Paid') return 'bg-[#34c38f]/15 text-[#229a6f] dark:text-[#34c38f]';
    if (status === 'Pending') return 'bg-[#f1b44c]/15 text-[#c88a1e] dark:text-[#f1b44c]';
    return 'bg-[#f46a6a]/15 text-[#d94646] dark:text-[#f46a6a]';
  };

  return (
    <div className="skote-card flex flex-col p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[15px] font-semibold text-[#495057] dark:text-[#eff2f7]">Recent Orders</h3>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#74788d]" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search orders..."
            aria-label="Search recent orders"
            className="h-8 w-48 rounded-md border border-[#ced4da] bg-white pl-8 pr-3 text-[12.5px] text-[#495057] outline-none focus:border-[#556ee6] dark:border-[#32394e] dark:bg-[#222736] dark:text-[#eff2f7]"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-start text-[13px]">
          <thead>
            <tr className="border-b border-[#eff2f7] bg-[#f8f8fb] text-[#495057] dark:border-[#32394e] dark:bg-[#222736] dark:text-[#eff2f7]">
              <th className="px-3.5 py-2.5 text-start font-semibold">Order ID</th>
              <th className="px-3.5 py-2.5 text-start font-semibold">
                <button type="button" onClick={() => handleSort('customer')} className="inline-flex items-center gap-1">
                  Customer <ArrowUpDown className="h-3 w-3 opacity-60" />
                </button>
              </th>
              <th className="px-3.5 py-2.5 text-start font-semibold">Product</th>
              <th className="px-3.5 py-2.5 text-start font-semibold">Date</th>
              <th className="px-3.5 py-2.5 text-end font-semibold">
                <button type="button" onClick={() => handleSort('amount')} className="inline-flex items-center gap-1">
                  Amount <ArrowUpDown className="h-3 w-3 opacity-60" />
                </button>
              </th>
              <th className="px-3.5 py-2.5 text-start font-semibold">Status</th>
              <th className="px-3.5 py-2.5 text-end font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#eff2f7] dark:divide-[#32394e]">
            {paginated.items.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-[#74788d]">
                  No orders match "{query}".
                </td>
              </tr>
            ) : (
              paginated.items.map((order) => (
                <tr key={order.id} className="hover:bg-[#f8f8fb]/75 dark:hover:bg-[#32394e]/40">
                  <td className="px-3.5 py-3 font-semibold text-[#495057] tabular-nums dark:text-[#eff2f7]">
                    {order.id}
                  </td>
                  <td className="px-3.5 py-3">
                    <div className="flex items-center gap-2.5">
                      <Avatar src={order.avatar} name={order.customer} size="xs" />
                      <span className="font-medium text-[#495057] dark:text-[#eff2f7]">{order.customer}</span>
                    </div>
                  </td>
                  <td className="px-3.5 py-3 text-[#74788d] dark:text-[#a6b0cf]">{order.product}</td>
                  <td className="px-3.5 py-3 text-[#74788d] tabular-nums dark:text-[#a6b0cf]">{order.date}</td>
                  <td className="px-3.5 py-3 text-end font-semibold text-[#495057] tabular-nums dark:text-[#eff2f7]">
                    ${order.amount.toFixed(2)}
                  </td>
                  <td className="px-3.5 py-3">
                    <span className={`inline-block rounded px-2 py-0.5 text-[11px] font-semibold ${badgeClass(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-3.5 py-3 text-end">
                    <button
                      type="button"
                      onClick={() => setSelectedOrder(order)}
                      className="inline-flex items-center gap-1 rounded bg-[#556ee6] px-2.5 py-1 text-[11.5px] font-medium text-white hover:bg-[#485ec4]"
                    >
                      <Eye className="h-3 w-3" />
                      <span>View Details</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#74788d] dark:text-[#a6b0cf]">
        <span>
          Showing {paginated.totalItems === 0 ? 0 : paginated.startIndex + 1} to {paginated.endIndex} of{' '}
          {paginated.totalItems} entries
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={paginated.currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded border border-[#eff2f7] px-2.5 py-1 hover:bg-[#f8f8fb] disabled:opacity-45 dark:border-[#32394e] dark:hover:bg-[#32394e]"
          >
            Prev
          </button>
          {Array.from({ length: paginated.totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPage(n)}
              className={`rounded px-2.5 py-1 font-medium tabular-nums ${
                paginated.currentPage === n
                  ? 'bg-[#556ee6] text-white'
                  : 'border border-[#eff2f7] hover:bg-[#f8f8fb] dark:border-[#32394e] dark:hover:bg-[#32394e]'
              }`}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            disabled={paginated.currentPage >= paginated.totalPages}
            onClick={() => setPage((p) => Math.min(paginated.totalPages, p + 1))}
            className="rounded border border-[#eff2f7] px-2.5 py-1 hover:bg-[#f8f8fb] disabled:opacity-45 dark:border-[#32394e] dark:hover:bg-[#32394e]"
          >
            Next
          </button>
        </div>
      </div>

      {/* Order Details Modal */}
      <Modal
        open={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
        title={`Order Details ${selectedOrder?.id ?? ''}`}
      >
        {selectedOrder && (
          <div className="space-y-4 text-[13px]">
            <div className="flex items-center justify-between border-b border-[#eff2f7] pb-3 dark:border-[#32394e]">
              <div>
                <p className="text-[12px] text-[#74788d]">Customer</p>
                <p className="font-semibold text-[#495057] dark:text-[#eff2f7]">{selectedOrder.customer}</p>
                <p className="text-[12px] text-[#74788d]">{selectedOrder.email}</p>
              </div>
              <span className={`rounded px-2.5 py-1 text-[12px] font-semibold ${badgeClass(selectedOrder.status)}`}>
                {selectedOrder.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-[12px] text-[#74788d]">Product</p>
                <p className="font-medium text-[#495057] dark:text-[#eff2f7]">{selectedOrder.product}</p>
              </div>
              <div>
                <p className="text-[12px] text-[#74788d]">Payment Method</p>
                <p className="font-medium text-[#495057] dark:text-[#eff2f7]">{selectedOrder.paymentMethod}</p>
              </div>
              <div>
                <p className="text-[12px] text-[#74788d]">Order Date</p>
                <p className="font-medium text-[#495057] tabular-nums dark:text-[#eff2f7]">{selectedOrder.date}</p>
              </div>
              <div>
                <p className="text-[12px] text-[#74788d]">Total Amount</p>
                <p className="font-semibold text-[#556ee6] tabular-nums">${selectedOrder.amount.toFixed(2)}</p>
              </div>
            </div>

            <div className="rounded-md bg-[#f8f8fb] p-3 dark:bg-[#222736]">
              <p className="text-[12px] text-[#74788d]">Shipping Address</p>
              <p className="mt-0.5 font-medium text-[#495057] dark:text-[#eff2f7]">{selectedOrder.shippingAddress}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
