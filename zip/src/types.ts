export type PageRoute =
  | 'home'
  | 'products'
  | 'product-detail'
  | 'cart'
  | 'checkout'
  | 'about'
  | 'contact';

export type StrainName =
  | 'Blue Grass'
  | 'Red Dragon'
  | 'Yellow Cobra'
  | 'Moscow Blue'
  | 'Full Red'
  | 'Koi Guppy'
  | 'Dumbo Ear'
  | 'Albino Guppy';

export type ProductCategory = 'fish' | 'accessory';

export interface ProductVariant {
  id: string;
  label: string;
  shortLabel: string;
  price: number;
  unitLabel: string;
  genderSpec: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  strain: StrainName | 'Phụ kiện';
  price: number;
  unit: string;
  image: string;
  gallery: string[];
  badge?: string;
  badgeTone?: 'secondary' | 'tertiary' | 'coral';
  isFeatured?: boolean;
  isBestSeller?: boolean;
  bestSellerRank?: number;
  isNewArrival?: boolean;
  size: string;
  age: string;
  gender: string;
  origin: string;
  description: string;
  variants: ProductVariant[];
  stock: number;
}

export interface StrainCategory {
  id: StrainName;
  name: StrainName;
  count: number;
  image: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  variantLabel: string;
  unitLabel: string;
  name: string;
  strain: string;
  image: string;
  price: number;
  quantity: number;
}

export interface UserProfile {
  name: string;
  email: string;
  phone?: string;
}

export interface OrderConfirmation {
  code: string;
  customerName: string;
  phone: string;
  address: string;
  note: string;
  paymentMethod: 'cod' | 'vietqr' | 'ewallet';
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  createdAt: string;
}
