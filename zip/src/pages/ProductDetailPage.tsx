import { useEffect, useState } from 'react';
import { formatVND } from '../data/catalog';
import { SafeImage } from '../components/SafeImage';
import type { PageRoute, Product, ProductVariant } from '../types';

interface ProductDetailPageProps {
  product: Product;
  onNavigate: (page: PageRoute) => void;
  onAddToCart: (product: Product, variant: ProductVariant, quantity: number) => void;
}

export function ProductDetailPage({ product, onNavigate, onAddToCart }: ProductDetailPageProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedImageIdx(0);
    setSelectedVariantId(product.variants[0].id);
    setQuantity(1);
  }, [product]);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const handleAdd = () => {
    onAddToCart(product, activeVariant, quantity);
  };

  return (
    <>
      <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-gutter-lg py-gutter-md md:py-gutter-xl pb-24 md:pb-gutter-xl">
        {/* Desktop Breadcrumb */}
        <nav
          aria-label="Đường dẫn"
          className="hidden md:flex items-center gap-gutter-xs font-body text-body-md text-light-on-surface-variant mb-gutter-lg"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-light-primary cursor-pointer"
          >
            Trang chủ
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="hover:text-light-primary cursor-pointer"
          >
            Sản phẩm
          </button>
          <span>/</span>
          <span className="text-light-on-surface">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-start">
          {/* HÌNH ẢNH CÁ LỚN */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="bg-light-surface rounded-xl border border-light-outline-variant p-2 md:p-gutter-sm shadow-sm overflow-hidden">
              <SafeImage
                src={product.gallery[selectedImageIdx] ?? product.image}
                alt={product.name}
                className="w-full aspect-[4/3] object-cover rounded-lg"
              />
            </div>
            {product.gallery.length > 1 && (
              <div className="hidden md:grid grid-cols-4 gap-gutter-sm">
                {product.gallery.slice(0, 4).map((imgUrl, idx) => (
                  <button
                    key={`${product.id}-thumb-${idx}`}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`Xem góc chụp ${idx + 1}`}
                    className={`rounded-md overflow-hidden border-2 transition-opacity cursor-pointer ${
                      idx === selectedImageIdx
                        ? 'border-light-primary opacity-100'
                        : 'border-light-outline-variant opacity-80 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={imgUrl}
                      alt={`Góc chụp ${idx + 1}`}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* THÔNG TIN CHI TIẾT */}
          <div className="lg:col-span-6 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-md md:p-gutter-xl flex flex-col gap-gutter-md md:gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
              <span className="inline-flex self-start px-2.5 md:px-3 py-0.5 md:py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                {product.category === 'fish'
                  ? 'Dòng cá thuần chủng • Còn hàng'
                  : 'Phụ kiện chính hãng • Còn hàng'}
              </span>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                {product.name}
              </h1>
              <p className="font-mono text-headline-md text-light-primary tabular-nums">
                {formatVND(activeVariant.price)}
              </p>
            </div>

            {/* Thông số sinh học */}
            <div className="grid grid-cols-3 gap-gutter-xs md:gap-gutter-md bg-light-surface-container rounded-lg p-gutter-sm md:p-gutter-md text-center md:text-left">
              <div className="flex flex-col gap-0.5 md:gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {product.category === 'fish' ? 'Giới tính' : 'Quy cách'}
                </span>
                <span className="font-title text-body-md md:text-title-md text-light-on-surface">
                  {activeVariant.genderSpec}
                </span>
              </div>
              <div className="flex flex-col gap-0.5 md:gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">Kích thước</span>
                <span className="font-mono text-body-md md:text-mono-md text-light-on-surface tabular-nums">
                  {product.size}
                </span>
              </div>
              <div className="flex flex-col gap-0.5 md:gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {product.category === 'fish' ? 'Độ tuổi' : 'Thông tin'}
                </span>
                <span className="font-mono text-body-md md:text-mono-md text-light-on-surface tabular-nums">
                  {product.age}
                </span>
              </div>
            </div>

            {/* Chọn phân loại giới tính / quy cách */}
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-lg text-light-on-surface">
                {product.category === 'fish' ? 'Tùy chọn cặp giống' : 'Tùy chọn quy cách'}
              </span>
              <div className="flex flex-wrap gap-gutter-sm">
                {product.variants.map((variant) => {
                  const isActive = variant.id === activeVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`px-gutter-md py-2 rounded-full font-label text-label-sm md:text-label-lg transition-colors duration-state-change cursor-pointer ${
                        isActive
                          ? 'border-2 border-light-primary bg-light-primary-container text-light-on-primary-container'
                          : 'border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container'
                      }`}
                    >
                      {variant.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Số lượng & Thêm vào giỏ hàng (Desktop) */}
            <div className="hidden md:flex items-center gap-gutter-md">
              <div className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container px-gutter-sm py-1.5">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Giảm số lượng"
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-light-surface text-light-on-surface cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    remove
                  </span>
                </button>
                <span className="w-10 text-center font-mono text-mono-md tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  aria-label="Tăng số lượng"
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-light-surface text-light-on-surface cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    add
                  </span>
                </button>
              </div>
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-ocean-blue transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  add_shopping_cart
                </span>
                <span>Thêm vào giỏ hàng</span>
              </button>
            </div>

            {/* Mô tả và nguồn gốc */}
            <div className="border-t border-light-outline-variant pt-gutter-md md:pt-gutter-lg flex flex-col gap-gutter-sm">
              <h2 className="font-title text-title-md text-light-on-surface">Mô tả &amp; Nguồn gốc</h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                <strong className="text-light-on-surface font-semibold">Nguồn gốc:</strong> {product.origin}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                <strong className="text-light-on-surface font-semibold">Đặc điểm:</strong> {product.description}
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* MOBILE STICKY BOTTOM BAR */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-light-surface border-t border-light-outline-variant px-gutter-md py-3 flex items-center gap-gutter-sm">
        <div className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container px-1.5 py-1">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Giảm số lượng"
            className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              remove
            </span>
          </button>
          <span className="w-7 text-center font-mono text-mono-md tabular-nums">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
            aria-label="Tăng số lượng"
            className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              add
            </span>
          </button>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="flex-1 inline-flex items-center justify-center gap-gutter-xs py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            add_shopping_cart
          </span>
          <span>Thêm vào giỏ hàng</span>
        </button>
      </div>
    </>
  );
}
