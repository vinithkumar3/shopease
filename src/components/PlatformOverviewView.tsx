import React, { useState } from 'react';
import {
  BarChart3,
  Check,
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

interface SaasPlan {
  id: 'starter' | 'growth' | 'enterprise';
  name: string;
  monthlyPrice: string;
  annualPrice: string;
  platformFee: string;
  summary: string;
  limits: string;
  features: string[];
  highlighted?: boolean;
  ctaLabel: string;
}

const SAAS_PLANS: SaasPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: '₹1,499/mo',
    annualPrice: '₹1,199/mo',
    platformFee: '2% platform fee per online order',
    summary: 'For solo sellers and new D2C brands launching fast.',
    limits: 'Up to 100 products · 1 Admin user',
    features: [
      'Responsive storefront & category filters',
      'Cart with Card, UPI & Cash on Delivery',
      '0% fee on Cash on Delivery orders',
      'Standard email support',
    ],
    ctaLabel: 'Select Starter Plan',
  },
  {
    id: 'growth',
    name: 'Growth',
    monthlyPrice: '₹3,999/mo',
    annualPrice: '₹3,199/mo',
    platformFee: '0.5% platform fee per online order',
    summary: 'For scaling retail brands needing analytics & team access.',
    limits: 'Up to 2,500 products · 5 Admin users',
    features: [
      'Everything in Starter + custom domain',
      'Live revenue & category sales analytics',
      'Low-stock alerts & instant restock controls',
      'Priority WhatsApp & email onboarding',
    ],
    highlighted: true,
    ctaLabel: 'Select Growth Plan',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    monthlyPrice: '₹9,999/mo',
    annualPrice: '₹7,999/mo',
    platformFee: '0% platform fee (flat SaaS license)',
    summary: 'For high-volume merchants & B2B/corporate storefronts.',
    limits: 'Unlimited products · Unlimited Admin users',
    features: [
      'Zero transaction or platform commission',
      'Multi-warehouse stock & bulk order portal',
      'Custom branding, API webhooks & ERP sync',
      'Dedicated account manager & 99.9% SLA',
    ],
    ctaLabel: 'Select Enterprise Plan',
  },
];

export const PlatformOverviewView: React.FC<PlatformOverviewViewProps> = ({
  products,
  onNavigateTab,
  onInspectProduct,
}) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [selectedPlanId, setSelectedPlanId] = useState<SaasPlan['id']>('growth');

  const sampleProducts = products.slice(0, 4);
  const selectedPlan =
    SAAS_PLANS.find((plan) => plan.id === selectedPlanId) ?? SAAS_PLANS[1];

  return (
    <section aria-label="ShopEase SaaS E-Commerce Platform" className="space-y-8">
      <div className="overflow-hidden rounded-2xl border border-blue-200 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 p-7 text-white shadow-sm sm:p-10">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-200 ring-1 ring-blue-400/30">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            ShopEase SaaS Commerce Platform
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            All-in-One E-Commerce SaaS Platform for Growing Brands
          </h1>

          <p className="text-sm leading-relaxed text-blue-100 sm:text-base">
            Launch your branded online store in minutes with zero setup fee.
            ShopEase includes a high-speed storefront, Card/UPI/COD checkout,
            custom product publishing, and a private Admin portal for live
            revenue and inventory control—starting at ₹1,499/month.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="/?tab=catalog"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                onNavigateTab('catalog');
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              Explore Live Storefront
            </a>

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

      <section aria-label="SaaS Pricing and Platform Fees" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Transparent SaaS Plans &amp; Platform Fees
            </h2>
            <p className="text-xs text-slate-600">
              ₹0 setup fee · Upgrade, downgrade, or cancel anytime · Includes storefront hosting &amp; SSL
            </p>
          </div>

          <div
            role="group"
            aria-label="Billing Cycle Toggle"
            className="inline-flex rounded-lg border border-slate-200 bg-white p-1 text-xs font-semibold shadow-2xs"
          >
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              aria-pressed={billingCycle === 'monthly'}
              className={`rounded-md px-3 py-1.5 transition-colors ${
                billingCycle === 'monthly'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('annual')}
              aria-pressed={billingCycle === 'annual'}
              className={`rounded-md px-3 py-1.5 transition-colors ${
                billingCycle === 'annual'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Annual Billing (Save 20%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {SAAS_PLANS.map((plan) => {
            const isSelected = selectedPlanId === plan.id;
            const displayedPrice =
              billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice;

            return (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-xs transition-all ${
                  isSelected
                    ? 'border-blue-600 ring-2 ring-blue-100'
                    : plan.highlighted
                      ? 'border-blue-200'
                      : 'border-slate-200'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
                    {plan.highlighted && (
                      <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="text-2xl font-bold text-slate-900">
                      {displayedPrice}
                    </div>
                    <div className="mt-1 inline-block rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                      {plan.platformFee}
                    </div>
                  </div>

                  <p className="text-xs text-slate-600">{plan.summary}</p>
                  <p className="text-xs font-semibold text-slate-800">{plan.limits}</p>

                  <ul className="space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-700">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`mt-5 w-full rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {plan.ctaLabel}
                </button>
              </div>
            );
          })}
        </div>

        <div
          role="status"
          className="flex flex-col justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs text-blue-950 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
              aria-hidden="true"
            />
            <div>
              <span className="font-bold">
                Selected Plan: {selectedPlan.name} (
                {billingCycle === 'annual'
                  ? selectedPlan.annualPrice
                  : selectedPlan.monthlyPrice}
                )
              </span>{' '}
              — {selectedPlan.platformFee} · {selectedPlan.limits}.
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigateTab('catalog')}
            className="shrink-0 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            Preview Storefront
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Layers className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="mt-3 text-sm font-bold text-slate-900">
            1. Launch Storefront
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Ready-made product grid with category filters, search, stock badges,
            and full product detail pages.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="mt-3 text-sm font-bold text-slate-900">
            2. Accept Card, UPI &amp; COD
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Built-in cart and checkout supporting Cards, UPI IDs, and Cash on
            Delivery with instant Order IDs.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <PlusCircle className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="mt-3 text-sm font-bold text-slate-900">
            3. Add Custom Products
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Merchants upload product photos or paste image URLs, set ₹ pricing,
            specs, and stock in seconds.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <BarChart3 className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="mt-3 text-sm font-bold text-slate-900">
            4. Live Revenue Tracking
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Separate Admin portal tracks total revenue, category sales, order
            status, and inventory restocks.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Sample Storefront Products Included
            </h2>
            <p className="text-xs text-slate-600">
              Every SaaS workspace comes pre-loaded with sample items you can customize or replace.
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

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="text-base font-bold text-slate-900">
          Platform Fee &amp; SaaS Licensing FAQ
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-4 text-xs leading-relaxed text-slate-600 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-semibold text-slate-900">
              Customer Buy Flow
            </h3>
            <p className="mt-1">
              Open Catalog View, filter by category or search, click Inspect for
              specs, click Add to bag, open Cart, enter Name, Email, and Address,
              pick Card, UPI Pay, or Cash (COD), and click Place Order.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">
              Admin Product Add &amp; Sales Flow
            </h3>
            <p className="mt-1">
              Merchants use the private /admin portal (email admin@shopease.com)
              to view Total Revenue, Orders Placed, Category Sales, and Customer
              Orders, restock with +1 Stock, delete items, or publish products
              using Name, Category, Image URL/Upload Photo, Tagline, Specs,
              Stock, and Price via Create Product.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">
              How do platform fees work?
            </h3>
            <p className="mt-1">
              Starter charges 2% per online order (0% on COD), Growth lowers the
              fee to 0.5%, and Enterprise charges 0% platform fee with a flat
              monthly subscription and ₹0 setup fee.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">
              How can I book a live demo?
            </h3>
            <p className="mt-1">
              Click Book Live Demo at the top of this page to schedule a custom
              walkthrough for your product catalog, domain, and payment setup.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
