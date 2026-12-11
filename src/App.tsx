import { useCallback, useEffect, useState } from 'react';
import { AdminDashboardView } from './components/AdminDashboardView';
import { AdminLoginView } from './components/AdminLoginView';
import { CartView } from './components/CartView';
import { CatalogView } from './components/CatalogView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PlatformOverviewView } from './components/PlatformOverviewView';
import { ProductDetailView } from './components/ProductDetailView';
import { StoreGuideFaq } from './components/StoreGuideFaq';
import type {
  CartItem,
  FilterCategory,
  OrderRecord,
  Product,
  TabView,
} from './types';
import {
  formatCurrency,
  loadAdminAuth,
  loadCart,
  loadOrders,
  loadProducts,
  parsePrice,
  resetDemoStorage,
  saveAdminAuth,
  saveCart,
  saveOrders,
  saveProducts,
} from './utils/storage';
import { buildQueryUrl, readUrlState } from './utils/urlState';

export function App() {
  const initialUrl = readUrlState();

  const [products, setProducts] = useState<Product[]>(() => loadProducts());
  const [cart, setCart] = useState<CartItem[]>(() => loadCart());
  const [orders, setOrders] = useState<OrderRecord[]>(() => loadOrders());
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() =>
    loadAdminAuth()
  );

  const [tab, setTab] = useState<TabView>(initialUrl.tab);
  const [category, setCategory] = useState<FilterCategory>(initialUrl.category);
  const [inspectedProductId, setInspectedProductId] = useState<string | null>(
    initialUrl.productId
  );
  const [inStockOnly, setInStockOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const syncUrl = useCallback(
    (nextTab: TabView, nextCategory: FilterCategory, nextProductId: string | null) => {
      const nextUrl = buildQueryUrl({
        tab: nextTab,
        category: nextCategory,
        productId: nextProductId,
      });
      if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
        window.history.pushState(null, '', nextUrl);
      }
    },
    []
  );

  useEffect(() => {
    const handlePopState = () => {
      const next = readUrlState();
      setTab(next.tab);
      setCategory(next.category);
      setInspectedProductId(next.productId);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    saveProducts(products);
  }, [products]);

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  useEffect(() => {
    saveOrders(orders);
  }, [orders]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleNavigateTab = (nextTab: TabView) => {
    setTab(nextTab);
    setInspectedProductId(null);
    syncUrl(nextTab, category, null);
  };

  const handleSelectCategory = (nextCategory: FilterCategory) => {
    setCategory(nextCategory);
    syncUrl(tab, nextCategory, inspectedProductId);
  };

  const handleInspectProduct = (productId: string) => {
    setInspectedProductId(productId);
    syncUrl('catalog', category, productId);
  };

  const handleCloseDetails = () => {
    setInspectedProductId(null);
    syncUrl('catalog', category, null);
  };

  const handleAddToCart = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product || product.stock <= 0) return;

    setLastOrder(null);
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        if (existing.quantity >= product.stock) {
          setToast(`Max available stock reached for ${product.name}.`);
          return prev;
        }
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { productId, quantity: 1 }];
    });
    setToast(`Added ${product.name} to cart.`);
  };

  const handleIncreaseCartItem = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.quantity < product.stock
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const handleDecreaseCartItem = (productId: string) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handlePlaceOrder = (details: {
    customerName: string;
    customerEmail: string;
    shippingAddress: string;
    paymentSummary: string;
  }) => {
    if (cart.length === 0) return;
    const productMap = new Map(products.map((p) => [p.id, p]));
    const orderItems: OrderRecord['items'] = [];
    let subtotal = 0;

    for (const item of cart) {
      const product = productMap.get(item.productId);
      if (!product) continue;
      const qty = Math.min(item.quantity, product.stock);
      if (qty <= 0) continue;
      const unitPrice = parsePrice(product.priceLabel);
      const lineTotal = unitPrice * qty;
      subtotal += lineTotal;
      orderItems.push({
        productId: product.id,
        name: product.name,
        category: product.category,
        quantity: qty,
        priceLabel: product.priceLabel,
        lineTotal,
      });
    }

    if (orderItems.length === 0) return;

    setProducts((prev) =>
      prev.map((product) => {
        const ordered = cart.find((c) => c.productId === product.id);
        if (!ordered) return product;
        return {
          ...product,
          stock: Math.max(0, product.stock - ordered.quantity),
        };
      })
    );

    const orderId = `SE-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    const newOrder: OrderRecord = {
      orderId,
      customerName: details.customerName,
      customerEmail: details.customerEmail,
      shippingAddress: details.shippingAddress,
      paymentSummary: details.paymentSummary,
      items: orderItems,
      subtotal,
      subtotalLabel: formatCurrency(subtotal),
      status: 'Confirmed',
      placedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setLastOrder(newOrder);
    setCart([]);
    setToast(`Order ${orderId} confirmed!`);
  };

  const handleIncrementStock = (productId: string) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === productId
          ? { ...product, stock: product.stock + 1 }
          : product
      )
    );
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((product) => product.id !== productId));
    setCart((prev) => prev.filter((item) => item.productId !== productId));
    if (inspectedProductId === productId) {
      handleCloseDetails();
    }
  };

  const handleCreateProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleResetDemo = () => {
    const reset = resetDemoStorage();
    setProducts(reset.products);
    setCart(reset.cart);
    setOrders(reset.orders);
    setCategory('All');
    setInStockOnly(false);
    setSearchQuery('');
    setLastOrder(null);
    setInspectedProductId(null);
    setToast('Store catalog, cart, and sales reset to defaults.');
  };

  const handleAdminLoginSuccess = () => {
    saveAdminAuth(true);
    setIsAdminAuthenticated(true);
    setToast('Signed in to ShopEase Admin.');
  };

  const handleAdminSignOut = () => {
    saveAdminAuth(false);
    setIsAdminAuthenticated(false);
    setToast('Signed out of Admin.');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const inspectedProduct = inspectedProductId
    ? products.find((p) => p.id === inspectedProductId) ?? null
    : null;

  // Separate Admin Portal (Login gate + Sales/Inventory Dashboard)
  if (tab === 'admin') {
    if (!isAdminAuthenticated) {
      return (
        <>
          <AdminLoginView
            onLoginSuccess={handleAdminLoginSuccess}
            onBackToStore={() => handleNavigateTab('catalog')}
          />
          {toast && (
            <div
              role="status"
              className="fixed right-4 bottom-4 z-50 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-lg"
            >
              {toast}
            </div>
          )}
        </>
      );
    }

    return (
      <>
        <AdminDashboardView
          products={products}
          orders={orders}
          onIncrementStock={handleIncrementStock}
          onDeleteProduct={handleDeleteProduct}
          onCreateProduct={handleCreateProduct}
          onResetDemo={handleResetDemo}
          onViewStorefront={() => handleNavigateTab('catalog')}
          onSignOut={handleAdminSignOut}
        />
        {toast && (
          <div
            role="status"
            className="fixed right-4 bottom-4 z-50 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-lg"
          >
            {toast}
          </div>
        )}
      </>
    );
  }

  // Clean Customer Storefront (Catalog, Dedicated Product Detail View, or Cart & Checkout)
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Header
        activeTab={tab}
        cartCount={cartCount}
        onNavigateTab={handleNavigateTab}
      />

      {toast && (
        <div
          role="status"
          className="fixed right-4 bottom-4 z-50 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-lg"
        >
          {toast}
        </div>
      )}

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        {tab === 'catalog' && inspectedProduct && (
          <ProductDetailView
            product={inspectedProduct}
            onAddToCart={handleAddToCart}
            onClose={handleCloseDetails}
          />
        )}

        {tab === 'catalog' && !inspectedProduct && (
          <>
            <CatalogView
              products={products}
              selectedCategory={category}
              inStockOnly={inStockOnly}
              searchQuery={searchQuery}
              onSelectCategory={handleSelectCategory}
              onToggleInStockOnly={() => setInStockOnly((prev) => !prev)}
              onSearchChange={setSearchQuery}
              onInspectProduct={handleInspectProduct}
              onAddToCart={handleAddToCart}
            />
            <StoreGuideFaq onExplorePlatform={handleNavigateTab} />
          </>
        )}

        {tab === 'platform' && (
          <PlatformOverviewView
            products={products}
            onNavigateTab={handleNavigateTab}
            onInspectProduct={handleInspectProduct}
          />
        )}

        {tab === 'cart' && (
          <CartView
            cart={cart}
            products={products}
            lastOrder={lastOrder}
            onIncrease={handleIncreaseCartItem}
            onDecrease={handleDecreaseCartItem}
            onRemove={handleRemoveCartItem}
            onPlaceOrder={handlePlaceOrder}
            onGoToCatalog={() => handleNavigateTab('catalog')}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
