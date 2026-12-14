import React from 'react';
import { Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TOP_SELLING_PRODUCTS } from '../../data/dashboardData';

export const TopProducts: React.FC = () => {
  return (
    <div className="skote-card flex h-full flex-col p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-[15px] font-semibold text-[#495057] dark:text-[#eff2f7]">Top Selling Products</h3>
        <Link to="/ecommerce/products" className="text-[12px] font-medium text-[#556ee6] hover:underline">
          Catalog
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-start text-[13px]">
          <thead>
            <tr className="border-b border-[#eff2f7] text-[#74788d] dark:border-[#32394e] dark:text-[#a6b0cf]">
              <th className="pb-2.5 text-start font-medium">Product</th>
              <th className="pb-2.5 text-end font-medium">Price</th>
              <th className="pb-2.5 text-end font-medium">Sales</th>
              <th className="pb-2.5 text-end font-medium">Revenue</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#eff2f7] dark:divide-[#32394e]">
            {TOP_SELLING_PRODUCTS.map((p) => (
              <tr key={p.id} className="hover:bg-[#f8f8fb]/60 dark:hover:bg-[#32394e]/40">
                <td className="py-3 pr-2">
                  <div className="flex items-center gap-3">
                    {p.image ? (
                      <img
                        src={p.image}
                        alt={p.name}
                        referrerPolicy="no-referrer"
                        className="h-10 w-10 shrink-0 rounded-md object-cover bg-[#f8f8fb]"
                      />
                    ) : (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#556ee6]/10 text-[#556ee6]">
                        <Package className="h-4 w-4" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate font-medium text-[#495057] dark:text-[#eff2f7]">{p.name}</p>
                      <p className="text-[11.5px] text-[#74788d] dark:text-[#a6b0cf]">{p.category}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 text-end text-[#495057] tabular-nums dark:text-[#eff2f7]">${p.price}</td>
                <td className="py-3 text-end text-[#74788d] tabular-nums dark:text-[#a6b0cf]">{p.sales}</td>
                <td className="py-3 text-end font-semibold text-[#495057] tabular-nums dark:text-[#eff2f7]">
                  ${p.revenue.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
