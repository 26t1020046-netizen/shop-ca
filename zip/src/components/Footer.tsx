import type { PageRoute, StrainName } from '../types';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onSelectStrain: (strain: StrainName | 'all' | 'accessory') => void;
}

export function Footer({ currentPage, onNavigate, onSelectStrain }: FooterProps) {
  const isCompact =
    currentPage === 'cart' ||
    currentPage === 'checkout' ||
    currentPage === 'about' ||
    currentPage === 'contact';

  if (isCompact) {
    return (
      <footer className="bg-deep-navy text-pure-white mt-auto hidden md:block">
        <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-xl flex flex-col md:flex-row items-center justify-between gap-gutter-md">
          <span className="font-headline text-title-lg text-pure-white">
            GUPPY WORLD – THE WORLD OF GUPPY FISH
          </span>
          <span className="font-body text-body-md text-soft-slate">
            {currentPage === 'checkout'
              ? 'Bảo hành cá sống khỏe 100% khi giao nhận • Hotline: 0909 868 686'
              : '248 Nguyễn Thị Minh Khai, Q.3, TP.HCM • Hotline: 0909 868 686'}
          </span>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-deep-navy text-pure-white mt-auto hidden md:block">
      <div className="max-w-7xl mx-auto px-gutter-lg py-section grid grid-cols-1 md:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md">
          <BrandLogo variant="footer" />
          <p className="font-body text-body-md text-soft-slate">
            Hệ thống trại giống và cửa hàng cá cảnh bảy màu thuần chủng hàng đầu Việt Nam.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-pure-white">Dòng Cá Phổ Biến</h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-soft-slate">
            <li>
              <button
                type="button"
                onClick={() => onSelectStrain('Blue Grass')}
                className="hover:text-pure-white text-left cursor-pointer"
              >
                Blue Grass &amp; Red Dragon
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectStrain('Full Red')}
                className="hover:text-pure-white text-left cursor-pointer"
              >
                Full Red &amp; Moscow Blue
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectStrain('Koi Guppy')}
                className="hover:text-pure-white text-left cursor-pointer"
              >
                Koi Guppy &amp; Dumbo Ear
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectStrain('Yellow Cobra')}
                className="hover:text-pure-white text-left cursor-pointer"
              >
                Yellow Cobra &amp; Albino
              </button>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-pure-white">Liên Kết Nhanh</h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-soft-slate">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="hover:text-pure-white text-left cursor-pointer"
              >
                Về GUPPY WORLD
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('cart')}
                className="hover:text-pure-white text-left cursor-pointer"
              >
                Giỏ hàng của bạn
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('checkout')}
                className="hover:text-pure-white text-left cursor-pointer"
              >
                Thanh toán &amp; Vận chuyển
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="hover:text-pure-white text-left cursor-pointer"
              >
                Liên hệ tư vấn
              </button>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-title text-title-md text-pure-white">Thông Tin Cửa Hàng</h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-soft-slate">
            <li>248 Nguyễn Thị Minh Khai, Q.3, TP.HCM</li>
            <li>Hotline: 0909 868 686</li>
            <li>Email: hello@guppyworld.vn</li>
            <li>Mở cửa: 08:30 – 21:00 (Thứ 2 – CN)</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-pure-white/15 py-gutter-md text-center font-body text-body-md text-soft-slate">
        © 2026 GUPPY WORLD – THE WORLD OF GUPPY FISH. Bảo lưu mọi quyền.
      </div>
    </footer>
  );
}
