import React, { useMemo, useState } from 'react';
import { Minus, Plus, Search, ShoppingBag, ShoppingCart, Star, Store, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Breadcrumb } from '../../components/Common/Breadcrumb';
import { Avatar } from '../../components/Common/Avatar';
import { INITIAL_CUSTOMERS, INITIAL_PRODUCTS, RECENT_ORDERS } from '../../data/dashboardData';
import { calculateCartTotals, filterAndSortRecords } from '../../utils/dashboardLogic';
import { useTheme } from '../../context/ThemeContext';
import type { ProductItem } from '../../types/skote';

const ProductIllustration: React.FC<{ id: string }> = ({ id }) => {
  if (id === 'prod-3') {
    return (
      <svg viewBox="0 0 240 150" className="h-full w-full p-6" fill="none" aria-hidden="true">
        <rect x="20" y="38" width="200" height="74" rx="10" fill="#2a3042" />
        <rect x="28" y="46" width="184" height="58" rx="6" fill="#eff2f7" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
          <rect key={c} x={35 + c * 22} y="53" width="17" height="12" rx="2.5" fill="#556ee6" fillOpacity={c % 3 === 0 ? 0.85 : 0.25} />
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
          <rect key={c} x={35 + c * 22} y="69" width="17" height="12" rx="2.5" fill="#2a3042" fillOpacity="0.2" />
        ))}
        <rect x="68" y="85" width="96" height="12" rx="3" fill="#556ee6" fillOpacity="0.7" />
      </svg>
    );
  }
  if (id === 'prod-4') {
    return (
      <svg viewBox="0 0 240 150" className="h-full w-full p-5" fill="none" aria-hidden="true">
        <rect x="86" y="22" width="68" height="62" rx="16" fill="#556ee6" fillOpacity="0.85" />
        <rect x="76" y="88" width="88" height="14" rx="7" fill="#2a3042" />
        <path d="M120 102V124M92 126H148" stroke="#2a3042" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'prod-5') {
    return (
      <svg viewBox="0 0 240 150" className="h-full w-full p-6" fill="none" aria-hidden="true">
        <rect x="34" y="54" width="172" height="42" rx="8" fill="#2a3042" />
        <rect x="46" y="68" width="22" height="10" rx="2" fill="#50a5f1" />
        <rect x="76" y="68" width="22" height="10" rx="2" fill="#50a5f1" />
        <rect x="108" y="70" width="16" height="6" rx="3" fill="#34c38f" />
        <circle cx="182" cy="75" r="5" fill="#556ee6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 240 150" className="h-full w-full p-6" fill="none" aria-hidden="true">
      <rect x="28" y="34" width="184" height="82" rx="8" fill="#74788d" fillOpacity="0.25" stroke="#556ee6" strokeDasharray="5 4" strokeWidth="1.5" />
      <rect x="148" y="50" width="44" height="50" rx="6" fill="#2a3042" fillOpacity="0.7" />
    </svg>
  );
};

/* 1. PRODUCTS LIST & GRID */
export const ProductsPage: React.FC<{ viewMode?: 'list' | 'grid' }> = ({ viewMode = 'grid' }) => {
  const { addToCart } = useTheme();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    const byCat = category === 'All' ? INITIAL_PRODUCTS : INITIAL_PRODUCTS.filter((p) => p.category === category);
    return filterAndSortRecords(byCat, query, ['name', 'category', 'description']);
  }, [category, query]);

  const categories = ['All', 'Electronics', 'Wearables', 'Accessories', 'Furniture'];

  return (
    <div className="space-y-6">
      <Breadcrumb
        title={viewMode === 'grid' ? 'Product Grid' : 'Products'}
        breadcrumbItem={viewMode === 'grid' ? 'Product Grid' : 'Products'}
        parentTitle="Ecommerce"
      />

      <div className="skote-card flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-md px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                category === cat
                  ? 'bg-[#556ee6] text-white'
                  : 'bg-[#f8f8fb] text-[#495057] hover:bg-[#eff2f7] dark:bg-[#222736] dark:text-[#a6b0cf]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#74788d]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
            className="h-9 w-56 rounded-md border border-[#ced4da] bg-white pl-9 pr-3 text-[13px] outline-none focus:border-[#556ee6] dark:border-[#32394e] dark:bg-[#222736] dark:text-[#eff2f7]"
          />
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <div key={p.id} className="skote-card flex flex-col overflow-hidden">
              <div className="relative h-48 bg-gradient-to-br from-[#f3f5fa] to-[#e9edf7] dark:from-[#222736] dark:to-[#1d2230]">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ProductIllustration id={p.id} />
                )}
                {p.discount && (
                  <span className="absolute left-3 top-3 rounded bg-[#556ee6] px-2 py-0.5 text-[11px] font-semibold text-white tabular-nums">
                    -{p.discount}%
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between text-[12px] text-[#74788d]">
                    <span>{p.category}</span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#f1b44c] tabular-nums">
                      <Star className="h-3.5 w-3.5 fill-current" />
                      {p.rating}
                    </span>
                  </div>
                  <Link
                    to="/ecommerce/product-details"
                    state={{ productId: p.id }}
                    className="mt-1.5 block text-[15px] font-semibold text-[#495057] hover:text-[#556ee6] dark:text-[#eff2f7]"
                  >
                    {p.name}
                  </Link>
                  <p className="mt-1.5 line-clamp-2 text-[12.5px] text-[#74788d] dark:text-[#a6b0cf]">
                    {p.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#eff2f7] pt-3.5 dark:border-[#32394e]">
                  <div className="tabular-nums">
                    {p.oldPrice && (
                      <span className="mr-2 text-[12px] text-[#74788d] line-through">${p.oldPrice}</span>
                    )}
                    <span className="text-[16px] font-bold text-[#495057] dark:text-[#eff2f7]">${p.price}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      addToCart({
                        productId: p.id,
                        name: p.name,
                        price: p.price,
                        quantity: 1,
                        color: p.colors[0],
                        image: p.image,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#556ee6] px-3 py-1.5 text-[12px] font-medium text-white hover:bg-[#485ec4]"
                  >
                    <ShoppingCart className="h-3.5 w-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="skote-card overflow-x-auto p-5">
          <table className="w-full min-w-[640px] text-start text-[13px]">
            <thead>
              <tr className="border-b border-[#eff2f7] bg-[#f8f8fb] text-[#495057] dark:border-[#32394e] dark:bg-[#222736] dark:text-[#eff2f7]">
                <th className="px-3.5 py-2.5 text-start font-semibold">Product</th>
                <th className="px-3.5 py-2.5 text-start font-semibold">Category</th>
                <th className="px-3.5 py-2.5 text-end font-semibold">Price</th>
                <th className="px-3.5 py-2.5 text-end font-semibold">Stock</th>
                <th className="px-3.5 py-2.5 text-end font-semibold">Rating</th>
                <th className="px-3.5 py-2.5 text-end font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eff2f7] dark:divide-[#32394e]">
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td className="px-3.5 py-3 font-semibold text-[#495057] dark:text-[#eff2f7]">{p.name}</td>
                  <td className="px-3.5 py-3 text-[#74788d]">{p.category}</td>
                  <td className="px-3.5 py-3 text-end font-semibold tabular-nums">${p.price}</td>
                  <td className="px-3.5 py-3 text-end tabular-nums">{p.stock} units</td>
                  <td className="px-3.5 py-3 text-end tabular-nums">{p.rating} / 5</td>
                  <td className="px-3.5 py-3 text-end">
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          productId: p.id,
                          name: p.name,
                          price: p.price,
                          quantity: 1,
                          color: p.colors[0],
                          image: p.image,
                        })
                      }
                      className="rounded bg-[#556ee6] px-2.5 py-1 text-[12px] text-white hover:bg-[#485ec4]"
                    >
                      Add to Cart
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

/* 2. PRODUCT DETAILS */
export const ProductDetailsPage: React.FC = () => {
  const { addToCart } = useTheme();
  const product: ProductItem = INITIAL_PRODUCTS[0];
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  return (
    <div className="space-y-6">
      <Breadcrumb title="Product Details" breadcrumbItem="Product Details" parentTitle="Ecommerce" />

      <div className="skote-card p-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg bg-[#f8f8fb] dark:bg-[#222736]">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="h-80 w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-[12.5px] font-semibold text-[#556ee6]">{product.category}</p>
              <h2 className="mt-1 text-[22px] font-bold text-[#495057] dark:text-[#eff2f7]">{product.name}</h2>

              <div className="mt-2 flex items-center gap-3 text-[13px]">
                <span className="inline-flex items-center gap-1 rounded bg-[#34c38f]/15 px-2 py-0.5 font-semibold text-[#229a6f] dark:text-[#34c38f] tabular-nums">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  {product.rating}
                </span>
                <span className="text-[#74788d]">{product.reviews} customer reviews</span>
              </div>

              <div className="mt-4 flex items-baseline gap-3 tabular-nums">
                <span className="text-[24px] font-bold text-[#495057] dark:text-[#eff2f7]">${product.price}.00</span>
                {product.oldPrice && (
                  <span className="text-[14px] text-[#74788d] line-through">${product.oldPrice}.00</span>
                )}
              </div>

              <p className="mt-4 text-[13.5px] leading-relaxed text-[#74788d] dark:text-[#a6b0cf]">
                {product.description}
              </p>

              <div className="mt-5">
                <p className="mb-2 text-[12.5px] font-semibold text-[#495057] dark:text-[#eff2f7]">Finish Color</p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setSelectedColor(c)}
                      className={`rounded-md border px-3 py-1.5 text-[12.5px] font-medium ${
                        selectedColor === c
                          ? 'border-[#556ee6] bg-[#556ee6]/10 text-[#556ee6]'
                          : 'border-[#ced4da] text-[#495057] dark:border-[#32394e] dark:text-[#a6b0cf]'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-[#eff2f7] pt-5 dark:border-[#32394e]">
              <button
                type="button"
                onClick={() =>
                  addToCart({
                    productId: product.id,
                    name: product.name,
                    price: product.price,
                    quantity: 1,
                    color: selectedColor,
                    image: product.image,
                  })
                }
                className="inline-flex items-center gap-2 rounded-md bg-[#556ee6] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#485ec4]"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>Add to Cart</span>
              </button>
              <Link
                to="/ecommerce/cart"
                className="inline-flex items-center gap-2 rounded-md bg-[#34c38f] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#2bb07f]"
              >
                <span>Buy Now</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 3. E-COMMERCE ORDERS */
export const OrdersPage: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<'All' | 'Paid' | 'Pending' | 'Refunded'>('All');
  const orders = statusFilter === 'All' ? RECENT_ORDERS : RECENT_ORDERS.filter((o) => o.status === statusFilter);

  return (
    <div className="space-y-6">
      <Breadcrumb title="Orders" breadcrumbItem="Orders" parentTitle="Ecommerce" />

      <div className="skote-card p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Paid', 'Pending', 'Refunded'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-md px-3 py-1.5 text-[12.5px] font-medium ${
                  statusFilter === st
                    ? 'bg-[#556ee6] text-white'
                    : 'bg-[#f8f8fb] text-[#495057] dark:bg-[#222736] dark:text-[#a6b0cf]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-start text-[13px]">
            <thead>
              <tr className="border-b border-[#eff2f7] bg-[#f8f8fb] dark:border-[#32394e] dark:bg-[#222736]">
                <th className="px-3.5 py-2.5 text-start font-semibold">Order ID</th>
                <th className="px-3.5 py-2.5 text-start font-semibold">Billing Name</th>
                <th className="px-3.5 py-2.5 text-start font-semibold">Product</th>
                <th className="px-3.5 py-2.5 text-start font-semibold">Date</th>
                <th className="px-3.5 py-2.5 text-end font-semibold">Total</th>
                <th className="px-3.5 py-2.5 text-start font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eff2f7] dark:divide-[#32394e]">
              {orders.map((o) => (
                <tr key={o.id}>
                  <td className="px-3.5 py-3 font-semibold text-[#556ee6] tabular-nums">{o.id}</td>
                  <td className="px-3.5 py-3 font-medium text-[#495057] dark:text-[#eff2f7]">{o.customer}</td>
                  <td className="px-3.5 py-3 text-[#74788d]">{o.product}</td>
                  <td className="px-3.5 py-3 text-[#74788d] tabular-nums">{o.date}</td>
                  <td className="px-3.5 py-3 text-end font-semibold tabular-nums">${o.amount.toFixed(2)}</td>
                  <td className="px-3.5 py-3">
                    <span
                      className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                        o.status === 'Paid'
                          ? 'bg-[#34c38f]/15 text-[#229a6f] dark:text-[#34c38f]'
                          : o.status === 'Pending'
                            ? 'bg-[#f1b44c]/15 text-[#c88a1e] dark:text-[#f1b44c]'
                            : 'bg-[#f46a6a]/15 text-[#d94646] dark:text-[#f46a6a]'
                      }`}
                    >
                      {o.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* 4. CUSTOMERS */
export const CustomersPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const filtered = useMemo(
    () => filterAndSortRecords(INITIAL_CUSTOMERS, query, ['name', 'email', 'address']),
    [query]
  );

  return (
    <div className="space-y-6">
      <Breadcrumb title="Customers" breadcrumbItem="Customers" parentTitle="Ecommerce" />

      <div className="skote-card p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="text-[15px] font-semibold text-[#495057] dark:text-[#eff2f7]">Customer Directory</h3>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter customers..."
            className="h-8 w-52 rounded-md border border-[#ced4da] px-3 text-[12.5px] dark:border-[#32394e] dark:bg-[#222736] dark:text-[#eff2f7]"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-start text-[13px]">
            <thead>
              <tr className="border-b border-[#eff2f7] bg-[#f8f8fb] dark:border-[#32394e] dark:bg-[#222736]">
                <th className="px-3.5 py-2.5 text-start font-semibold">Username</th>
                <th className="px-3.5 py-2.5 text-start font-semibold">Phone / Email</th>
                <th className="px-3.5 py-2.5 text-start font-semibold">Address</th>
                <th className="px-3.5 py-2.5 text-end font-semibold">Wallet Balance</th>
                <th className="px-3.5 py-2.5 text-start font-semibold">Joining Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eff2f7] dark:divide-[#32394e]">
              {filtered.map((c) => (
                <tr key={c.id}>
                  <td className="px-3.5 py-3">
                    <div className="flex items-center gap-2.5">
                      <Avatar src={c.avatar} name={c.name} size="sm" />
                      <span className="font-semibold text-[#495057] dark:text-[#eff2f7]">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-3.5 py-3 text-[#74788d]">
                    <div>{c.phone}</div>
                    <div className="text-[12px]">{c.email}</div>
                  </td>
                  <td className="px-3.5 py-3 text-[#74788d]">{c.address}</td>
                  <td className="px-3.5 py-3 text-end font-semibold tabular-nums">${c.walletBalance.toLocaleString()}</td>
                  <td className="px-3.5 py-3 text-[#74788d] tabular-nums">{c.joiningDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* 5. CART */
export const CartPage: React.FC = () => {
  const { cart, updateCartQuantity, removeFromCart } = useTheme();
  const [coupon, setCoupon] = useState('');
  const totals = useMemo(() => calculateCartTotals(cart, coupon), [cart, coupon]);

  return (
    <div className="space-y-6">
      <Breadcrumb title="Shopping Cart" breadcrumbItem="Cart" parentTitle="Ecommerce" />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="skote-card p-5 xl:col-span-8">
          {cart.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-[14px] text-[#74788d]">Your shopping cart is empty.</p>
              <Link to="/ecommerce/product-grid" className="mt-3 inline-block rounded-md bg-[#556ee6] px-4 py-2 text-[13px] text-white">
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] text-start text-[13px]">
                <thead>
                  <tr className="border-b border-[#eff2f7] bg-[#f8f8fb] dark:border-[#32394e] dark:bg-[#222736]">
                    <th className="px-3 py-2.5 text-start font-semibold">Product</th>
                    <th className="px-3 py-2.5 text-end font-semibold">Price</th>
                    <th className="px-3 py-2.5 text-center font-semibold">Quantity</th>
                    <th className="px-3 py-2.5 text-end font-semibold">Total</th>
                    <th className="px-3 py-2.5 text-end font-semibold">Remove</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eff2f7] dark:divide-[#32394e]">
                  {cart.map((item) => (
                    <tr key={`${item.productId}-${item.color}`}>
                      <td className="px-3 py-3">
                        <p className="font-semibold text-[#495057] dark:text-[#eff2f7]">{item.name}</p>
                        <p className="text-[12px] text-[#74788d]">Color: {item.color}</p>
                      </td>
                      <td className="px-3 py-3 text-end tabular-nums">${item.price.toFixed(2)}</td>
                      <td className="px-3 py-3">
                        <div className="mx-auto flex w-24 items-center justify-between rounded border border-[#ced4da] px-1.5 py-1 dark:border-[#32394e]">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => updateCartQuantity(item.productId, item.color, item.quantity - 1)}
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="font-semibold tabular-nums">{item.quantity}</span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => updateCartQuantity(item.productId, item.color, item.quantity + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-end font-semibold tabular-nums">
                        ${(item.price * item.quantity).toFixed(2)}
                      </td>
                      <td className="px-3 py-3 text-end">
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.color)}
                          aria-label={`Remove ${item.name}`}
                          className="rounded p-1 text-[#f46a6a] hover:bg-[#f46a6a]/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="skote-card p-5 xl:col-span-4">
          <h3 className="mb-4 text-[15px] font-semibold text-[#495057] dark:text-[#eff2f7]">Order Summary</h3>
          <div className="mb-4">
            <label htmlFor="coupon-input" className="text-[12px] text-[#74788d]">Promo Code (try SAVE10 or VELORA15)</label>
            <input
              id="coupon-input"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              placeholder="Enter coupon code"
              className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 text-[13px] dark:border-[#32394e] dark:bg-[#222736] dark:text-[#eff2f7]"
            />
          </div>
          <div className="space-y-2.5 border-t border-[#eff2f7] pt-3 text-[13px] dark:border-[#32394e]">
            <div className="flex justify-between">
              <span className="text-[#74788d]">Subtotal</span>
              <span className="font-medium tabular-nums">${totals.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#74788d]">Discount</span>
              <span className="font-medium text-[#34c38f] tabular-nums">-${totals.discount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#74788d]">Shipping</span>
              <span className="font-medium tabular-nums">${totals.shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#74788d]">Estimated Tax (8%)</span>
              <span className="font-medium tabular-nums">${totals.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-t border-[#eff2f7] pt-3 text-[15px] font-bold dark:border-[#32394e]">
              <span>Total</span>
              <span className="text-[#556ee6] tabular-nums">${totals.total.toFixed(2)}</span>
            </div>
          </div>
          <Link
            to="/ecommerce/checkout"
            className="mt-5 block w-full rounded-md bg-[#34c38f] py-2.5 text-center text-[13px] font-semibold text-white hover:bg-[#2bb07f]"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
};

/* 6. CHECKOUT */
export const CheckoutPage: React.FC = () => {
  const { cart, clearCart, addToast, userProfile } = useTheme();
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState(userProfile.name);
  const [address, setAddress] = useState('Rudra Innovative Office, Sector 62, Noida');
  const [paymentMethod, setPaymentMethod] = useState('Card');

  const totals = calculateCartTotals(cart);

  const handleComplete = (e: React.FormEvent) => {
    e.preventDefault();
    clearCart();
    addToast('Order Placed', `Order for ${name} ($${totals.total.toFixed(2)}) confirmed.`, 'success');
    navigate('/ecommerce/orders');
  };

  return (
    <div className="space-y-6">
      <Breadcrumb title="Checkout" breadcrumbItem="Checkout" parentTitle="Ecommerce" />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="skote-card p-6 xl:col-span-8">
          <div className="mb-5 flex gap-2 border-b border-[#eff2f7] pb-3 dark:border-[#32394e]">
            <button
              type="button"
              onClick={() => setStep(1)}
              className={`rounded-md px-4 py-2 text-[13px] font-semibold ${
                step === 1 ? 'bg-[#556ee6] text-white' : 'text-[#74788d]'
              }`}
            >
              1. Shipping Info
            </button>
            <button
              type="button"
              onClick={() => setStep(2)}
              className={`rounded-md px-4 py-2 text-[13px] font-semibold ${
                step === 2 ? 'bg-[#556ee6] text-white' : 'text-[#74788d]'
              }`}
            >
              2. Payment Info
            </button>
          </div>

          <form onSubmit={handleComplete} className="space-y-4 text-[13px]">
            {step === 1 ? (
              <>
                <div>
                  <label className="block font-medium">Full Name</label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736]"
                  />
                </div>
                <div>
                  <label className="block font-medium">Shipping Address</label>
                  <input
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 dark:border-[#32394e] dark:bg-[#222736]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="rounded-md bg-[#556ee6] px-5 py-2 font-semibold text-white"
                >
                  Continue to Payment
                </button>
              </>
            ) : (
              <>
                <div className="grid grid-cols-3 gap-3">
                  {['Card', 'PayPal', 'Wire Transfer'].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setPaymentMethod(m)}
                      className={`rounded-md border p-3 text-center font-medium ${
                        paymentMethod === m
                          ? 'border-[#556ee6] bg-[#556ee6]/10 text-[#556ee6]'
                          : 'border-[#ced4da] dark:border-[#32394e]'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  className="rounded-md bg-[#34c38f] px-6 py-2.5 font-semibold text-white hover:bg-[#2bb07f]"
                >
                  Complete Order (${totals.total.toFixed(2)})
                </button>
              </>
            )}
          </form>
        </div>

        <div className="skote-card p-5 xl:col-span-4">
          <h3 className="mb-3 text-[15px] font-semibold">Cart Summary ({cart.length} items)</h3>
          <div className="space-y-2 text-[13px]">
            {cart.map((item) => (
              <div key={`${item.productId}-${item.color}`} className="flex justify-between">
                <span className="truncate pr-2 text-[#74788d]">
                  {item.name} × {item.quantity}
                </span>
                <span className="font-semibold tabular-nums">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="flex justify-between border-t border-[#eff2f7] pt-3 text-[15px] font-bold dark:border-[#32394e]">
              <span>Grand Total</span>
              <span className="text-[#556ee6] tabular-nums">${totals.total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 7. SHOPS */
export const ShopsPage: React.FC = () => {
  const shops = [
    { name: 'Brendle Audio Studio', owner: 'Marcus Vance', products: 112, revenue: '$48,250' },
    { name: 'TechCraft Wearables', owner: 'Sarah Jenkins', products: 86, revenue: '$34,900' },
    { name: 'Nordic Desk & Home', owner: 'Elena Rostova', products: 64, revenue: '$28,120' },
    { name: 'Rudra Electronics Hub', owner: 'Himanshu', products: 148, revenue: '$62,400' },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb title="Shops" breadcrumbItem="Shops" parentTitle="Ecommerce" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {shops.map((s) => (
          <div key={s.name} className="skote-card p-5 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#556ee6]/15 text-[#556ee6]">
              <Store className="h-6 w-6" />
            </div>
            <h3 className="mt-3 text-[15px] font-semibold text-[#495057] dark:text-[#eff2f7]">{s.name}</h3>
            <p className="text-[12px] text-[#74788d]">Owner: {s.owner}</p>
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#eff2f7] pt-3 dark:border-[#32394e]">
              <div>
                <p className="text-[15px] font-bold tabular-nums">{s.products}</p>
                <p className="text-[11px] text-[#74788d]">Products</p>
              </div>
              <div>
                <p className="text-[15px] font-bold text-[#34c38f] tabular-nums">{s.revenue}</p>
                <p className="text-[11px] text-[#74788d]">Wallet</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
