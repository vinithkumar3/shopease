import React from 'react';

export const StoreGuideFaq: React.FC = () => {
  return (
    <section
      aria-label="Store Guide and FAQ"
      className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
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
            Qualifying orders over ₹999 ship free in 2–3 business days with live
            tracking updates sent straight to your receipt email.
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
  );
};
