import React from 'react';
import { Search, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import type { Category, FilterCategory, Product } from '../types';

interface CatalogViewProps {
  products: Product[];
  selectedCategory: FilterCategory;
  inStockOnly: boolean;
  searchQuery: string;
  onSelectCategory: (category: FilterCategory) => void;
  onToggleInStockOnly: () => void;
  onSearchChange: (value: string) => void;
  onInspectProduct: (productId: string) => void;
  onAddToCart: (productId: string) => void;
}

const FILTER_OPTIONS: FilterCategory[] = ['All', ...CATEGORIES];

const CATEGORY_BADGE_CLASS: Record<Category, string> = {
  Fashion: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Electronics: 'bg-sky-50 text-sky-700 border-sky-200',
  'Home & Kitchen': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Accessories: 'bg-amber-50 text-amber-800 border-amber-200',
};

export const CatalogView: React.FC<CatalogViewProps> = ({
  products,
  selectedCategory,
  inStockOnly,
  searchQuery,
  onSelectCategory,
  onToggleInStockOnly,
  onSearchChange,
  onInspectProduct,
  onAddToCart,
}) => {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    if (selectedCategory !== 'All' && product.category !== selectedCategory) {
      return false;
    }
    if (inStockOnly && product.stock <= 0) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = `${product.name} ${product.category} ${product.tagline} ${product.specs.join(' ')}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    }
    return true;
  });

  return (
    <section aria-label="Product Catalog" className="space-y-6">
      <div className="overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-r from-slate-900 via-blue-950 to-blue-900 px-6 py-6 text-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-blue-100">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Curated Daily Gear
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Everyday Essentials, Built to Last
            </h1>
            <p className="text-sm text-blue-100/90">
              Shop Electronics, Fashion, Home &amp; Kitchen, and Accessories with free 2-day shipping options and 30-day returns.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3 text-xs font-medium text-blue-100">
            <span className="rounded-lg bg-white/10 px-3 py-2">
              {filteredProducts.length} of {products.length} items shown
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Category Filters">
          {FILTER_OPTIONS.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                aria-pressed={active}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {category}
              </button>
            );
          })}

          <button
            type="button"
            onClick={onToggleInStockOnly}
            aria-pressed={inStockOnly}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              inStockOnly
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            In Stock Only
          </button>
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
            className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm font-medium text-slate-700">
            No products match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('All');
              if (inStockOnly) onToggleInStockOnly();
              onSearchChange('');
            }}
            className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            All
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => {
            const outOfStock = product.stock <= 0;
            return (
              <article
                key={product.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      onError={(e) => {
                        e.currentTarget.src = '/images/default-product.svg';
                      }}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span
                      className={`absolute top-3 left-3 rounded-md border px-2 py-0.5 text-[11px] font-semibold backdrop-blur-xs ${
                        CATEGORY_BADGE_CLASS[product.category]
                      }`}
                    >
                      {product.category}
                    </span>
                    <span
                      className={`absolute top-3 right-3 rounded-full px-2 py-0.5 text-[11px] font-semibold shadow-2xs ${
                        outOfStock
                          ? 'bg-rose-600 text-white'
                          : 'bg-white/95 text-emerald-700'
                      }`}
                    >
                      {outOfStock ? 'Out of stock' : `${product.stock} left`}
                    </span>
                  </div>

                  <div className="space-y-2 p-4 pb-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <h2 className="text-base font-bold text-slate-900">
                        {product.name}
                      </h2>
                      <span className="shrink-0 text-base font-bold text-blue-600">
                        {product.priceLabel}
                      </span>
                    </div>

                    <p className="text-xs leading-relaxed text-slate-600">
                      {product.tagline}
                    </p>

                    <ul className="space-y-1 text-xs text-slate-700">
                      {product.specs.map((spec, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-blue-600" aria-hidden="true">•</span>
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="border-t border-slate-100 pt-2 text-[11px] text-slate-500">
                      {product.shipping} · {product.returns}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2 p-4 pt-2">
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product.id)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                  >
                    {`Inspect ${product.name}`}
                  </button>
                  <button
                    type="button"
                    disabled={outOfStock}
                    onClick={() => onAddToCart(product.id)}
                    className="w-full rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                  >
                    {`Add ${product.name}`}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
