import { useMemo, useState } from 'react';
import { CATALOG_CORE_IDS, PRODUCTS, STRAIN_CATEGORIES, formatVND } from '../data/catalog';
import { SafeImage } from '../components/SafeImage';
import type { Product, StrainName } from '../types';

interface ProductsPageProps {
  selectedStrain: StrainName | 'all' | 'accessory';
  onStrainChange: (strain: StrainName | 'all' | 'accessory') => void;
  searchQuery: string;
  onClearSearch: () => void;
  onSelectProduct: (product: Product) => void;
}

type PriceFilter = 'all' | 'under170' | '170to220' | 'above220';
type SortMode = 'featured' | 'price-asc' | 'price-desc' | 'newest';

const MOBILE_CHIP_LABELS: Record<StrainName, string> = {
  'Blue Grass': 'Blue Grass',
  'Red Dragon': 'Red Dragon',
  'Yellow Cobra': 'Yellow Cobra',
  'Moscow Blue': 'Moscow Blue',
  'Full Red': 'Full Red',
  'Koi Guppy': 'Koi Guppy',
  'Dumbo Ear': 'Dumbo Ear',
  'Albino Guppy': 'Albino',
};

export function ProductsPage({
  selectedStrain,
  onStrainChange,
  searchQuery,
  onClearSearch,
  onSelectProduct,
}: ProductsPageProps) {
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [sortMode, setSortMode] = useState<SortMode>('featured');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    // Base pool: show all matching items when searching, sorting by newest, or viewing accessories;
    // otherwise display the 8 core purebred lines matching the Stitch catalog page.
    let pool: Product[];
    if (selectedStrain === 'accessory') {
      pool = PRODUCTS.filter((p) => p.category === 'accessory');
    } else if (q || sortMode === 'newest') {
      pool = PRODUCTS;
    } else {
      pool = CATALOG_CORE_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
        (p): p is Product => Boolean(p)
      );
    }

    let result = pool.filter((product) => {
      if (selectedStrain !== 'all' && selectedStrain !== 'accessory' && product.strain !== selectedStrain) {
        return false;
      }

      if (q) {
        const hay = `${product.name} ${product.shortName} ${product.strain} ${product.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (priceFilter === 'under170' && product.price >= 170000) return false;
      if (priceFilter === '170to220' && (product.price < 170000 || product.price > 220000)) return false;
      if (priceFilter === 'above220' && product.price <= 220000) return false;

      return true;
    });

    if (sortMode === 'price-asc') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortMode === 'price-desc') {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortMode === 'newest') {
      result = [...result].sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
    }

    return result;
  }, [selectedStrain, priceFilter, sortMode, searchQuery]);

  const subtitleText =
    selectedStrain === 'accessory'
      ? `Hiển thị ${filteredProducts.length} phụ kiện nuôi cá Guppy`
      : searchQuery.trim()
      ? `Tìm thấy ${filteredProducts.length} sản phẩm cho "${searchQuery.trim()}"`
      : `Hiển thị ${filteredProducts.length} dòng cá thuần chủng đang sẵn sàng tại trại GUPPY WORLD`;

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-gutter-lg py-gutter-md md:py-gutter-xl pb-24 md:pb-gutter-xl">
      {/* MOBILE TITLE & FILTERS */}
      <div className="md:hidden flex flex-col gap-gutter-md mb-gutter-md">
        <h1 className="font-headline text-headline-lg-mobile text-light-on-surface">
          {selectedStrain === 'accessory' ? 'Phụ Kiện Nuôi Cá' : 'Danh Sách Cá Guppy'}
        </h1>

        {/* Horizontal Filter Chips */}
        <div className="flex items-center gap-gutter-xs overflow-x-auto no-scrollbar pb-1 -mx-gutter-md px-gutter-md">
          <button
            type="button"
            onClick={() => onStrainChange('all')}
            className={`shrink-0 px-3 py-1.5 rounded-full font-label text-label-sm border cursor-pointer ${
              selectedStrain === 'all'
                ? 'bg-light-primary text-light-on-primary border-light-primary'
                : 'bg-light-surface border-light-outline-variant text-light-on-surface'
            }`}
          >
            Tất cả
          </button>
          {STRAIN_CATEGORIES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => onStrainChange(s.id)}
              className={`shrink-0 px-3 py-1.5 rounded-full font-label text-label-sm border cursor-pointer ${
                selectedStrain === s.id
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'bg-light-surface border-light-outline-variant text-light-on-surface'
              }`}
            >
              {MOBILE_CHIP_LABELS[s.id]}
            </button>
          ))}
          <button
            type="button"
            onClick={() => onStrainChange('accessory')}
            className={`shrink-0 px-3 py-1.5 rounded-full font-label text-label-sm border cursor-pointer ${
              selectedStrain === 'accessory'
                ? 'bg-light-primary text-light-on-primary border-light-primary'
                : 'bg-light-surface border-light-outline-variant text-light-on-surface'
            }`}
          >
            Phụ kiện
          </button>
        </div>

        {/* Price & Sort Row */}
        <div className="grid grid-cols-2 gap-gutter-sm">
          <select
            aria-label="Lọc theo giá"
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value as PriceFilter)}
            className="rounded-full bg-light-surface border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface focus:outline-none focus:border-ocean-blue"
          >
            <option value="all">Tất cả mức giá</option>
            <option value="under170">Dưới 170.000đ</option>
            <option value="170to220">170.000đ – 220.000đ</option>
            <option value="above220">Trên 220.000đ</option>
          </select>
          <select
            aria-label="Sắp xếp"
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as SortMode)}
            className="rounded-full bg-light-surface border border-light-outline-variant px-3 py-2 font-body text-body-md text-light-on-surface focus:outline-none focus:border-ocean-blue"
          >
            <option value="featured">Nổi bật nhất</option>
            <option value="price-asc">Giá tăng dần</option>
            <option value="price-desc">Giá giảm dần</option>
            <option value="newest">Cá mới về</option>
          </select>
        </div>
      </div>

      {/* DESKTOP HEADING & SORT BAR */}
      <div className="hidden md:flex md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            {selectedStrain === 'accessory' ? 'Phụ Kiện Nuôi Cá Guppy' : 'Bộ Sưu Tập Cá Bảy Màu Guppy'}
          </h1>
          <div className="flex items-center gap-gutter-sm mt-1">
            <p className="font-body text-body-md text-light-on-surface-variant">{subtitleText}</p>
            {searchQuery.trim() && (
              <button
                type="button"
                onClick={onClearSearch}
                className="font-label text-label-sm text-light-primary hover:underline cursor-pointer"
              >
                Xóa tìm kiếm
              </button>
            )}
          </div>
        </div>
        <div className="flex items-center gap-gutter-sm shrink-0">
          <label htmlFor="sort-select" className="font-label text-label-lg text-light-on-surface-variant">
            Sắp xếp:
          </label>
          <select
            id="sort-select"
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as SortMode)}
            className="rounded-full bg-light-surface border border-light-outline-variant px-gutter-md py-2 font-body text-body-md text-light-on-surface focus:outline-none focus:border-ocean-blue focus:ring-1 focus:ring-ocean-blue"
          >
            <option value="featured">Nổi bật nhất</option>
            <option value="price-asc">Giá: Thấp đến cao</option>
            <option value="price-desc">Giá: Cao đến thấp</option>
            <option value="newest">Cá mới về</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* DESKTOP SIDEBAR FILTERS */}
        <aside className="hidden lg:flex lg:col-span-3 bg-light-surface rounded-lg border border-light-outline-variant p-gutter-lg flex-col gap-gutter-lg">
          <div>
            <h2 className="font-title text-title-md text-light-on-surface mb-gutter-md">Phân loại dòng cá</h2>
            <div className="flex flex-col gap-gutter-sm">
              <label className="flex items-center gap-gutter-sm cursor-pointer">
                <input
                  type="radio"
                  name="strain"
                  value="all"
                  checked={selectedStrain === 'all'}
                  onChange={() => onStrainChange('all')}
                  className="text-light-primary focus:ring-ocean-blue accent-light-primary"
                />
                <span className="font-body text-body-md text-light-on-surface">Tất cả dòng cá (8)</span>
              </label>
              {STRAIN_CATEGORIES.map((s) => (
                <label key={s.id} className="flex items-center gap-gutter-sm cursor-pointer">
                  <input
                    type="radio"
                    name="strain"
                    value={s.id}
                    checked={selectedStrain === s.id}
                    onChange={() => onStrainChange(s.id)}
                    className="text-light-primary focus:ring-ocean-blue accent-light-primary"
                  />
                  <span className="font-body text-body-md text-light-on-surface">{s.name}</span>
                </label>
              ))}
              <label className="flex items-center gap-gutter-sm cursor-pointer pt-1 border-t border-light-outline-variant/60">
                <input
                  type="radio"
                  name="strain"
                  value="accessory"
                  checked={selectedStrain === 'accessory'}
                  onChange={() => onStrainChange('accessory')}
                  className="text-light-primary focus:ring-ocean-blue accent-light-primary"
                />
                <span className="font-body text-body-md text-light-on-surface">Phụ kiện nuôi cá (3)</span>
              </label>
            </div>
          </div>

          <div className="border-t border-light-outline-variant pt-gutter-lg">
            <h2 className="font-title text-title-md text-light-on-surface mb-gutter-md">Khoảng giá</h2>
            <div className="flex flex-col gap-gutter-sm">
              {[
                { value: 'all', label: 'Tất cả mức giá' },
                { value: 'under170', label: 'Dưới 170.000đ' },
                { value: '170to220', label: '170.000đ – 220.000đ' },
                { value: 'above220', label: 'Trên 220.000đ' },
              ].map((opt) => (
                <label key={opt.value} className="flex items-center gap-gutter-sm cursor-pointer">
                  <input
                    type="radio"
                    name="price"
                    value={opt.value}
                    checked={priceFilter === opt.value}
                    onChange={() => setPriceFilter(opt.value as PriceFilter)}
                    className="text-light-primary focus:ring-ocean-blue accent-light-primary"
                  />
                  <span className="font-body text-body-md text-light-on-surface">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* PRODUCT GRID */}
        <section className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
              <span className="material-symbols-outlined text-[40px] text-light-outline" aria-hidden="true">
                search_off
              </span>
              <div>
                <h2 className="font-title text-title-lg text-light-on-surface">Không tìm thấy sản phẩm phù hợp</h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Hãy thử chọn dòng cá hoặc khoảng giá khác nhé.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onStrainChange('all');
                  setPriceFilter('all');
                  setSortMode('featured');
                  onClearSearch();
                }}
                className="px-gutter-lg py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-ocean-blue transition-colors cursor-pointer"
              >
                Đặt lại bộ lọc
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-gutter-sm md:gap-gutter-lg items-stretch">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="bg-light-surface rounded-lg border border-light-outline-variant p-2.5 md:p-gutter-md shadow-sm hover:shadow-md transition-shadow duration-surface-enter flex flex-col gap-gutter-xs md:gap-gutter-md h-full"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="overflow-hidden rounded-md aspect-[4/3] bg-light-surface-container block w-full cursor-pointer group"
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                    />
                  </button>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="hidden md:block font-label text-label-sm text-light-secondary">
                      {product.strain}
                    </span>
                    <h2 className="font-title text-body-md md:text-title-lg text-light-on-surface line-clamp-2">
                      {product.shortName}
                    </h2>
                    <p className="font-mono text-mono-md text-light-primary tabular-nums">
                      {formatVND(product.price)}
                      <span className="hidden md:inline"> / {product.unit}</span>
                    </p>
                  </div>
                  <footer className="mt-auto pt-1 md:pt-gutter-sm">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="w-full inline-flex items-center justify-center px-gutter-md py-2 md:py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm md:text-label-lg hover:bg-ocean-blue transition-colors duration-state-change cursor-pointer"
                    >
                      Xem chi tiết
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
