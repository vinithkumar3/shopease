import React, { useState } from 'react';
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  CreditCard,
  Lock,
  ShoppingCart,
  Smartphone,
} from 'lucide-react';
import type { CartItem, OrderRecord, PaymentMethod, Product } from '../types';
import { formatCurrency, parsePrice } from '../utils/storage';

interface CartViewProps {
  cart: CartItem[];
  products: Product[];
  lastOrder: OrderRecord | null;
  onIncrease: (productId: string) => void;
  onDecrease: (productId: string) => void;
  onRemove: (productId: string) => void;
  onPlaceOrder: (details: {
    customerName: string;
    customerEmail: string;
    shippingAddress: string;
    paymentSummary: string;
  }) => void;
  onGoToCatalog: () => void;
}

export const CartView: React.FC<CartViewProps> = ({
  cart,
  products,
  lastOrder,
  onIncrease,
  onDecrease,
  onRemove,
  onPlaceOrder,
  onGoToCatalog,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [upiId, setUpiId] = useState('');

  const productMap = new Map(products.map((p) => [p.id, p]));

  const detailedItems = cart
    .map((item) => {
      const product = productMap.get(item.productId);
      if (!product) return null;
      const unitPrice = parsePrice(product.priceLabel);
      return {
        product,
        quantity: item.quantity,
        lineTotal: unitPrice * item.quantity,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = detailedItems.reduce((sum, item) => sum + item.lineTotal, 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digitsOnly = cardNumber.replace(/\D/g, '');
    const last4 = digitsOnly.slice(-4) || '4242';

    const paymentSummary =
      paymentMethod === 'card'
        ? `Card •••• ${last4} (Paid)`
        : paymentMethod === 'upi'
          ? `UPI ${upiId.trim()} (Paid)`
          : 'Cash on Delivery (Pay on arrival)';

    onPlaceOrder({
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      shippingAddress: shippingAddress.trim(),
      paymentSummary,
    });
  };

  return (
    <section aria-label="Shopping Cart" className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Your Shopping Cart</h1>
          <p className="text-sm text-slate-600">
            Review items, choose a payment method, and place your order.
          </p>
        </div>
        <button
          type="button"
          onClick={onGoToCatalog}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Catalog
        </button>
      </div>

      {lastOrder && (
        <div
          role="status"
          className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900 shadow-xs"
        >
          <div className="flex items-center gap-2 text-lg font-bold">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
            <span>Order Confirmed — {lastOrder.orderId}</span>
          </div>
          <p className="mt-1 text-sm text-emerald-800">
            {lastOrder.customerName} ({lastOrder.customerEmail}) ·{' '}
            {lastOrder.shippingAddress}
          </p>
          <p className="mt-0.5 text-xs font-semibold text-emerald-900">
            Payment: {lastOrder.paymentSummary} · Placed {lastOrder.placedAt} ·
            Total {lastOrder.subtotalLabel}
          </p>
          <ul className="mt-3 space-y-1 text-xs font-medium text-emerald-800">
            {lastOrder.items.map((item, idx) => (
              <li key={idx}>
                {item.quantity}x {item.name} ({item.priceLabel} each)
              </li>
            ))}
          </ul>
        </div>
      )}

      {detailedItems.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-xs">
          <ShoppingCart className="mx-auto h-10 w-10 text-slate-400" aria-hidden="true" />
          <h2 className="mt-3 text-base font-bold text-slate-900">
            Your cart is currently empty
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Explore our catalog and add items to proceed to checkout.
          </p>
          <button
            type="button"
            onClick={onGoToCatalog}
            className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Browse Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-3 lg:col-span-2">
            {detailedItems.map(({ product, quantity, lineTotal }) => (
              <div
                key={product.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    onError={(e) => {
                      e.currentTarget.src = '/images/default-product.svg';
                    }}
                    className="h-16 w-16 shrink-0 rounded-lg border border-slate-100 bg-slate-100 object-cover"
                  />
                  <div>
                    <span className="text-xs font-semibold text-blue-700">
                      {product.category}
                    </span>
                    <h2 className="text-base font-bold text-slate-900">
                      {product.name}
                    </h2>
                    <p className="text-xs text-slate-600">
                      {product.priceLabel} each · {product.stock} in stock
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onDecrease(product.id)}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                  >
                    {`Decrease ${product.name}`}
                  </button>
                  <span className="min-w-8 text-center text-sm font-bold text-slate-900">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    disabled={quantity >= product.stock}
                    onClick={() => onIncrease(product.id)}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {`Increase ${product.name}`}
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemove(product.id)}
                    className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                  >
                    {`Remove ${product.name}`}
                  </button>
                  <span className="ml-2 text-sm font-bold text-slate-900">
                    {formatCurrency(lineTotal)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h2 className="text-base font-bold text-slate-900">
              Shipping &amp; Payment
            </h2>

            <form onSubmit={handleCheckoutSubmit} className="mt-4 space-y-4">
              <div className="space-y-2.5 text-xs">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block font-semibold text-slate-700"
                  >
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter full name"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block font-semibold text-slate-700"
                  >
                    Receipt Email
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block font-semibold text-slate-700"
                  >
                    Delivery Address
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="House/Flat, Street, City, PIN"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2.5 border-t border-slate-100 pt-3">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>Payment Method</span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    Encrypted Checkout
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-1.5 text-[11px]" role="group" aria-label="Payment Methods">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    aria-pressed={paymentMethod === 'card'}
                    className={`flex flex-col items-center gap-1 rounded-lg border px-2 py-2 font-semibold transition-colors ${
                      paymentMethod === 'card'
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <CreditCard className="h-4 w-4" aria-hidden="true" />
                    Card
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    aria-pressed={paymentMethod === 'upi'}
                    className={`flex flex-col items-center gap-1 rounded-lg border px-2 py-2 font-semibold transition-colors ${
                      paymentMethod === 'upi'
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Smartphone className="h-4 w-4" aria-hidden="true" />
                    UPI Pay
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    aria-pressed={paymentMethod === 'cod'}
                    className={`flex flex-col items-center gap-1 rounded-lg border px-2 py-2 font-semibold transition-colors ${
                      paymentMethod === 'cod'
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Banknote className="h-4 w-4" aria-hidden="true" />
                    Cash (COD)
                  </button>
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                    <div>
                      <label htmlFor="card-number" className="block font-semibold text-slate-700">
                        Card Number
                      </label>
                      <input
                        id="card-number"
                        type="text"
                        required
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="1234 5678 9012 3456"
                        className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label htmlFor="card-expiry" className="block font-semibold text-slate-700">
                          Expiry
                        </label>
                        <input
                          id="card-expiry"
                          type="text"
                          required
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="MM/YY"
                          className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="card-cvv" className="block font-semibold text-slate-700">
                          CVV
                        </label>
                        <input
                          id="card-cvv"
                          type="password"
                          required
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          placeholder="CVV"
                          className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'upi' && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                    <label htmlFor="upi-id" className="block font-semibold text-slate-700">
                      UPI ID
                    </label>
                    <input
                      id="upi-id"
                      type="text"
                      required
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="name@bank"
                      className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                )}

                {paymentMethod === 'cod' && (
                  <p className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
                    Pay with cash or tap-to-pay upon doorstep delivery.
                  </p>
                )}
              </div>

              <div className="space-y-2 border-y border-slate-100 py-3 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-900">
                    {formatCurrency(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Shipping</span>
                  <span className="font-semibold text-emerald-700">Free</span>
                </div>
              </div>

              <div className="flex justify-between text-base font-bold text-slate-900">
                <span>Total</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Place Order
              </button>
            </form>
          </aside>
        </div>
      )}
    </section>
  );
};
