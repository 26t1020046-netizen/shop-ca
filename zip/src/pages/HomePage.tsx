import {
  ACCESSORY_QUICK_LIST,
  IMAGES,
  PRODUCTS,
  STRAIN_CATEGORIES,
  formatVND,
} from '../data/catalog';
import { SafeImage } from '../components/SafeImage';
import type { PageRoute, Product, StrainName } from '../types';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectProduct: (product: Product) => void;
  onSelectStrain: (strain: StrainName | 'all' | 'accessory') => void;
}

function ProductBadge({ product }: { product: Product }) {
  if (!product.badge) return null;
  const toneClass =
    product.badgeTone === 'tertiary'
      ? 'bg-light-tertiary-container text-light-on-tertiary-container'
      : product.badgeTone === 'coral'
      ? 'bg-coral-orange text-deep-navy'
      : 'bg-light-secondary-container text-light-on-secondary-container';

  return (
    <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full font-label text-label-sm ${toneClass}`}>
      {product.badge}
    </span>
  );
}

export function HomePage({ onNavigate, onSelectProduct, onSelectStrain }: HomePageProps) {
  const featured = PRODUCTS.filter((p) => p.isFeatured);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).sort(
    (a, b) => (a.bestSellerRank ?? 99) - (b.bestSellerRank ?? 99)
  );
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival);
  const mobileSpotlight = [PRODUCTS[0], PRODUCTS[2]];

  return (
    <div className="flex-1 pb-20 md:pb-0">
      {/* MOBILE HOME */}
      <div className="md:hidden flex flex-col gap-gutter-lg px-gutter-md py-gutter-md">
        {/* Banner */}
        <section className="relative rounded-xl overflow-hidden bg-deep-navy min-h-[220px] flex items-end">
          <SafeImage
            src={IMAGES.heroBanner}
            alt="Cá bảy màu Guppy thuần chủng"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/75 to-transparent" />
          <div className="relative z-10 p-gutter-md flex flex-col gap-gutter-xs">
            <span className="inline-flex self-start px-2.5 py-0.5 rounded-full bg-aqua-teal text-deep-navy font-label text-label-sm">
              Trại cá thuần chủng
            </span>
            <h1 className="font-headline text-display-lg-mobile text-pure-white text-balance">
              Tinh Hoa Cá Bảy Màu Guppy
            </h1>
            <p className="font-body text-body-md text-soft-slate">Bảo hành sống khỏe 100% toàn quốc.</p>
            <button
              type="button"
              onClick={() => onSelectStrain('all')}
              className="mt-gutter-xs self-start inline-flex items-center gap-1 px-gutter-md py-2 rounded-full bg-coral-orange text-deep-navy font-label text-label-lg cursor-pointer"
            >
              <span>Mua ngay</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </section>

        {/* Dòng Cá Nổi Bật */}
        <section className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-lg-mobile text-light-on-surface">Dòng Cá Nổi Bật</h2>
            <button
              type="button"
              onClick={() => onSelectStrain('all')}
              className="font-label text-label-lg text-light-primary cursor-pointer"
            >
              Tất cả
            </button>
          </div>
          <div className="grid grid-cols-2 gap-gutter-sm">
            {STRAIN_CATEGORIES.filter((s) =>
              ['Blue Grass', 'Red Dragon', 'Full Red', 'Koi Guppy'].includes(s.id)
            ).map((strain) => (
              <button
                key={strain.id}
                type="button"
                onClick={() => onSelectStrain(strain.id)}
                className="bg-light-surface rounded-lg border border-light-outline-variant p-2.5 flex items-center gap-2.5 text-left hover:border-ocean-blue transition-colors cursor-pointer"
              >
                <SafeImage
                  src={strain.image}
                  alt={strain.name}
                  className="w-12 h-12 rounded-md object-cover shrink-0"
                />
                <span className="font-title text-body-md text-light-on-surface truncate">{strain.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Cá Bán Chạy & Mới Về */}
        <section className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile text-light-on-surface">Cá Bán Chạy &amp; Mới Về</h2>
          <div className="grid grid-cols-2 gap-gutter-sm">
            {mobileSpotlight.map((product) => (
              <article
                key={product.id}
                className="bg-light-surface rounded-lg border border-light-outline-variant p-2.5 flex flex-col gap-gutter-xs"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="text-left flex flex-col gap-gutter-xs cursor-pointer"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    className="w-full aspect-[4/3] rounded-md object-cover"
                  />
                  <span className="font-label text-label-sm text-light-secondary">{product.strain}</span>
                  <h3 className="font-title text-body-md text-light-on-surface line-clamp-1">{product.shortName}</h3>
                  <p className="font-mono text-mono-md text-light-primary tabular-nums">
                    {formatVND(product.price)}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="mt-auto w-full text-center py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm cursor-pointer"
                >
                  Xem chi tiết
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* Phụ kiện nuôi cá */}
        <section className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-lg text-light-on-surface">Phụ Kiện Nuôi Cá Guppy</h2>
          <SafeImage
            src={IMAGES.accessories}
            alt="Phụ kiện nuôi cá Guppy"
            className="w-full aspect-[4/3] rounded-md object-cover"
          />
          <div className="flex items-center justify-between pt-1">
            <span className="font-body text-body-md text-light-on-surface-variant">
              Hồ kính, lọc bio, cám tăng màu
            </span>
            <button
              type="button"
              onClick={() => onSelectStrain('accessory')}
              className="font-label text-label-lg text-light-primary shrink-0 cursor-pointer"
            >
              Xem thêm
            </button>
          </div>
        </section>
      </div>

      {/* DESKTOP HOME */}
      <div className="hidden md:block">
        {/* HERO BANNER */}
        <section className="max-w-7xl mx-auto px-gutter-lg pt-gutter-lg pb-gutter-xl">
          <div className="relative rounded-xl overflow-hidden bg-deep-navy min-h-[420px] grid grid-cols-1 lg:grid-cols-12 items-center">
            <SafeImage
              src={IMAGES.heroBanner}
              alt="Cá bảy màu Guppy thuần chủng bơi trong hồ thủy sinh"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-deep-navy via-deep-navy/85 to-transparent" />
            <div className="relative z-10 lg:col-span-7 p-gutter-xl flex flex-col gap-gutter-md">
              <span className="inline-flex self-start items-center gap-gutter-xs px-3 py-1 rounded-full bg-aqua-teal text-deep-navy font-label text-label-sm">
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  verified
                </span>
                <span>Trại cá thuần chủng chuẩn quốc tế</span>
              </span>
              <h1 className="font-headline text-display-lg text-pure-white text-balance">
                Tinh Hoa Cá Bảy Màu Guppy Thuần Chủng
              </h1>
              <p className="font-body text-body-lg text-soft-slate max-w-prose text-pretty">
                Tuyển chọn hơn 20 dòng cá Guppy cao cấp từ Blue Grass, Red Dragon đến Full Red, đóng gói oxy chuẩn quy
                trình và bảo hành sống khỏe tận tay người chơi.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => onSelectStrain('all')}
                  className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-coral-orange text-deep-navy font-label text-label-lg hover:bg-pure-white transition-colors duration-state-change cursor-pointer"
                >
                  <span>Khám phá bộ sưu tập</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-pure-white/15 border border-pure-white/40 text-pure-white font-label text-label-lg hover:bg-pure-white/25 transition-colors duration-state-change cursor-pointer"
                >
                  <span>Tham quan showroom</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* DANH MỤC DÒNG CÁ */}
        <section className="max-w-7xl mx-auto px-gutter-lg pb-section">
          <div className="flex items-end justify-between gap-gutter-md mb-gutter-lg">
            <div>
              <h2 className="font-headline text-headline-lg text-light-on-surface">Danh Mục Dòng Cá Guppy</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                8 dòng cá bảy màu được giới chơi cá cảnh săn đón nhất
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectStrain('all')}
              className="inline-flex items-center gap-gutter-xs text-light-primary font-label text-label-lg hover:underline cursor-pointer"
            >
              <span>Xem tất cả</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md">
            {STRAIN_CATEGORIES.map((strain) => (
              <button
                key={strain.id}
                type="button"
                onClick={() => onSelectStrain(strain.id)}
                className="group bg-light-surface rounded-lg border border-light-outline-variant p-gutter-md hover:border-ocean-blue transition-colors duration-state-change flex items-center gap-gutter-md text-left cursor-pointer"
              >
                <SafeImage
                  src={strain.image}
                  alt={strain.name}
                  className="w-16 h-16 rounded-md object-cover shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="font-title text-title-md text-light-on-surface group-hover:text-light-primary truncate">
                    {strain.name}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {strain.count} sản phẩm
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* SẢN PHẨM NỔI BẬT */}
        <section className="max-w-7xl mx-auto px-gutter-lg pb-section">
          <div className="flex items-end justify-between gap-gutter-md mb-gutter-lg">
            <div>
              <h2 className="font-headline text-headline-lg text-light-on-surface">Sản Phẩm Nổi Bật</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Cá giống tuyển chọn vây to, form chuẩn, màu sắc rực rỡ
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectStrain('all')}
              className="text-light-primary font-label text-label-lg hover:underline cursor-pointer"
            >
              Xem thêm
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {featured.map((product) => (
              <article
                key={product.id}
                className="bg-light-surface rounded-lg border border-light-outline-variant p-gutter-md shadow-sm hover:shadow-md transition-shadow duration-surface-enter flex flex-col gap-gutter-md h-full"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="relative overflow-hidden rounded-md aspect-[4/3] bg-light-surface-container block w-full cursor-pointer group"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                  />
                  <ProductBadge product={product} />
                </button>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-secondary">{product.strain}</span>
                  <h3 className="font-title text-title-lg text-light-on-surface">{product.shortName}</h3>
                  <p className="font-mono text-mono-md text-light-primary tabular-nums">
                    {formatVND(product.price)} / {product.unit}
                  </p>
                </div>
                <footer className="mt-auto pt-gutter-sm">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="w-full inline-flex items-center justify-center px-gutter-md py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-ocean-blue transition-colors duration-state-change cursor-pointer"
                  >
                    Xem chi tiết
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </section>

        {/* CÁ BÁN CHẠY */}
        <section className="bg-light-surface-container py-section border-y border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-gutter-lg">
            <div className="flex items-end justify-between gap-gutter-md mb-gutter-lg">
              <div>
                <h2 className="font-headline text-headline-lg text-light-on-surface">Cá Bán Chạy Nhất</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Những dòng Guppy dễ nuôi, sinh sản khỏe được khách hàng đặt nhiều nhất tuần qua
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectStrain('all')}
                className="text-light-primary font-label text-label-lg hover:underline cursor-pointer"
              >
                Xem bảng xếp hạng
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              {bestSellers.map((product) => (
                <article
                  key={product.id}
                  className="bg-light-surface rounded-lg border border-light-outline-variant p-gutter-md shadow-sm hover:shadow-md transition-shadow duration-surface-enter flex flex-col gap-gutter-md h-full"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="relative overflow-hidden rounded-md aspect-[4/3] bg-light-surface-container block w-full cursor-pointer group"
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                    />
                    <ProductBadge product={product} />
                  </button>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-secondary">{product.strain}</span>
                    <h3 className="font-title text-title-lg text-light-on-surface">{product.shortName}</h3>
                    <p className="font-mono text-mono-md text-light-primary tabular-nums">
                      {formatVND(product.price)} / {product.unit}
                    </p>
                  </div>
                  <footer className="mt-auto pt-gutter-sm">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="w-full inline-flex items-center justify-center px-gutter-md py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-ocean-blue transition-colors duration-state-change cursor-pointer"
                    >
                      Xem chi tiết
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CÁ MỚI VỀ & PHỤ KIỆN NUÔI CÁ */}
        <section className="max-w-7xl mx-auto px-gutter-lg py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Cá mới về */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="font-headline text-headline-lg text-light-on-surface">Cá Mới Về Tuần Này</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Đợt cá nhập trại mới đã dưỡng khỏe 14 ngày
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectStrain('all')}
                className="text-light-primary font-label text-label-lg hover:underline cursor-pointer"
              >
                Xem tất cả
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {newArrivals.map((product) => (
                <article
                  key={product.id}
                  className="bg-light-surface rounded-lg border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm hover:shadow-md transition-shadow duration-surface-enter"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="relative overflow-hidden rounded-md aspect-[4/3] block w-full cursor-pointer group"
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                    />
                    <ProductBadge product={product} />
                  </button>
                  <h3 className="font-title text-title-md text-light-on-surface">{product.shortName}</h3>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-mono-md text-light-primary tabular-nums">
                      {formatVND(product.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-label-lg font-label text-light-primary hover:underline cursor-pointer"
                    >
                      Chi tiết
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Phụ kiện nuôi cá */}
          <div className="lg:col-span-5 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <div>
              <span className="inline-flex px-2.5 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm mb-gutter-xs">
                Phụ kiện chuyên dụng
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">Phụ Kiện Nuôi Cá Guppy</h2>
            </div>
            <div className="overflow-hidden rounded-md aspect-[4/3] bg-light-surface-container">
              <SafeImage
                src={IMAGES.accessories}
                alt="Hồ kính siêu trong, lọc bio, đèn LED và thức ăn cho cá Guppy"
                className="w-full h-full object-cover"
              />
            </div>
            <ul className="flex flex-col gap-gutter-sm divide-y divide-light-outline-variant">
              {ACCESSORY_QUICK_LIST.map((acc) => {
                const fullAcc = PRODUCTS.find((p) => p.id === acc.id);
                return (
                  <li key={acc.id} className="pt-gutter-sm first:pt-0 flex items-center justify-between gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => fullAcc && onSelectProduct(fullAcc)}
                      className="font-body text-body-md text-light-on-surface hover:text-light-primary text-left cursor-pointer"
                    >
                      {acc.name}
                    </button>
                    <span className="font-mono text-mono-md text-light-primary tabular-nums shrink-0">
                      {formatVND(acc.price)}
                    </span>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              onClick={() => onSelectStrain('accessory')}
              className="mt-gutter-xs w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-surface-container text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-high transition-colors duration-state-change cursor-pointer"
            >
              <span>Xem toàn bộ phụ kiện</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
