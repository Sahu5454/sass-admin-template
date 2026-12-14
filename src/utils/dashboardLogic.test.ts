import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCartTotals,
  calculateInvoiceTotals,
  filterAndSortRecords,
  getKpisByRange,
  moveKanbanTask,
  paginateItems,
  toCsvString,
} from './dashboardLogic';
import type { KanbanTask } from '../types/skote';

test('filterAndSortRecords filters case-insensitively and sorts numerically', () => {
  const rows = [
    { id: 'SK2540', customer: 'Neal Matthews', amount: 400 },
    { id: 'SK2541', customer: 'Jamal Burnett', amount: 380 },
    { id: 'SK2542', customer: 'Juan Mitchell', amount: 640 },
  ];

  const filtered = filterAndSortRecords(rows, 'mat', ['id', 'customer']);
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].id, 'SK2540');

  const sortedDesc = filterAndSortRecords(rows, '', ['id'], { key: 'amount', direction: 'desc' });
  assert.deepEqual(
    sortedDesc.map((r) => r.id),
    ['SK2542', 'SK2540', 'SK2541']
  );
});

test('paginateItems clamps page boundaries and calculates indices cleanly', () => {
  const items = [1, 2, 3, 4, 5, 6, 7];
  const page2 = paginateItems(items, 2, 3);
  assert.deepEqual(page2.items, [4, 5, 6]);
  assert.equal(page2.totalPages, 3);
  assert.equal(page2.startIndex, 3);
  assert.equal(page2.endIndex, 6);

  const clamped = paginateItems(items, 99, 3);
  assert.equal(clamped.currentPage, 3);
  assert.deepEqual(clamped.items, [7]);
});

test('toCsvString escapes commas and quotes properly', () => {
  const csv = toCsvString(
    [{ id: '1', note: 'Hello, "Skote"' }],
    [
      { key: 'id', label: 'ID' },
      { key: 'note', label: 'Note' },
    ]
  );
  assert.equal(csv, 'ID,Note\n1,"Hello, ""Skote"""');
});

test('calculateCartTotals computes discount, shipping threshold, tax, and total', () => {
  const result = calculateCartTotals(
    [
      { productId: 'p1', name: 'Headphones', price: 200, quantity: 2, color: 'Slate' },
      { productId: 'p2', name: 'Strap', price: 50, quantity: 1, color: 'Blue' },
    ],
    'SAVE10'
  );
  assert.equal(result.subtotal, 450);
  assert.equal(result.discount, 45);
  assert.equal(result.shipping, 25); // 405 < 500
  assert.equal(result.tax, 32.4); // 8% of 405
  assert.equal(result.total, 462.4);
});

test('calculateInvoiceTotals calculates subtotal, tax, and grand total', () => {
  const totals = calculateInvoiceTotals(
    [
      { id: '1', description: 'Design System', quantity: 2, unitPrice: 500 },
      { id: '2', description: 'QA Audit', quantity: 1, unitPrice: 250 },
    ],
    10,
    50
  );
  assert.equal(totals.subtotal, 1250);
  assert.equal(totals.discount, 50);
  assert.equal(totals.taxAmount, 120);
  assert.equal(totals.total, 1320);
});

test('moveKanbanTask moves target task immutably', () => {
  const tasks: KanbanTask[] = [
    {
      id: 't1',
      title: 'Wireframe',
      description: 'Draft dashboard',
      status: 'upcoming',
      priority: 'High',
      dueDate: '2026-12-20',
      assignees: ['Henry'],
      budget: 1200,
      comments: 3,
    },
  ];
  const updated = moveKanbanTask(tasks, 't1', 'completed');
  assert.equal(updated[0].status, 'completed');
  assert.equal(tasks[0].status, 'upcoming');
});

test('getKpisByRange returns exact default Skote numbers for this_month', () => {
  const kpis = getKpisByRange('this_month');
  assert.equal(kpis.length, 4);
  assert.equal(kpis[0].value, '1,235');
  assert.equal(kpis[1].value, '$35,723');
  assert.equal(kpis[2].value, '16,235');
  assert.equal(kpis[3].value, '$16.2');
});
