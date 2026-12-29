import { useEffect, useState } from 'react';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { INITIAL_CART_ITEMS, PRODUCTS } from './data/catalog';
import { AboutPage } from './pages/AboutPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import type {
  CartItem,
  OrderConfirmation,
  PageRoute,
  Product,
  ProductVariant,
  StrainName,
  UserProfile,
} from './types';

const CART_STORAGE_KEY = 'guppy_world_cart_v1';
const USER_STORAGE_KEY = 'guppy_world_user_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return INITIAL_CART_ITEMS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_CART_ITEMS;
  } catch {
    return INITIAL_CART_ITEMS;
  }
}

function loadInitialUser(): UserProfile | null {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedStrain, setSelectedStrain] = useState<StrainName | 'all' | 'accessory'>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [user, setUser] = useState<UserProfile | null>(loadInitialUser);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | null>(null);
  const [toast, setToast] = useState<{ message: string; showCartLink?: boolean } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [user]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const navigate = (page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleSelectStrain = (strain: StrainName | 'all' | 'accessory') => {
    setSelectedStrain(strain);
    navigate('products');
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    navigate('product-detail');
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
  };

  const handleSearchSubmit = (q: string) => {
    setSearchQuery(q);
    if (q.trim().toLowerCase().includes('phụ kiện')) {
      setSelectedStrain('accessory');
    } else {
      setSelectedStrain('all');
    }
    navigate('products');
  };

  const handleAddToCart = (product: Product, variant: ProductVariant, quantity: number) => {
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.variantId === variant.id
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          variantId: variant.id,
          variantLabel: variant.label,
          unitLabel: variant.unitLabel,
          name: product.name,
          strain: product.strain,
          image: product.image,
          price: variant.price,
          quantity,
        },
      ];
    });
    setToast({
      message: `Đã thêm ${quantity} ${variant.unitLabel} ${product.shortName} vào giỏ hàng`,
      showCartLink: true,
    });
  };

  const handleUpdateQuantity = (productId: string, variantId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variantId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
  };

  const handleCompleteOrder = (_order: OrderConfirmation) => {
    setCartItems([]);
  };

  const handleAuthSuccess = (profile: UserProfile) => {
    setUser(profile);
    setAuthModalMode(null);
    setToast({ message: `Chào mừng ${profile.name} đến với GUPPY WORLD!` });
  };

  const handleLogout = () => {
    setUser(null);
    setToast({ message: 'Đã đăng xuất tài khoản.' });
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface-container-low text-light-on-surface font-body">
      <Header
        currentPage={currentPage}
        cartCount={cartCount}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
        onNavigate={navigate}
        user={user}
        onOpenAuth={(mode) => setAuthModalMode(mode)}
        onLogout={handleLogout}
      />

      {currentPage === 'home' && (
        <HomePage
          onNavigate={navigate}
          onSelectProduct={handleSelectProduct}
          onSelectStrain={handleSelectStrain}
        />
      )}

      {currentPage === 'products' && (
        <ProductsPage
          selectedStrain={selectedStrain}
          onStrainChange={setSelectedStrain}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onSelectProduct={handleSelectProduct}
        />
      )}

      {currentPage === 'product-detail' && (
        <ProductDetailPage
          product={selectedProduct}
          onNavigate={navigate}
          onAddToCart={handleAddToCart}
        />
      )}

      {currentPage === 'cart' && (
        <CartPage
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onNavigate={navigate}
        />
      )}

      {currentPage === 'checkout' && (
        <CheckoutPage
          items={cartItems}
          user={user}
          onNavigate={navigate}
          onCompleteOrder={handleCompleteOrder}
        />
      )}

      {currentPage === 'about' && <AboutPage />}

      {currentPage === 'contact' && <ContactPage />}

      <Footer
        currentPage={currentPage}
        onNavigate={navigate}
        onSelectStrain={handleSelectStrain}
      />

      <MobileBottomNav
        currentPage={currentPage}
        cartCount={cartCount}
        onNavigate={navigate}
      />

      {authModalMode && (
        <AuthModal
          mode={authModalMode}
          onClose={() => setAuthModalMode(null)}
          onSwitchMode={setAuthModalMode}
          onSuccess={handleAuthSuccess}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 right-4 left-4 md:left-auto z-50 md:max-w-sm bg-deep-navy text-pure-white rounded-xl px-gutter-md py-3 shadow-lg flex items-center justify-between gap-gutter-md"
        >
          <span className="font-body text-body-md">{toast.message}</span>
          {toast.showCartLink && (
            <button
              type="button"
              onClick={() => {
                setToast(null);
                navigate('cart');
              }}
              className="font-label text-label-sm text-coral-orange hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Xem giỏ hàng
            </button>
          )}
        </div>
      )}
    </div>
  );
}
