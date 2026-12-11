import { INITIAL_ORDERS, INITIAL_PRODUCTS } from '../data/products';
import type { CartItem, OrderRecord, Product } from '../types';

const PRODUCTS_STORAGE_KEY = 'shopease_products_v4';
const CART_STORAGE_KEY = 'shopease_cart_v2';
const ORDERS_STORAGE_KEY = 'shopease_orders_v4';
const ADMIN_AUTH_KEY = 'shopease_admin_auth_v2';

const INITIAL_PRODUCT_MAP = new Map(INITIAL_PRODUCTS.map((p) => [p.id, p]));

function normalizeProduct(item: Product): Product {
  const initial = INITIAL_PRODUCT_MAP.get(item.id);
  const hasValidImage =
    typeof item.image === 'string' &&
    item.image.trim().length > 0 &&
    !(initial && item.image.endsWith('.png'));

  const hasRupeePrice =
    typeof item.priceLabel === 'string' && item.priceLabel.includes('₹');

  return {
    ...item,
    priceLabel: hasRupeePrice
      ? item.priceLabel
      : initial?.priceLabel ?? item.priceLabel,
    image: hasValidImage
      ? item.image
      : initial?.image ?? '/images/default-product.svg',
  };
}

export function loadProducts(): Product[] {
  try {
    localStorage.removeItem('shopease_products_v1');
    localStorage.removeItem('shopease_products_v2');
    localStorage.removeItem('shopease_products_v3');
    const raw = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS));
      return INITIAL_PRODUCTS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map((item) => normalizeProduct(item as Product));
    }
  } catch {
    // Fall back to initial products
  }
  return INITIAL_PRODUCTS;
}

export function saveProducts(products: Product[]): void {
  try {
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch {
    // Ignore malformed cart state
  }
  return [];
}

export function saveCart(cart: CartItem[]): void {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadOrders(): OrderRecord[] {
  try {
    localStorage.removeItem('shopease_orders_v2');
    localStorage.removeItem('shopease_orders_v3');
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(INITIAL_ORDERS));
      return INITIAL_ORDERS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch {
    // Fall back to initial seeded orders
  }
  return INITIAL_ORDERS;
}

export function saveOrders(orders: OrderRecord[]): void {
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadAdminAuth(): boolean {
  try {
    return localStorage.getItem(ADMIN_AUTH_KEY) === 'true';
  } catch {
    return false;
  }
}

export function saveAdminAuth(isAuthenticated: boolean): void {
  try {
    if (isAuthenticated) {
      localStorage.setItem(ADMIN_AUTH_KEY, 'true');
    } else {
      localStorage.removeItem(ADMIN_AUTH_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function resetDemoStorage(): {
  products: Product[];
  cart: CartItem[];
  orders: OrderRecord[];
} {
  saveProducts(INITIAL_PRODUCTS);
  saveCart([]);
  saveOrders(INITIAL_ORDERS);
  return {
    products: INITIAL_PRODUCTS,
    cart: [],
    orders: INITIAL_ORDERS,
  };
}

export function parsePrice(priceLabel: string): number {
  const cleaned = priceLabel.replace(/[^0-9.]/g, '');
  const value = Number.parseFloat(cleaned);
  return Number.isFinite(value) ? value : 0;
}

export function formatCurrency(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return `₹${safe.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}
