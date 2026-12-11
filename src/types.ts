export type Category = 'Fashion' | 'Electronics' | 'Home & Kitchen' | 'Accessories';

export type FilterCategory = 'All' | Category;

export type TabView = 'catalog' | 'cart' | 'platform' | 'admin';

export type PaymentMethod = 'card' | 'upi' | 'cod';

export interface Product {
  id: string;
  name: string;
  category: Category;
  tagline: string;
  specs: [string, string, string];
  stock: number;
  shipping: string;
  returns: string;
  priceLabel: string;
  image: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface OrderItemSummary {
  productId: string;
  name: string;
  category: Category;
  quantity: number;
  priceLabel: string;
  lineTotal: number;
}

export interface OrderRecord {
  orderId: string;
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  paymentSummary: string;
  items: OrderItemSummary[];
  subtotal: number;
  subtotalLabel: string;
  status: 'Confirmed' | 'Shipped' | 'Delivered';
  placedAt: string;
}
