import type { FormEvent } from 'react';
import type { PageRoute, UserProfile } from '../types';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  currentPage: PageRoute;
  cartCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (q: string) => void;
  onNavigate: (page: PageRoute) => void;
  user: UserProfile | null;
  onOpenAuth: (mode: 'login' | 'register') => void;
  onLogout: () => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'products', label: 'Sản phẩm' },
  { id: 'about', label: 'Giới thiệu' },
  { id: 'contact', label: 'Liên hệ' },
];

export function Header({
  currentPage,
  cartCount,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onNavigate,
  user,
  onOpenAuth,
  onLogout,
}: HeaderProps) {
  const isCheckout = currentPage === 'checkout';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit(searchQuery);
  };

  if (isCheckout) {
    return (
      <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-3 md:py-gutter-md flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hidden md:flex items-center text-left focus-visible:outline-2 focus-visible:outline-ocean-blue rounded-md cursor-pointer"
          >
            <BrandLogo />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('cart')}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface md:text-light-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg md:text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span className="md:hidden">Thanh toán</span>
            <span className="hidden md:inline">Quay lại giỏ hàng</span>
          </button>
        </div>
      </header>
    );
  }

  const activeNav: PageRoute = currentPage === 'product-detail' ? 'products' : currentPage;

  const mobileBackLabel =
    currentPage === 'product-detail'
      ? { label: 'Chi tiết cá', target: 'products' as PageRoute }
      : currentPage === 'cart'
      ? { label: `Giỏ hàng (${cartCount})`, target: 'home' as PageRoute }
      : null;

  const mobileStaticTitle =
    currentPage === 'about'
      ? 'Về GUPPY WORLD'
      : currentPage === 'contact'
      ? 'Liên Hệ GUPPY WORLD'
      : null;

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      {/* MOBILE HEADER */}
      <div className="md:hidden px-gutter-md py-3 flex flex-col gap-gutter-sm">
        {mobileBackLabel ? (
          <div className="flex items-center justify-between gap-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate(mobileBackLabel.target)}
              className="inline-flex items-center gap-1 font-label text-label-lg text-light-on-surface cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_back
              </span>
              <span>{mobileBackLabel.label}</span>
            </button>
            {currentPage === 'cart' ? (
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="font-label text-label-lg text-light-primary cursor-pointer"
              >
                Mua thêm
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('cart')}
                aria-label={`Giỏ hàng có ${cartCount} sản phẩm`}
                className="relative w-9 h-9 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  shopping_bag
                </span>
                {cartCount > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-coral-orange text-deep-navy font-label text-[11px] flex items-center justify-center tabular-nums"
                  >
                    {cartCount}
                  </span>
                )}
              </button>
            )}
          </div>
        ) : mobileStaticTitle ? (
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-headline text-title-md text-deep-navy truncate">{mobileStaticTitle}</span>
            <button
              type="button"
              onClick={() => onNavigate('cart')}
              aria-label={`Giỏ hàng có ${cartCount} sản phẩm`}
              className="relative w-9 h-9 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                shopping_bag
              </span>
              {cartCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-coral-orange text-deep-navy font-label text-[11px] flex items-center justify-center tabular-nums"
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between gap-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="text-left cursor-pointer"
              >
                {currentPage === 'products' ? (
                  <BrandLogo variant="compact" />
                ) : (
                  <BrandLogo />
                )}
              </button>
              <div className="flex items-center gap-gutter-xs shrink-0">
                {currentPage === 'home' && (
                  <button
                    type="button"
                    onClick={() => (user ? onLogout() : onOpenAuth('login'))}
                    aria-label={user ? `Đăng xuất ${user.name}` : 'Tài khoản'}
                    className="w-9 h-9 rounded-full bg-light-surface-container flex items-center justify-center text-light-on-surface cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {user ? 'logout' : 'person'}
                    </span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onNavigate('cart')}
                  aria-label={`Giỏ hàng có ${cartCount} sản phẩm`}
                  className="relative w-9 h-9 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    shopping_bag
                  </span>
                  {cartCount > 0 && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-coral-orange text-deep-navy font-label text-[11px] flex items-center justify-center tabular-nums"
                    >
                      {cartCount}
                    </span>
                  )}
                </button>
              </div>
            </div>
            {currentPage === 'home' && (
              <form onSubmit={handleSubmit}>
                <label className="relative flex items-center">
                  <span
                    className="material-symbols-outlined absolute left-3 text-light-on-surface-variant text-title-md"
                    aria-hidden="true"
                  >
                    search
                  </span>
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Tìm Blue Grass, Full Red, phụ kiện..."
                    className="w-full pl-9 pr-gutter-md py-2 rounded-full bg-light-surface-container border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:bg-light-surface focus:border-ocean-blue focus:ring-1 focus:ring-ocean-blue"
                  />
                </label>
              </form>
            )}
          </>
        )}
      </div>

      {/* DESKTOP HEADER */}
      <div className="hidden md:block">
        <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-lg">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-left focus-visible:outline-2 focus-visible:outline-ocean-blue rounded-md cursor-pointer"
          >
            <BrandLogo />
          </button>

          <form onSubmit={handleSubmit} className="flex-1 max-w-md">
            <label className="relative flex items-center">
              <span
                className="material-symbols-outlined absolute left-3.5 text-light-on-surface-variant text-title-lg"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Tìm Blue Grass, Red Dragon, Full Red, phụ kiện..."
                className="w-full pl-11 pr-gutter-md py-2.5 rounded-full bg-light-surface-container border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:bg-light-surface focus:border-ocean-blue focus:ring-1 focus:ring-ocean-blue transition-colors"
              />
            </label>
          </form>

          <div className="flex items-center gap-gutter-sm shrink-0">
            {user ? (
              <div className="flex items-center gap-gutter-sm">
                <span className="font-label text-label-lg text-deep-navy whitespace-nowrap max-w-[140px] truncate">
                  Xin chào, {user.name}
                </span>
                <button
                  type="button"
                  onClick={onLogout}
                  className="px-gutter-md py-2 rounded-full bg-light-surface-container text-label-lg font-label text-light-on-surface hover:bg-light-surface-container-high transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Đăng xuất
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="px-gutter-md py-2 rounded-full text-label-lg font-label text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Đăng nhập
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAuth('register')}
                  className="px-gutter-md py-2 rounded-full bg-light-surface-container text-label-lg font-label text-light-on-surface hover:bg-light-surface-container-high transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Đăng ký
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => onNavigate('cart')}
              aria-label={`Giỏ hàng có ${cartCount} sản phẩm`}
              className="relative inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-ocean-blue transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                shopping_bag
              </span>
              <span>Giỏ hàng</span>
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-coral-orange text-deep-navy font-label text-label-sm tabular-nums"
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        <nav aria-label="Điều hướng chính" className="border-t border-light-outline-variant bg-light-surface">
          <div className="max-w-7xl mx-auto px-gutter-lg flex items-center justify-between gap-gutter-md">
            <ul className="flex items-center gap-gutter-xl">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`inline-flex items-center py-3 border-b-2 font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
                        isActive
                          ? 'border-light-primary text-light-primary'
                          : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
            <span className="font-body text-body-md text-light-on-surface-variant hidden lg:inline whitespace-nowrap">
              Giao cá sống khỏe toàn quốc • Bảo hành 100%
            </span>
          </div>
        </nav>
      </div>
    </header>
  );
}
