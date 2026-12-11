import React, { useState } from 'react';
import { ArrowLeft, Lock, ShieldAlert } from 'lucide-react';

interface AdminLoginViewProps {
  onLoginSuccess: () => void;
  onBackToStore: () => void;
}

export const AdminLoginView: React.FC<AdminLoginViewProps> = ({
  onLoginSuccess,
  onBackToStore,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      email.trim().toLowerCase() === 'admin@shopease.com' &&
      password === 'shopease123'
    ) {
      setError(null);
      onLoginSuccess();
    } else {
      setError('Invalid admin email or password.');
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-lg font-bold text-slate-900">
              ShopEase Admin Portal
            </h1>
            <p className="text-xs text-slate-500">
              Private staff dashboard for inventory &amp; sales overview
            </p>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700"
          >
            <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-login-email"
              className="block text-xs font-semibold text-slate-700"
            >
              Admin Email
            </label>
            <input
              id="admin-login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter admin email"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-login-password"
              className="block text-xs font-semibold text-slate-700"
            >
              Password
            </label>
            <input
              id="admin-login-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
          >
            Sign In to Admin
          </button>
        </form>

        <div className="mt-6 border-t border-slate-100 pt-4 text-center">
          <button
            type="button"
            onClick={onBackToStore}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Customer Storefront
          </button>
        </div>
      </div>

      <section
        aria-label="Admin Portal Capabilities"
        className="sr-only"
      >
        <h2 className="text-sm font-bold text-slate-900">
          Inside the Admin Dashboard
        </h2>
        <ul className="mt-2 space-y-1.5">
          <li>
            <strong>Sales Overview:</strong> Tracks Total Revenue, Orders Placed,
            Units Sold, Low Stock Alerts, Revenue by Category, and Recent
            Customer Orders (including Card, UPI, or Cash on Delivery payment
            status).
          </li>
          <li>
            <strong>Add Product Flow:</strong> Enter Name, Category, Product
            Image (preset, URL, or Upload Photo), Tagline, 3 Specs, Stock, and
            Price—or click <em>Load Sample Product</em>—and submit{' '}
            <em>Create Product</em> to publish live to the catalog.
          </li>
          <li>
            <strong>Inventory Control:</strong> Click <em>+1 Stock</em> to
            restock any item, <em>Delete</em> to remove a listing, or{' '}
            <em>Reset Store Data</em> to restore the 8 starter products.
          </li>
        </ul>
      </section>
    </div>
  );
};
