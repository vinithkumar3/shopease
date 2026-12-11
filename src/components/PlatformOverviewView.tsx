import React from 'react';
import {
  BarChart3,
  CheckCircle2,
  Layers,
  PlusCircle,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
} from 'lucide-react';
import type { Product, TabView } from '../types';
import { getBookDemoUrl } from '../utils/urlState';

interface PlatformOverviewViewProps {
  products: Product[];
  onNavigateTab: (tab: TabView) => void;
  onInspectProduct: (productId: string) => void;
}

export const PlatformOverviewView: React.FC<PlatformOverviewViewProps> = ({
  products,
  onNavigateTab,
  onInspectProduct,
}) => {
  const sampleProducts = products.slice(0, 4);

  return (
    <section aria-label="ShopEase E-Commerce Platform Overview" className="space-y-8">
      <div className="overflow-hidden rounded-2xl border border-blue-200 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 p-7 text-white shadow-sm sm:p-10">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-200 ring-1 ring-blue-400/30">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            E-Commerce Platform for Sale &amp; Live Customization
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Launch Your Own Modern Online Store with ShopEase
          </h1>

          <p className="text-sm leading-relaxed text-blue-100 sm:text-base">
            ShopEase is a complete, ready-to-launch e-commerce storefront and
            management platform available for sale. Explore the live catalog of{' '}
            {products.length} sample products, test the customer cart and
            checkout flow, or sign in to the private Admin Workspace to add your
            own products with images and monitor real-time sales.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigateTab('catalog')}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              Explore Live Storefront
            </button>

            <a
              href={getBookDemoUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-blue-300/40 bg-blue-900/40 px-5 py-2.5 text-sm font-semibold text-blue-100 transition-colors hover:bg-blue-800/60"
            >
              Book Live Demo
            </a>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Sample Storefront Products Included
            </h2>
            <p className="text-xs text-slate-600">
              Preview sample items from the live catalog or add your own products in Admin.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('catalog')}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Browse All {products.length} Products
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {sampleProducts.map((product) => (
            <div
              key={product.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
            >
              <div>
                <div className="aspect-square w-full overflow-hidden bg-slate-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    onError={(e) => {
                      e.currentTarget.src = '/images/default-product.svg';
                    }}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-3.5">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-blue-700">
                      {product.category}
                    </span>
                    <span className="font-bold text-slate-900">
                      {product.priceLabel}
                    </span>
                  </div>
                  <h3 className="mt-1 text-sm font-bold text-slate-900">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">{product.tagline}</p>
                </div>
              </div>
              <div className="p-3.5 pt-0">
                <button
                  type="button"
                  onClick={() => onInspectProduct(product.id)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                >
                  {`Inspect ${product.name}`}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-base font-bold text-slate-900">
            1. Customer Storefront
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            Clean product cards with studio product photos, category filters
            (Fashion, Electronics, Home &amp; Kitchen, Accessories), stock
            badges, keyword search, and dedicated product detail pages.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <ShoppingCart className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-base font-bold text-slate-900">
            2. Instant Cart &amp; Checkout
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            Shoppers add items in one click, adjust quantities, choose Card,
            UPI, or Cash on Delivery, and place orders that generate an Order
            ID and automatically deduct live inventory.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <PlusCircle className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-base font-bold text-slate-900">
            3. Add Your Own Products
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            Merchants can publish new products directly from the Admin
            Dashboard—uploading product photos or pasting internet image URLs,
            setting specs, pricing, and stock levels in seconds.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <BarChart3 className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-base font-bold text-slate-900">
            4. Live Sales Analytics
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            Protected behind a separate Admin Login screen, staff can track
            total revenue, order volume, category performance, low-stock alerts,
            and incoming customer orders in real time.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:grid-cols-2">
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">
            Why Businesses Choose This Platform
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>
                <strong>Fast storefront experience:</strong> Instant rendering
                with responsive mobile and desktop layouts across all devices.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>
                <strong>Clean role separation:</strong> Customers only see the
                shopping experience; admin tools stay hidden behind Admin Login.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>
                <strong>Easy catalog customization:</strong> Swap in your own
                brand colors, categories, product photography, and pricing.
              </span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-5">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Ready to Own or Customize ShopEase?
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Book a live walkthrough to discuss custom branding, payment
              gateway integration, multi-warehouse inventory, or bulk corporate
              storefront licensing.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigateTab('catalog')}
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
            >
              Browse Sample Store
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('cart')}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Open Cart View
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
