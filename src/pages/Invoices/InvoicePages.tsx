import React, { useMemo, useState } from 'react';
import { Eye, Plus, Printer, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Breadcrumb } from '../../components/Common/Breadcrumb';
import { INITIAL_INVOICES } from '../../data/dashboardData';
import { calculateInvoiceTotals } from '../../utils/dashboardLogic';
import type { InvoiceLineItem, InvoiceRecord } from '../../types/skote';
import { useTheme } from '../../context/ThemeContext';

export const InvoiceListPage: React.FC = () => {
  const [invoices] = useState<InvoiceRecord[]>(INITIAL_INVOICES);

  return (
    <div className="space-y-6">
      <Breadcrumb
        title="Invoice List"
        breadcrumbItem="Invoice List"
        parentTitle="Invoices"
        actions={
          <Link
            to="/invoices/create"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#556ee6] px-3.5 py-2 text-[12.5px] font-medium text-white hover:bg-[#485ec4]"
          >
            <Plus className="h-4 w-4" />
            <span>Create Invoice</span>
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {invoices.map((inv) => {
          const totals = calculateInvoiceTotals(inv.items, inv.taxRate, inv.discount);
          return (
            <div key={inv.id} className="skote-card flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[13px] font-bold text-[#556ee6]">{inv.id}</span>
                  <span
                    className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                      inv.status === 'Paid'
                        ? 'bg-[#34c38f]/15 text-[#229a6f]'
                        : inv.status === 'Pending'
                          ? 'bg-[#f1b44c]/15 text-[#c88a1e]'
                          : 'bg-[#f46a6a]/15 text-[#d94646]'
                    }`}
                  >
                    {inv.status}
                  </span>
                </div>
                <h3 className="mt-3 text-[16px] font-semibold text-[#495057] dark:text-[#eff2f7]">{inv.clientName}</h3>
                <p className="text-[12.5px] text-[#74788d]">{inv.clientEmail}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#eff2f7] pt-3.5 dark:border-[#32394e]">
                <div>
                  <p className="text-[11px] text-[#74788d]">Total Due</p>
                  <p className="text-[16px] font-bold text-[#495057] tabular-nums dark:text-[#eff2f7]">
                    ${totals.total.toFixed(2)}
                  </p>
                </div>
                <Link
                  to="/invoices/details"
                  state={{ invoice: inv }}
                  className="inline-flex items-center gap-1 rounded bg-[#556ee6]/10 px-3 py-1.5 text-[12px] font-semibold text-[#556ee6] hover:bg-[#556ee6] hover:text-white"
                >
                  <Eye className="h-3.5 w-3.5" /> View
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const InvoiceDetailsPage: React.FC = () => {
  const inv = INITIAL_INVOICES[0];
  const totals = calculateInvoiceTotals(inv.items, inv.taxRate, inv.discount);

  return (
    <div className="space-y-6">
      <Breadcrumb title="Invoice Details" breadcrumbItem="Invoice Details" parentTitle="Invoices" />

      <div className="skote-card mx-auto max-w-4xl p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#eff2f7] pb-6 dark:border-[#32394e]">
          <div>
            <h2 className="text-[20px] font-bold tracking-wider text-[#556ee6]">RUDRA INNOVATIVE</h2>
            <p className="mt-1 text-[12.5px] text-[#74788d]">Prepared by Himanshu · himanshu@rudrainnovative.in</p>
          </div>
          <div className="text-end">
            <h3 className="text-[16px] font-bold text-[#495057] tabular-nums dark:text-[#eff2f7]">
              Invoice {inv.id}
            </h3>
            <p className="mt-1 text-[12.5px] text-[#74788d] tabular-nums">Issued: {inv.issueDate}</p>
            <p className="text-[12.5px] text-[#74788d] tabular-nums">Due: {inv.dueDate}</p>
          </div>
        </div>

        <div className="my-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="text-[12px] font-semibold uppercase text-[#74788d]">Billed To</p>
            <p className="mt-1 font-semibold text-[#495057] dark:text-[#eff2f7]">{inv.clientName}</p>
            <p className="text-[12.5px] text-[#74788d]">{inv.clientAddress}</p>
            <p className="text-[12.5px] text-[#74788d]">{inv.clientEmail}</p>
          </div>
          <div className="sm:text-end">
            <p className="text-[12px] font-semibold uppercase text-[#74788d]">Payment Status</p>
            <span className="mt-1 inline-block rounded bg-[#34c38f]/15 px-3 py-1 text-[12px] font-semibold text-[#229a6f]">
              {inv.status}
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-start text-[13px]">
            <thead>
              <tr className="border-b border-[#eff2f7] bg-[#f8f8fb] dark:border-[#32394e] dark:bg-[#222736]">
                <th className="px-4 py-2.5 text-start font-semibold">No.</th>
                <th className="px-4 py-2.5 text-start font-semibold">Item Description</th>
                <th className="px-4 py-2.5 text-end font-semibold">Qty</th>
                <th className="px-4 py-2.5 text-end font-semibold">Unit Price</th>
                <th className="px-4 py-2.5 text-end font-semibold">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eff2f7] dark:divide-[#32394e]">
              {inv.items.map((item, idx) => (
                <tr key={item.id}>
                  <td className="px-4 py-3 tabular-nums">0{idx + 1}</td>
                  <td className="px-4 py-3 font-medium">{item.description}</td>
                  <td className="px-4 py-3 text-end tabular-nums">{item.quantity}</td>
                  <td className="px-4 py-3 text-end tabular-nums">${item.unitPrice.toFixed(2)}</td>
                  <td className="px-4 py-3 text-end font-semibold tabular-nums">
                    ${(item.quantity * item.unitPrice).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex flex-col items-end space-y-2 border-t border-[#eff2f7] pt-4 text-[13px] dark:border-[#32394e]">
          <div className="flex w-60 justify-between">
            <span className="text-[#74788d]">Subtotal</span>
            <span className="tabular-nums">${totals.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex w-60 justify-between">
            <span className="text-[#74788d]">Discount</span>
            <span className="text-[#34c38f] tabular-nums">-${totals.discount.toFixed(2)}</span>
          </div>
          <div className="flex w-60 justify-between">
            <span className="text-[#74788d]">Tax ({inv.taxRate}%)</span>
            <span className="tabular-nums">${totals.taxAmount.toFixed(2)}</span>
          </div>
          <div className="flex w-60 justify-between border-t border-[#eff2f7] pt-2 text-[16px] font-bold dark:border-[#32394e]">
            <span>Total</span>
            <span className="text-[#556ee6] tabular-nums">${totals.total.toFixed(2)}</span>
          </div>
        </div>

        <div className="no-print mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#34c38f] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#2bb07f]"
          >
            <Printer className="h-4 w-4" /> Print Invoice
          </button>
        </div>
      </div>
    </div>
  );
};

export const InvoiceCreatePage: React.FC = () => {
  const { addToast } = useTheme();
  const navigate = useNavigate();
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [taxRate, setTaxRate] = useState(10);
  const [discount, setDiscount] = useState(0);
  const [items, setItems] = useState<InvoiceLineItem[]>([
    { id: '1', description: 'Dashboard UI Consulting', quantity: 1, unitPrice: 850 },
  ]);

  const totals = useMemo(() => calculateInvoiceTotals(items, taxRate, discount), [items, taxRate, discount]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) return;
    addToast('Invoice Created', `Invoice for ${clientName} ($${totals.total.toFixed(2)}) saved.`, 'success');
    navigate('/invoices/list');
  };

  return (
    <div className="space-y-6">
      <Breadcrumb title="Create Invoice" breadcrumbItem="Invoice Create" parentTitle="Invoices" />

      <form onSubmit={handleCreate} className="skote-card mx-auto max-w-4xl space-y-5 p-6 text-[13px]">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block font-medium">Client Name</label>
            <input
              required
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Acme Corp"
              className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736]"
            />
          </div>
          <div>
            <label className="block font-medium">Client Email</label>
            <input
              type="email"
              required
              value={clientEmail}
              onChange={(e) => setClientEmail(e.target.value)}
              placeholder="billing@acme.com"
              className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736]"
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Line Items</h3>
            <button
              type="button"
              onClick={() =>
                setItems((prev) => [
                  ...prev,
                  { id: String(Date.now()), description: 'Additional Service', quantity: 1, unitPrice: 100 },
                ])
              }
              className="inline-flex items-center gap-1 rounded bg-[#556ee6]/15 px-3 py-1 text-[12px] font-semibold text-[#556ee6]"
            >
              <Plus className="h-3.5 w-3.5" /> Add Item
            </button>
          </div>

          {items.map((item) => (
            <div key={item.id} className="grid grid-cols-12 items-center gap-2">
              <input
                value={item.description}
                onChange={(e) =>
                  setItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, description: e.target.value } : x)))
                }
                placeholder="Description"
                className="col-span-6 rounded border border-[#ced4da] px-3 py-1.5 dark:border-[#32394e] dark:bg-[#222736]"
              />
              <input
                type="number"
                min={1}
                value={item.quantity}
                onChange={(e) =>
                  setItems((prev) =>
                    prev.map((x) => (x.id === item.id ? { ...x, quantity: Number(e.target.value) || 0 } : x))
                  )
                }
                className="col-span-2 rounded border border-[#ced4da] px-2 py-1.5 text-end tabular-nums dark:border-[#32394e] dark:bg-[#222736]"
              />
              <input
                type="number"
                min={0}
                value={item.unitPrice}
                onChange={(e) =>
                  setItems((prev) =>
                    prev.map((x) => (x.id === item.id ? { ...x, unitPrice: Number(e.target.value) || 0 } : x))
                  )
                }
                className="col-span-3 rounded border border-[#ced4da] px-2 py-1.5 text-end tabular-nums dark:border-[#32394e] dark:bg-[#222736]"
              />
              <button
                type="button"
                disabled={items.length <= 1}
                onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
                aria-label="Remove line item"
                className="col-span-1 flex justify-center text-[#f46a6a] disabled:opacity-40"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 sm:w-80">
          <div>
            <label className="block font-medium">Tax Rate (%)</label>
            <input
              type="number"
              min={0}
              value={taxRate}
              onChange={(e) => setTaxRate(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded border border-[#ced4da] px-3 py-1.5 tabular-nums dark:border-[#32394e] dark:bg-[#222736]"
            />
          </div>
          <div>
            <label className="block font-medium">Discount ($)</label>
            <input
              type="number"
              min={0}
              value={discount}
              onChange={(e) => setDiscount(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded border border-[#ced4da] px-3 py-1.5 tabular-nums dark:border-[#32394e] dark:bg-[#222736]"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between border-t border-[#eff2f7] pt-4 dark:border-[#32394e]">
          <div className="text-[16px] font-bold">
            Total: <span className="text-[#556ee6] tabular-nums">${totals.total.toFixed(2)}</span>
          </div>
          <button type="submit" className="rounded-md bg-[#556ee6] px-6 py-2.5 font-semibold text-white hover:bg-[#485ec4]">
            Save & Generate Invoice
          </button>
        </div>
      </form>
    </div>
  );
};
