import React, { useMemo, useState } from 'react';
import { ArrowUpDown, CreditCard, Search } from 'lucide-react';
import { TRANSACTIONS_DATA } from '../../data/dashboardData';
import { filterAndSortRecords, paginateItems, type SortConfig } from '../../utils/dashboardLogic';
import type { TransactionRecord } from '../../types/skote';
import { Modal } from '../Common/Modal';

export const TransactionsTable: React.FC = () => {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortConfig<TransactionRecord> | null>(null);
  const [page, setPage] = useState(1);
  const [selectedTx, setSelectedTx] = useState<TransactionRecord | null>(null);

  const filtered = useMemo(
    () => filterAndSortRecords(TRANSACTIONS_DATA, query, ['id', 'billingName', 'method', 'status'], sort),
    [query, sort]
  );

  const paginated = useMemo(() => paginateItems(filtered, page, 6), [filtered, page]);

  const toggleSort = (key: keyof TransactionRecord) => {
    setSort((prev) =>
      prev && prev.key === key
        ? { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
        : { key, direction: 'asc' }
    );
  };

  const statusBadge = (status: TransactionRecord['status']) => {
    if (status === 'Paid') return 'bg-[#34c38f]/15 text-[#229a6f] dark:text-[#34c38f]';
    if (status === 'Chargeback') return 'bg-[#f46a6a]/15 text-[#d94646] dark:text-[#f46a6a]';
    return 'bg-[#f1b44c]/15 text-[#c88a1e] dark:text-[#f1b44c]';
  };

  return (
    <div className="skote-card flex flex-col p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[15px] font-semibold text-[#495057] dark:text-[#eff2f7]">Latest Transactions</h3>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#74788d]" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search transactions..."
            aria-label="Search transactions"
            className="h-8 w-52 rounded-md border border-[#ced4da] bg-white pl-8 pr-3 text-[12.5px] text-[#495057] outline-none focus:border-[#556ee6] dark:border-[#32394e] dark:bg-[#222736] dark:text-[#eff2f7]"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-start text-[13px]">
          <thead>
            <tr className="border-b border-[#eff2f7] bg-[#f8f8fb] text-[#495057] dark:border-[#32394e] dark:bg-[#222736] dark:text-[#eff2f7]">
              <th className="px-3.5 py-2.5 text-start font-semibold">Order ID</th>
              <th className="px-3.5 py-2.5 text-start font-semibold">
                <button type="button" onClick={() => toggleSort('billingName')} className="inline-flex items-center gap-1">
                  Billing Name <ArrowUpDown className="h-3 w-3 opacity-60" />
                </button>
              </th>
              <th className="px-3.5 py-2.5 text-start font-semibold">Date</th>
              <th className="px-3.5 py-2.5 text-end font-semibold">
                <button type="button" onClick={() => toggleSort('total')} className="inline-flex items-center gap-1">
                  Total <ArrowUpDown className="h-3 w-3 opacity-60" />
                </button>
              </th>
              <th className="px-3.5 py-2.5 text-start font-semibold">Payment Status</th>
              <th className="px-3.5 py-2.5 text-start font-semibold">Payment Method</th>
              <th className="px-3.5 py-2.5 text-end font-semibold">View Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#eff2f7] dark:divide-[#32394e]">
            {paginated.items.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-[#74788d]">
                  No transactions found.
                </td>
              </tr>
            ) : (
              paginated.items.map((tx) => (
                <tr key={tx.id} className="hover:bg-[#f8f8fb]/75 dark:hover:bg-[#32394e]/40">
                  <td className="px-3.5 py-3 font-semibold text-[#556ee6] tabular-nums">{tx.id}</td>
                  <td className="px-3.5 py-3 font-medium text-[#495057] dark:text-[#eff2f7]">{tx.billingName}</td>
                  <td className="px-3.5 py-3 text-[#74788d] tabular-nums dark:text-[#a6b0cf]">{tx.date}</td>
                  <td className="px-3.5 py-3 text-end font-semibold text-[#495057] tabular-nums dark:text-[#eff2f7]">
                    ${tx.total.toFixed(2)}
                  </td>
                  <td className="px-3.5 py-3">
                    <span className={`inline-block rounded px-2 py-0.5 text-[11px] font-semibold ${statusBadge(tx.status)}`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-3.5 py-3 text-[#495057] dark:text-[#eff2f7]">
                    <span className="inline-flex items-center gap-1.5">
                      <CreditCard className="h-3.5 w-3.5 text-[#74788d]" />
                      {tx.method}
                    </span>
                  </td>
                  <td className="px-3.5 py-3 text-end">
                    <button
                      type="button"
                      onClick={() => setSelectedTx(tx)}
                      className="rounded-full bg-[#556ee6] px-3 py-1 text-[11.5px] font-medium text-white hover:bg-[#485ec4]"
                    >
                      View Details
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
          {paginated.totalItems} transactions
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

      <Modal
        open={Boolean(selectedTx)}
        onClose={() => setSelectedTx(null)}
        title={`Transaction Receipt ${selectedTx?.id ?? ''}`}
      >
        {selectedTx && (
          <div className="space-y-3 text-[13px]">
            <div className="flex justify-between border-b border-[#eff2f7] pb-2 dark:border-[#32394e]">
              <span className="text-[#74788d]">Billing Name</span>
              <span className="font-semibold text-[#495057] dark:text-[#eff2f7]">{selectedTx.billingName}</span>
            </div>
            <div className="flex justify-between border-b border-[#eff2f7] pb-2 dark:border-[#32394e]">
              <span className="text-[#74788d]">Date</span>
              <span className="tabular-nums text-[#495057] dark:text-[#eff2f7]">{selectedTx.date}</span>
            </div>
            <div className="flex justify-between border-b border-[#eff2f7] pb-2 dark:border-[#32394e]">
              <span className="text-[#74788d]">Payment Method</span>
              <span className="text-[#495057] dark:text-[#eff2f7]">{selectedTx.method}</span>
            </div>
            <div className="flex justify-between border-b border-[#eff2f7] pb-2 dark:border-[#32394e]">
              <span className="text-[#74788d]">Status</span>
              <span className={`rounded px-2 py-0.5 text-[11px] font-semibold ${statusBadge(selectedTx.status)}`}>
                {selectedTx.status}
              </span>
            </div>
            <div className="flex justify-between pt-1 text-[15px]">
              <span className="font-semibold text-[#495057] dark:text-[#eff2f7]">Total Paid</span>
              <span className="font-bold text-[#556ee6] tabular-nums">${selectedTx.total.toFixed(2)}</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
