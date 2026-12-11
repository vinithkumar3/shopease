import React from 'react';
import { Lock, ShoppingBag } from 'lucide-react';
import type { TabView } from '../types';

interface HeaderProps {
  activeTab: TabView;
  cartCount: number;
  onNavigateTab: (tab: TabView) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  cartCount,
  onNavigateTab,
}) => {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    tab: TabView
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigateTab(tab);
  };

  const navLinkClass = (tab: TabView) =>
    `px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
      activeTab === tab
        ? 'bg-blue-600 text-white shadow-xs'
        : 'text-slate-700 hover:bg-slate-100'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, 'platform')}
            className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow-xs">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            </span>
            ShopEase
          </a>
          <span className="hidden rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 sm:inline-block">
            {activeTab === 'platform'
              ? 'E-Commerce SaaS Platform'
              : 'Everyday Essentials'}
          </span>
        </div>

        <nav aria-label="Primary Navigation" className="flex flex-wrap items-center gap-2">
          {activeTab === 'platform' ? (
            <a
              href="/admin"
              onClick={(e) => handleLinkClick(e, 'admin')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-slate-800"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Admin Login
            </a>
          ) : (
            <>
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, 'platform')}
                className={navLinkClass('platform')}
              >
                Platform
              </a>

              <a
                href="/?tab=catalog"
                onClick={(e) => handleLinkClick(e, 'catalog')}
                className={navLinkClass('catalog')}
              >
                Catalog View
              </a>

              <div className="inline-flex items-center gap-1.5">
                <a
                  href="/?tab=cart"
                  onClick={(e) => handleLinkClick(e, 'cart')}
                  className={navLinkClass('cart')}
                >
                  Cart
                </a>
                <span
                  aria-label="Cart item count"
                  className="inline-flex min-w-6 items-center justify-center rounded-full bg-blue-50 px-2 py-0.5 text-xs font-bold text-blue-700 ring-1 ring-blue-200"
                >
                  {cartCount}
                </span>
              </div>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};
