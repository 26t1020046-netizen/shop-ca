import { SHIPPING_FEE, formatVND } from '../data/catalog';
import { SafeImage } from '../components/SafeImage';
import type { CartItem, PageRoute } from '../types';

interface CartPageProps {
  items: CartItem[];
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onNavigate: (page: PageRoute) => void;
}

export function CartPage({ items, onUpdateQuantity, onRemoveItem, onNavigate }: CartPageProps) {
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = items.length > 0 ? SHIPPING_FEE : 0;
  const total = subtotal + shipping;

  return (
    <>
      <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-gutter-lg py-gutter-md md:py-gutter-xl pb-28 md:pb-gutter-xl">
        <h1 className="hidden md:block font-headline text-headline-lg text-light-on-surface mb-gutter-xl">
          Giỏ Hàng Của Bạn ({totalCount} sản phẩm)
        </h1>

        {items.length === 0 ? (
          <div className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <span className="material-symbols-outlined text-[48px] text-light-outline" aria-hidden="true">
              shopping_bag
            </span>
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Giỏ hàng đang trống
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                Khám phá hơn 8 dòng cá bảy màu thuần chủng và phụ kiện tại GUPPY WORLD nhé.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="px-gutter-xl py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-ocean-blue transition-colors cursor-pointer"
            >
              Xem bộ sưu tập cá Guppy
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-start">
            {/* CART ITEMS */}
            <div className="lg:col-span-8 bg-light-surface rounded-xl border border-light-outline-variant overflow-hidden">
              <div className="divide-y divide-light-outline-variant">
                {items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId}`}
                    className="p-gutter-md md:p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
                  >
                    <div className="flex items-start sm:items-center gap-gutter-sm md:gap-gutter-md min-w-0">
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-16 md:w-24 md:h-20 rounded-md object-cover shrink-0"
                      />
                      <div className="flex flex-col gap-0.5 md:gap-gutter-xs min-w-0">
                        <span className="font-label text-label-sm text-light-secondary truncate">
                          {item.strain} • {item.variantLabel}
                        </span>
                        <h2 className="font-title text-title-md md:text-title-lg text-light-on-surface truncate">
                          {item.name}
                        </h2>
                        <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                          {formatVND(item.price)} / {item.unitLabel}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-gutter-md md:gap-gutter-lg shrink-0">
                      <div className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container px-2 py-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.productId, item.variantId, -1)}
                          aria-label={`Giảm số lượng ${item.name}`}
                          className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-light-surface cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                            remove
                          </span>
                        </button>
                        <span className="w-8 text-center font-mono text-mono-md tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.productId, item.variantId, 1)}
                          aria-label={`Tăng số lượng ${item.name}`}
                          className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-light-surface cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                            add
                          </span>
                        </button>
                      </div>

                      <div className="flex items-center gap-gutter-sm">
                        <div className="text-right min-w-[96px] md:min-w-[110px]">
                          <span className="block font-label text-label-sm text-light-on-surface-variant">
                            Thành tiền
                          </span>
                          <span className="font-mono text-title-md text-light-primary tabular-nums">
                            {formatVND(item.price * item.quantity)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.productId, item.variantId)}
                          aria-label={`Xóa ${item.name} khỏi giỏ hàng`}
                          className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:text-light-error hover:bg-light-surface-container cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                            delete
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ORDER SUMMARY */}
            <aside className="lg:col-span-4 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="hidden md:block font-headline text-headline-md text-light-on-surface">
                Tổng Đơn Hàng
              </h2>
              <div className="flex flex-col gap-gutter-sm md:border-y border-light-outline-variant md:py-gutter-md">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Tạm tính ({totalCount} sản phẩm)
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    {formatVND(subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Đóng gói oxy &amp; Thùng xốp
                  </span>
                  <span className="font-mono text-mono-md text-light-secondary tabular-nums">Miễn phí</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Phí giao hàng hỏa tốc
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    {formatVND(shipping)}
                  </span>
                </div>
              </div>
              <div className="border-t border-light-outline-variant md:border-t-0 pt-2 md:pt-0 flex items-center justify-between">
                <span className="font-title text-title-lg text-light-on-surface">Tổng cộng</span>
                <span className="font-mono text-title-lg md:text-headline-md text-light-primary tabular-nums">
                  {formatVND(total)}
                </span>
              </div>
              <div className="hidden md:flex flex-col gap-gutter-sm pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => onNavigate('checkout')}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-ocean-blue transition-colors duration-state-change cursor-pointer"
                >
                  <span>Tiến hành thanh toán</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="w-full inline-flex items-center justify-center px-gutter-lg py-3 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-lg hover:bg-light-surface-container transition-colors cursor-pointer"
                >
                  Tiếp tục mua hàng
                </button>
              </div>
            </aside>
          </div>
        )}
      </main>

      {/* MOBILE STICKY BOTTOM BAR */}
      {items.length > 0 && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-light-surface border-t border-light-outline-variant px-gutter-md py-3 flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="px-gutter-md py-3 rounded-full border border-light-outline-variant font-label text-label-lg text-light-on-surface cursor-pointer"
          >
            Mua tiếp
          </button>
          <button
            type="button"
            onClick={() => onNavigate('checkout')}
            className="flex-1 text-center py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg cursor-pointer"
          >
            Thanh toán
          </button>
        </div>
      )}
    </>
  );
}
