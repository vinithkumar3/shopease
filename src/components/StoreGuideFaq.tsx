import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { TabView } from '../types';

interface StoreGuideFaqProps {
  onExplorePlatform: (tab: TabView) => void;
}

export const StoreGuideFaq: React.FC<StoreGuideFaqProps> = ({
  onExplorePlatform,
}) => {
  return (
    <div className="mt-10 space-y-6">
      <section
        aria-label="Store Guide and FAQ"
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900">
            Customer Guide &amp; FAQ
          </h2>
          <span className="text-xs text-slate-500">
            Shopping Flow, Delivery, Returns &amp; Bulk Orders
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-5 text-xs leading-relaxed text-slate-600 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-semibold text-slate-900">
              How to Browse &amp; Order
            </h3>
            <p className="mt-1">
              Browse by category (All, Fashion, Electronics, Home &amp; Kitchen,
              Accessories), toggle In Stock Only, or use search. Click Inspect on
              any product card for full specs, click Add to put items in your
              bag, then open Cart to choose Card, UPI, or Cash on Delivery and
              click Place Order for an instant Order ID.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">
              Fast Dispatch &amp; Delivery
            </h3>
            <p className="mt-1">
              All in-stock items ship within 24 hours from our regional hubs.
              Qualifying orders over ₹999 ship free in 2–3 business days with
              live tracking updates sent straight to your receipt email.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">
              30-Day Free Returns &amp; Warranty
            </h3>
            <p className="mt-1">
              Try your gear risk-free. Unused items in original packaging qualify
              for free 30-day returns and full refunds, backed by the hardware,
              seam, or frame warranty shown on each product card.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">
              Bulk &amp; Corporate Custom Orders
            </h3>
            <p className="mt-1">
              Outfitting a team or event with 25+ units across Electronics,
              Drinkware, Apparel, or Travel Packs? Volume tiered pricing, custom
              branding, and split-address fulfillment are available on request.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-label="Build Your Own Storefront CTA"
        className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 via-white to-indigo-50 p-6 shadow-xs sm:flex-row sm:items-center"
      >
        <div className="space-y-1">
          <h2 className="text-base font-bold text-slate-900">
            Do you want to add your own products and launch a store like this?
          </h2>
          <p className="text-xs text-slate-600">
            Explore the ShopEase platform page to see how merchants publish
            custom products, manage stock, and track orders.
          </p>
        </div>

        <a
          href="/platform"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            onExplorePlatform('platform');
          }}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Explore Platform
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </section>
    </div>
  );
};
