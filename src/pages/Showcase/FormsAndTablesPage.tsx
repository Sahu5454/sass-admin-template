import React, { useState } from 'react';
import { UploadCloud } from 'lucide-react';
import { Breadcrumb } from '../../components/Common/Breadcrumb';
import { useTheme } from '../../context/ThemeContext';
import { RECENT_ORDERS } from '../../data/dashboardData';

export type FormSection = 'basic' | 'layouts' | 'validation' | 'advanced' | 'editors' | 'uploads';
export type TableSection = 'basic' | 'data' | 'responsive' | 'editable';

export const FormsPage: React.FC<{ section: FormSection }> = ({ section }) => {
  const { addToast } = useTheme();
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ firstName?: string; email?: string }>({});
  const [editorText, setEditorText] = useState("Welcome to Himanshu's Rich Text Workspace.");
  const [uploadedNames, setUploadedNames] = useState<string[]>([]);

  const labelMap: Record<FormSection, string> = {
    basic: 'Basic Elements',
    layouts: 'Form Layouts',
    validation: 'Form Validation',
    advanced: 'Advanced Plugins',
    editors: 'Form Editors',
    uploads: 'File Uploads',
  };

  const handleValidationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErr: { firstName?: string; email?: string } = {};
    if (!firstName.trim()) nextErr.firstName = 'First name is required.';
    if (!email.includes('@')) nextErr.email = 'Please enter a valid email address.';
    setErrors(nextErr);
    if (Object.keys(nextErr).length === 0) {
      addToast('Validation Passed', 'Form submitted cleanly.', 'success');
    }
  };

  return (
    <div className="space-y-6">
      <Breadcrumb title={labelMap[section]} breadcrumbItem={labelMap[section]} parentTitle="Forms" />

      {section === 'validation' ? (
        <form onSubmit={handleValidationSubmit} noValidate className="skote-card max-w-xl space-y-4 p-6 text-[13px]">
          <div>
            <label htmlFor="val-fname" className="block font-medium">First Name</label>
            <input
              id="val-fname"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736]"
            />
            {errors.firstName && <p className="mt-1 text-[12px] text-[#f46a6a]">{errors.firstName}</p>}
          </div>
          <div>
            <label htmlFor="val-email" className="block font-medium">Work Email</label>
            <input
              id="val-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736]"
            />
            {errors.email && <p className="mt-1 text-[12px] text-[#f46a6a]">{errors.email}</p>}
          </div>
          <button type="submit" className="rounded-md bg-[#556ee6] px-5 py-2 font-semibold text-white">
            Validate & Submit
          </button>
        </form>
      ) : section === 'editors' ? (
        <div className="skote-card p-6 text-[13px]">
          <div className="mb-3 flex flex-wrap gap-2 border-b border-[#eff2f7] pb-3 dark:border-[#32394e]">
            <button
              type="button"
              onClick={() => setEditorText((t) => t.toUpperCase())}
              className="rounded border border-[#ced4da] px-2.5 py-1 text-[12px] dark:border-[#32394e]"
            >
              Uppercase
            </button>
            <button
              type="button"
              onClick={() => setEditorText('')}
              className="rounded border border-[#ced4da] px-2.5 py-1 text-[12px] dark:border-[#32394e]"
            >
              Clear
            </button>
          </div>
          <textarea
            rows={7}
            value={editorText}
            onChange={(e) => setEditorText(e.target.value)}
            className="w-full rounded-md border border-[#ced4da] p-3 dark:border-[#32394e] dark:bg-[#222736]"
          />
        </div>
      ) : section === 'uploads' ? (
        <div className="skote-card p-6 text-center">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#ced4da] p-10 hover:border-[#556ee6] dark:border-[#32394e]">
            <UploadCloud className="h-10 w-10 text-[#556ee6]" />
            <p className="mt-2 font-semibold">Drop files here or click to upload</p>
            <input
              type="file"
              multiple
              className="sr-only"
              onChange={(e) => {
                const list = Array.from(e.target.files ?? []).map((f) => f.name);
                setUploadedNames((prev) => [...prev, ...list]);
                if (list.length) addToast('Files Attached', `${list.length} file(s) staged.`, 'success');
              }}
            />
          </label>
          {uploadedNames.length > 0 && (
            <ul className="mt-4 space-y-1 text-start text-[13px]">
              {uploadedNames.map((n, i) => (
                <li key={`${n}-${i}`} className="rounded bg-[#f8f8fb] px-3 py-1.5 dark:bg-[#222736]">
                  {n}
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            addToast('Form Saved', `${labelMap[section]} submitted.`, 'success');
          }}
          className="skote-card max-w-2xl space-y-4 p-6 text-[13px]"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-medium">Text Input</label>
              <input defaultValue="Rudra Innovative" className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736]" />
            </div>
            <div>
              <label className="block font-medium">Select Option</label>
              <select className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736]">
                <option>Option A</option>
                <option>Option B</option>
              </select>
            </div>
          </div>
          <button type="submit" className="rounded-md bg-[#556ee6] px-5 py-2 font-semibold text-white">
            Save Form
          </button>
        </form>
      )}
    </div>
  );
};

export const TablesPage: React.FC<{ section: TableSection }> = ({ section }) => {
  const [rows, setRows] = useState(
    RECENT_ORDERS.slice(0, 5).map((r) => ({ id: r.id, customer: r.customer, product: r.product, amount: r.amount }))
  );

  const titles: Record<TableSection, string> = {
    basic: 'Basic Tables',
    data: 'Data Tables',
    responsive: 'Responsive Tables',
    editable: 'Editable Tables',
  };

  return (
    <div className="space-y-6">
      <Breadcrumb title={titles[section]} breadcrumbItem={titles[section]} parentTitle="Tables" />

      <div className="skote-card overflow-x-auto p-5">
        <table className="w-full min-w-[600px] text-start text-[13px]">
          <thead>
            <tr className="border-b border-[#eff2f7] bg-[#f8f8fb] dark:border-[#32394e] dark:bg-[#222736]">
              <th className="px-3.5 py-2.5 text-start font-semibold">ID</th>
              <th className="px-3.5 py-2.5 text-start font-semibold">Customer</th>
              <th className="px-3.5 py-2.5 text-start font-semibold">Product</th>
              <th className="px-3.5 py-2.5 text-end font-semibold">Amount ($)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#eff2f7] dark:divide-[#32394e]">
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="px-3.5 py-3 font-semibold text-[#556ee6] tabular-nums">{r.id}</td>
                <td className="px-3.5 py-3">
                  {section === 'editable' ? (
                    <input
                      value={r.customer}
                      onChange={(e) =>
                        setRows((prev) => prev.map((x) => (x.id === r.id ? { ...x, customer: e.target.value } : x)))
                      }
                      aria-label={`Edit customer for ${r.id}`}
                      className="rounded border border-[#ced4da] px-2 py-1 dark:border-[#32394e] dark:bg-[#222736]"
                    />
                  ) : (
                    r.customer
                  )}
                </td>
                <td className="px-3.5 py-3 text-[#74788d]">{r.product}</td>
                <td className="px-3.5 py-3 text-end font-semibold tabular-nums">${r.amount.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
