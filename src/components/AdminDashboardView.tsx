import React, { useState } from 'react';
import {
  AlertTriangle,
  DollarSign,
  LogOut,
  Package,
  RotateCcw,
  ShoppingBag,
  Store,
  TrendingUp,
  Upload,
} from 'lucide-react';
import { CATEGORIES, SAMPLE_ADMIN_PRESET } from '../data/products';
import type { Category, OrderRecord, Product } from '../types';
import { formatCurrency } from '../utils/storage';

interface AdminDashboardViewProps {
  products: Product[];
  orders: OrderRecord[];
  onIncrementStock: (productId: string) => void;
  onDeleteProduct: (productId: string) => void;
  onCreateProduct: (product: Product) => void;
  onResetDemo: () => void;
  onViewStorefront: () => void;
  onSignOut: () => void;
}

const IMAGE_PRESETS = [
  { label: 'Desk LED Lamp (Sample Photo)', value: '/images/desk-led-lamp.jpg' },
  { label: 'Classic Cotton Hoodie', value: '/images/classic-cotton-hoodie.jpg' },
  { label: 'Everyday Running Shoes', value: '/images/everyday-running-shoes.jpg' },
  { label: 'Wireless Earbuds Pro', value: '/images/wireless-earbuds-pro.jpg' },
  { label: 'Smart Fitness Watch', value: '/images/smart-fitness-watch.jpg' },
  { label: 'Insulated Steel Bottle', value: '/images/insulated-steel-bottle.jpg' },
  { label: 'Ceramic Mug Set', value: '/images/ceramic-mug-set.jpg' },
  { label: 'Travel Laptop Backpack', value: '/images/travel-laptop-backpack.jpg' },
  { label: 'Polarized Sunglasses', value: '/images/polarized-sunglasses.jpg' },
  { label: 'Default Store Icon', value: '/images/default-product.svg' },
];

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  products,
  orders,
  onIncrementStock,
  onDeleteProduct,
  onCreateProduct,
  onResetDemo,
  onViewStorefront,
  onSignOut,
}) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Category>('Electronics');
  const [tagline, setTagline] = useState('');
  const [specsText, setSpecsText] = useState('');
  const [stock, setStock] = useState('10');
  const [priceLabel, setPriceLabel] = useState('');
  const [image, setImage] = useState('/images/desk-led-lamp.jpg');
  const [feedback, setFeedback] = useState<string | null>(null);

  const totalRevenue = orders.reduce((sum, order) => sum + order.subtotal, 0);
  const totalOrders = orders.length;
  const unitsSold = orders.reduce(
    (sum, order) =>
      sum + order.items.reduce((itemSum, item) => itemSum + item.quantity, 0),
    0
  );
  const lowStockCount = products.filter((p) => p.stock <= 10).length;

  const categorySales = CATEGORIES.map((cat) => {
    const amount = orders.reduce((sum, order) => {
      return (
        sum +
        order.items
          .filter((item) => item.category === cat)
          .reduce((itemSum, item) => itemSum + item.lineTotal, 0)
      );
    }, 0);
    return { category: cat, amount };
  });
  const maxCategorySale = Math.max(1, ...categorySales.map((c) => c.amount));

  const handleLoadSample = () => {
    setName(SAMPLE_ADMIN_PRESET.name);
    setCategory(SAMPLE_ADMIN_PRESET.category);
    setTagline(SAMPLE_ADMIN_PRESET.tagline);
    setSpecsText(SAMPLE_ADMIN_PRESET.specsText);
    setStock(SAMPLE_ADMIN_PRESET.stock);
    setPriceLabel(SAMPLE_ADMIN_PRESET.priceLabel);
    setImage(SAMPLE_ADMIN_PRESET.image);
    setFeedback('Loaded sample product fields. Click Create Product to publish.');
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImage(reader.result);
        setFeedback(`Loaded custom image "${file.name}".`);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setFeedback('Please enter a product name.');
      return;
    }

    const rawSpecs = specsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const normalizedSpecs: [string, string, string] = [
      rawSpecs[0] || 'Standard everyday edition',
      rawSpecs[1] || 'Quality tested material',
      rawSpecs[2] || 'Ready for immediate dispatch',
    ];

    const parsedStock = Math.max(0, Number.parseInt(stock, 10) || 0);
    const trimmedPrice = priceLabel.trim();
    const formattedPrice = trimmedPrice
      ? trimmedPrice.startsWith('₹')
        ? trimmedPrice
        : `₹${trimmedPrice}`
      : '₹999';

    const slugBase = trimmedName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const uniqueId = `${slugBase || 'item'}-${Date.now().toString(36).slice(-4)}`;

    const newProduct: Product = {
      id: uniqueId,
      name: trimmedName,
      category,
      tagline: tagline.trim() || 'Everyday quality item ready to ship.',
      specs: normalizedSpecs,
      stock: parsedStock,
      shipping: 'Free 2–3 day standard shipping',
      returns: '30-day returns · 1-year warranty',
      priceLabel: formattedPrice,
      image: image.trim() || '/images/default-product.svg',
    };

    onCreateProduct(newProduct);
    setName('');
    setTagline('');
    setSpecsText('');
    setStock('10');
    setPriceLabel('');
    setImage('/images/desk-led-lamp.jpg');
    setFeedback(`Published "${newProduct.name}" to the live customer catalog.`);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-900 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <span className="text-base font-bold tracking-tight">
                ShopEase Admin Workspace
              </span>
              <span className="ml-2 rounded-full bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-slate-300">
                Sales &amp; Inventory
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onViewStorefront}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-100 hover:bg-slate-700"
            >
              <Store className="h-3.5 w-3.5" aria-hidden="true" />
              View Customer Storefront
            </button>

            <button
              type="button"
              onClick={onResetDemo}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-100 hover:bg-slate-700"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Store Data
            </button>

            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Sign Out Admin
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        <section aria-label="Sales Overview" className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Total Revenue</span>
                <DollarSign className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              </div>
              <div className="mt-2 text-2xl font-bold text-slate-900">
                {formatCurrency(totalRevenue)}
              </div>
              <div className="mt-1 text-xs text-emerald-700">
                Live total from {totalOrders} customer orders
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Orders Placed</span>
                <TrendingUp className="h-4 w-4 text-blue-600" aria-hidden="true" />
              </div>
              <div className="mt-2 text-2xl font-bold text-slate-900">
                {totalOrders}
              </div>
              <div className="mt-1 text-xs text-slate-500">
                Avg order{' '}
                {totalOrders > 0
                  ? formatCurrency(totalRevenue / totalOrders)
                  : '₹0'}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Units Sold</span>
                <Package className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              </div>
              <div className="mt-2 text-2xl font-bold text-slate-900">
                {unitsSold}
              </div>
              <div className="mt-1 text-xs text-slate-500">
                Across {products.length} active catalog items
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Low Stock Alerts</span>
                <AlertTriangle className="h-4 w-4 text-amber-600" aria-hidden="true" />
              </div>
              <div className="mt-2 text-2xl font-bold text-slate-900">
                {lowStockCount}
              </div>
              <div className="mt-1 text-xs text-slate-500">
                Items with 10 or fewer units remaining
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-2">
              <h2 className="text-base font-bold text-slate-900">
                Recent Customer Orders
              </h2>
              <table className="mt-3 w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-3 font-semibold">Order ID</th>
                    <th className="py-2 pr-3 font-semibold">Customer</th>
                    <th className="py-2 pr-3 font-semibold">Items</th>
                    <th className="py-2 pr-3 font-semibold">Payment</th>
                    <th className="py-2 pr-3 font-semibold">Total</th>
                    <th className="py-2 pr-3 font-semibold">Status</th>
                    <th className="py-2 font-semibold">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders.map((order) => (
                    <tr key={order.orderId}>
                      <td className="py-2.5 pr-3 font-bold text-blue-700">
                        {order.orderId}
                      </td>
                      <td className="py-2.5 pr-3 font-medium text-slate-900">
                        {order.customerName}
                      </td>
                      <td className="py-2.5 pr-3 text-slate-600">
                        {order.items
                          .map((item) => `${item.quantity}x ${item.name}`)
                          .join(', ')}
                      </td>
                      <td className="py-2.5 pr-3 text-slate-600">
                        {order.paymentSummary || 'Card •••• 4242'}
                      </td>
                      <td className="py-2.5 pr-3 font-bold text-slate-900">
                        {order.subtotalLabel}
                      </td>
                      <td className="py-2.5 pr-3">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                            order.status === 'Delivered'
                              ? 'bg-emerald-50 text-emerald-700'
                              : order.status === 'Shipped'
                                ? 'bg-blue-50 text-blue-700'
                                : 'bg-amber-50 text-amber-800'
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="py-2.5 text-slate-500">{order.placedAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <h2 className="text-base font-bold text-slate-900">
                Revenue by Category
              </h2>
              <div className="mt-4 space-y-3">
                {categorySales.map(({ category: cat, amount }) => {
                  const pct = Math.round((amount / maxCategorySale) * 100);
                  return (
                    <div key={cat} className="space-y-1 text-xs">
                      <div className="flex justify-between font-medium text-slate-700">
                        <span>{cat}</span>
                        <span className="font-bold text-slate-900">
                          {formatCurrency(amount)}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-blue-600"
                          style={{ width: `${Math.max(4, pct)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section
          aria-label="Inventory and Product Publishing"
          className="grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-2">
            <h2 className="text-base font-bold text-slate-900">
              Catalog Inventory ({products.length} products)
            </h2>
            <table className="mt-3 w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-3 font-semibold">Product</th>
                  <th className="py-2 pr-3 font-semibold">Category</th>
                  <th className="py-2 pr-3 font-semibold">Price</th>
                  <th className="py-2 pr-3 font-semibold">Stock</th>
                  <th className="py-2 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products.map((product) => (
                  <tr key={product.id}>
                    <td className="py-2.5 pr-3">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={product.image}
                          alt={product.name}
                          onError={(e) => {
                            e.currentTarget.src = '/images/default-product.svg';
                          }}
                          className="h-10 w-10 shrink-0 rounded-md border border-slate-100 bg-slate-100 object-cover"
                        />
                        <span className="font-semibold text-slate-900">
                          {product.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-2.5 pr-3 text-slate-600">{product.category}</td>
                    <td className="py-2.5 pr-3 font-semibold text-slate-800">
                      {product.priceLabel}
                    </td>
                    <td className="py-2.5 pr-3">
                      <span
                        className={`rounded-full px-2 py-0.5 font-semibold ${
                          product.stock <= 10
                            ? 'bg-amber-50 text-amber-800'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {product.stock}
                      </span>
                    </td>
                    <td className="py-2.5">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => onIncrementStock(product.id)}
                          className="rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                        >
                          {`+1 Stock ${product.name}`}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteProduct(product.id)}
                          className="rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                        >
                          {`Delete ${product.name}`}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900">Add Product</h2>
              <button
                type="button"
                onClick={handleLoadSample}
                className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                Load Sample Product
              </button>
            </div>

            {feedback && (
              <p
                role="status"
                className="mt-3 rounded-lg bg-blue-50 px-3 py-2 text-xs font-medium text-blue-800"
              >
                {feedback}
              </p>
            )}

            <form onSubmit={handleSubmit} className="mt-4 space-y-3 text-xs">
              <div>
                <label htmlFor="admin-name" className="block font-semibold text-slate-700">
                  Name
                </label>
                <input
                  id="admin-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Desk LED Lamp"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="admin-category" className="block font-semibold text-slate-700">
                  Category
                </label>
                <select
                  id="admin-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Category)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="admin-image-preset" className="font-semibold text-slate-700">
                    Product Image (URL or Upload)
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100">
                    <Upload className="h-3 w-3" aria-hidden="true" />
                    Upload Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileChange}
                      className="sr-only"
                    />
                  </label>
                </div>

                <div className="flex items-center gap-2.5">
                  <img
                    src={image || '/images/default-product.svg'}
                    alt="Selected product preview"
                    onError={(e) => {
                      e.currentTarget.src = '/images/default-product.svg';
                    }}
                    className="h-14 w-14 shrink-0 rounded-lg border border-slate-200 bg-white object-cover"
                  />
                  <div className="flex-1 space-y-1.5">
                    <select
                      id="admin-image-preset"
                      value={
                        IMAGE_PRESETS.some((p) => p.value === image) ? image : ''
                      }
                      onChange={(e) => {
                        if (e.target.value) setImage(e.target.value);
                      }}
                      className="w-full rounded-md border border-slate-300 bg-white px-2 py-1 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
                    >
                      <option value="">Custom Internet URL / Uploaded Photo</option>
                      {IMAGE_PRESETS.map((preset) => (
                        <option key={preset.value} value={preset.value}>
                          {preset.label}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      aria-label="Custom image URL"
                      value={image}
                      onChange={(e) => setImage(e.target.value)}
                      placeholder="https://... image URL from internet"
                      className="w-full rounded-md border border-slate-300 bg-white px-2 py-1 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="admin-tagline" className="block font-semibold text-slate-700">
                  Tagline
                </label>
                <input
                  id="admin-tagline"
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="1 short sentence"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="admin-specs" className="block font-semibold text-slate-700">
                  Specs (comma-separated, 3 items)
                </label>
                <input
                  id="admin-specs"
                  type="text"
                  value={specsText}
                  onChange={(e) => setSpecsText(e.target.value)}
                  placeholder="Spec 1, Spec 2, Spec 3"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="admin-stock" className="block font-semibold text-slate-700">
                    Stock
                  </label>
                  <input
                    id="admin-stock"
                    type="number"
                    min={0}
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="admin-price" className="block font-semibold text-slate-700">
                    Price
                  </label>
                  <input
                    id="admin-price"
                    type="text"
                    value={priceLabel}
                    onChange={(e) => setPriceLabel(e.target.value)}
                    placeholder="₹1,399"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Create Product
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
};
