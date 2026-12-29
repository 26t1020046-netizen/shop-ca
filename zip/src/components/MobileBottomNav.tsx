import type { PageRoute } from '../types';

interface MobileBottomNavProps {
  currentPage: PageRoute;
  cartCount: number;
  onNavigate: (page: PageRoute) => void;
}

const ITEMS: { id: PageRoute; label: string; icon: string }[] = [
  { id: 'home', label: 'Trang chủ', icon: 'home' },
  { id: 'products', label: 'Sản phẩm', icon: 'grid_view' },
  { id: 'cart', label: 'Giỏ hàng', icon: 'shopping_bag' },
  { id: 'about', label: 'Giới thiệu', icon: 'storefront' },
  { id: 'contact', label: 'Liên hệ', icon: 'call' },
];

export function MobileBottomNav({ currentPage, cartCount, onNavigate }: MobileBottomNavProps) {
  // Detail, Cart, and Checkout screens have their own sticky bottom action bars on mobile
  if (currentPage === 'product-detail' || currentPage === 'cart' || currentPage === 'checkout') {
    return null;
  }

  return (
    <nav
      aria-label="Điều hướng di động"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-light-surface border-t border-light-outline-variant grid grid-cols-5 py-2"
    >
      {ITEMS.map((item) => {
        const isActive = currentPage === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`relative flex flex-col items-center gap-0.5 py-0.5 cursor-pointer ${
              isActive ? 'text-light-primary' : 'text-light-on-surface-variant'
            }`}
          >
            <span className="relative inline-flex">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {item.icon}
              </span>
              {item.id === 'cart' && cartCount > 0 && (
                <span className="absolute -top-1 -right-2 min-w-4 h-4 px-1 rounded-full bg-coral-orange text-deep-navy font-label text-[10px] flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </span>
            <span className="font-label text-[11px] leading-tight whitespace-nowrap">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
