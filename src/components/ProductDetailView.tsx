import React from 'react';
import { ArrowLeft, ShieldCheck, Truck } from 'lucide-react';
import type { Product } from '../types';

interface ProductDetailViewProps {
  product: Product;
  onAddToCart: (productId: string) => void;
  onClose: () => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  onAddToCart,
  onClose,
}) => {
  const outOfStock = product.stock <= 0;

  return (
    <section aria-label="Product Details" className="space-y-5">
      <div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:bg-slate-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Close Details
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:grid-cols-2 lg:p-8">
        <div className="aspect-square overflow-hidden rounded-xl border border-slate-100 bg-slate-100">
          <img
            src={product.image}
            alt={product.name}
            onError={(e) => {
              e.currentTarget.src = '/images/default-product.svg';
            }}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-md border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                {product.category}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  outOfStock
                    ? 'bg-rose-50 text-rose-700'
                    : 'bg-emerald-50 text-emerald-700'
                }`}
              >
                {outOfStock ? 'Out of stock' : `${product.stock} units in stock`}
              </span>
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                {product.name}
              </h1>
              <div className="mt-2 text-2xl font-bold text-blue-600">
                {product.priceLabel}
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-600">
              {product.tagline}
            </p>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h2 className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                Specifications &amp; Highlights
              </h2>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-800">
                {product.specs.map((spec, idx) => (
                  <li key={idx} className="flex items-center gap-2.5">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-blue-600"
                      aria-hidden="true"
                    />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 p-3.5">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold text-slate-500">Shipping</div>
                  <div className="mt-0.5 text-xs font-medium text-slate-800">
                    {product.shipping}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 p-3.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold text-slate-500">
                    Returns &amp; Warranty
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-slate-800">
                    {product.returns}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              disabled={outOfStock}
              onClick={() => onAddToCart(product.id)}
              className="flex-1 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {`Add ${product.name}`}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
