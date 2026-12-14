import React from 'react';
import { Link } from 'react-router-dom';

interface BreadcrumbProps {
  title: string;
  breadcrumbItem: string;
  parentTitle?: string;
  parentPath?: string;
  actions?: React.ReactNode;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  title,
  breadcrumbItem,
  parentTitle = 'Dashboard',
  parentPath = '/',
  actions,
}) => {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-col gap-0.5">
        <h1 className="text-[16px] font-semibold uppercase tracking-wide text-[#495057] dark:text-[#eff2f7]">
          {title}
        </h1>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {actions}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] text-[#74788d] dark:text-[#a6b0cf]">
          <Link to={parentPath} className="hover:text-[#556ee6] transition-colors whitespace-nowrap">
            {parentTitle}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#495057] dark:text-[#eff2f7] whitespace-nowrap">{breadcrumbItem}</span>
        </nav>
      </div>
    </div>
  );
};
