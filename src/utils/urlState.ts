import { CATEGORIES } from '../data/products';
import type { FilterCategory, TabView } from '../types';

export interface UrlViewState {
  tab: TabView;
  category: FilterCategory;
  productId: string | null;
}

const VALID_TABS: TabView[] = ['catalog', 'cart', 'platform', 'admin'];
const VALID_CATEGORIES: FilterCategory[] = ['All', ...CATEGORIES];

export function readUrlState(
  search: string = window.location.search,
  pathname: string = window.location.pathname
): UrlViewState {
  const params = new URLSearchParams(search);
  const rawTab = params.get('tab');
  const rawCategory = params.get('category');
  const rawProduct = params.get('product');
  const normalizedPath = pathname.toLowerCase().replace(/\/+$/, '');

  let tab: TabView = VALID_TABS.includes(rawTab as TabView)
    ? (rawTab as TabView)
    : 'platform';

  if (!rawTab) {
    if (normalizedPath.endsWith('/admin')) {
      tab = 'admin';
    } else if (normalizedPath.endsWith('/cart')) {
      tab = 'cart';
    } else if (normalizedPath.endsWith('/catalog') || rawCategory || rawProduct) {
      tab = 'catalog';
    } else if (normalizedPath.endsWith('/platform')) {
      tab = 'platform';
    } else {
      tab = 'platform';
    }
  }

  const category: FilterCategory = VALID_CATEGORIES.includes(rawCategory as FilterCategory)
    ? (rawCategory as FilterCategory)
    : 'All';

  const productId = rawProduct && rawProduct.trim().length > 0 ? rawProduct.trim() : null;

  return { tab, category, productId };
}

export function buildQueryUrl(state: UrlViewState): string {
  if (state.tab === 'platform') {
    return '/';
  }
  if (state.tab === 'admin') {
    return '/admin';
  }

  const params = new URLSearchParams();
  params.set('tab', state.tab);
  if (state.tab === 'catalog' && state.category !== 'All') {
    params.set('category', state.category);
  }
  if (state.tab === 'catalog' && state.productId) {
    params.set('product', state.productId);
  }
  return `/?${params.toString()}`;
}

export function getBookDemoUrl(): string {
  const configured = import.meta.env.VITE_METAMATE_REQUEST_URL;
  return configured && configured.trim().length > 0
    ? configured.trim()
    : 'http://localhost:5173/request';
}
