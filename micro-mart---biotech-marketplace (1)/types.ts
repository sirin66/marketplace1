
export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  description: string;
  image: string;
  specs: Record<string, string>;
  stock: number;
  rating: number;
  synthesisDate?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export enum AppRoute {
  HOME = 'home',
  SHOP = 'shop',
  PRODUCT_DETAIL = 'product',
  CART = 'cart',
  DASHBOARD = 'dashboard'
}
