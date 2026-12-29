import { IMAGES } from '../data/catalog';
import { SafeImage } from '../components/SafeImage';

export function AboutPage() {
  return (
    <main className="flex-1 pb-24 md:pb-0">
      {/* MOBILE ABOUT */}
      <div className="md:hidden px-gutter-md py-gutter-md flex flex-col gap-gutter-md">
        <div className="rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface">
          <SafeImage
            src={IMAGES.showroom}
            alt="Cửa hàng và hệ thống hồ cá GUPPY WORLD"
            className="w-full aspect-video object-cover"
          />
        </div>

        <section className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
          <h1 className="font-headline text-headline-lg-mobile text-light-on-surface">
            Câu Chuyện Thương Hiệu
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            GUPPY WORLD – THE WORLD OF GUPPY FISH là trại cá và showroom chuyên dòng cá bảy màu thuần chủng tại TP.HCM,
            tuyển chọn nguồn gen chuẩn từ Thái Lan và Nhật Bản.
          </p>
        </section>

        <section className="grid grid-cols-2 gap-gutter-sm">
          <div className="bg-light-surface rounded-lg border border-light-outline-variant p-gutter-md">
            <span className="font-headline text-headline-md text-light-primary tabular-nums">120+</span>
            <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">Hồ kính dưỡng cá</p>
          </div>
          <div className="bg-light-surface rounded-lg border border-light-outline-variant p-gutter-md">
            <span className="font-headline text-headline-md text-light-primary tabular-nums">20+</span>
            <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">Dòng thuần chủng</p>
          </div>
          <div className="bg-light-surface rounded-lg border border-light-outline-variant p-gutter-md">
            <span className="font-headline text-headline-md text-light-primary tabular-nums">99.4%</span>
            <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">Tỉ lệ cá sống khỏe</p>
          </div>
          <div className="bg-light-surface rounded-lg border border-light-outline-variant p-gutter-md">
            <span className="font-headline text-headline-md text-light-primary tabular-nums">15.000+</span>
            <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">Khách hàng tin tưởng</p>
          </div>
        </section>

        <section className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-lg text-light-on-surface">Cam Kết Chất Lượng</h2>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-light-on-surface-variant">
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-light-primary text-title-md" aria-hidden="true">
                verified
              </span>
              <span>100% cá thuần chủng, đúng dòng</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-light-secondary text-title-md" aria-hidden="true">
                health_and_safety
              </span>
              <span>Bảo hành cá sống khỏe khi giao nhận</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-light-primary text-title-md" aria-hidden="true">
                support_agent
              </span>
              <span>Tư vấn kỹ thuật nuôi trọn đời</span>
            </li>
          </ul>
        </section>
      </div>

      {/* DESKTOP ABOUT */}
      <div className="hidden md:block">
        <section className="max-w-7xl mx-auto px-gutter-lg py-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
              Về GUPPY WORLD
            </span>
            <h1 className="font-headline text-display-lg text-light-on-surface text-balance">
              Thế Giới Cá Bảy Màu Thuần Chủng Dành Cho Người Đam Mê
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Thành lập từ niềm đam mê thủy sinh năm 2020, GUPPY WORLD – THE WORLD OF GUPPY FISH là không gian kết nối
              cộng đồng yêu cá bảy màu với những dòng giống chuẩn mực, khỏe mạnh và rực rỡ nhất.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface">
              <SafeImage
                src={IMAGES.showroom}
                alt="Không gian cửa hàng và hệ thống hồ cá Guppy tại GUPPY WORLD"
                className="w-full aspect-video object-cover"
              />
            </div>
          </div>
        </section>

        <section className="bg-light-surface border-y border-light-outline-variant py-section">
          <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-center">
            <div className="flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg text-light-on-surface">Câu Chuyện Thương Hiệu</h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Bắt đầu từ một phòng nuôi nhỏ với 12 hồ kính tại Quận 3, đội ngũ kỹ thuật của GUPPY WORLD đã dành hơn 6
                năm nghiên cứu nguồn gen thuần chủng từ các trại cá danh tiếng tại Thái Lan, Nhật Bản và Đài Loan.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Mỗi chú cá trước khi xuất trại đều trải qua quy trình dưỡng nước sạch 14 ngày, kiểm tra tỉ lệ vây đuôi,
                độ ổn định màu sắc và khả năng thích nghi với môi trường nước máy đã khử clo tại Việt Nam.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-gutter-md">
              <div className="bg-light-surface-container rounded-lg p-gutter-lg">
                <span className="font-headline text-headline-lg text-light-primary tabular-nums">120+</span>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Hồ kính dưỡng cá chuẩn vi sinh
                </p>
              </div>
              <div className="bg-light-surface-container rounded-lg p-gutter-lg">
                <span className="font-headline text-headline-lg text-light-primary tabular-nums">20+</span>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Dòng Guppy thuần chủng chọn lọc
                </p>
              </div>
              <div className="bg-light-surface-container rounded-lg p-gutter-lg">
                <span className="font-headline text-headline-lg text-light-primary tabular-nums">99.4%</span>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Tỉ lệ cá sống khỏe khi giao tỉnh
                </p>
              </div>
              <div className="bg-light-surface-container rounded-lg p-gutter-lg">
                <span className="font-headline text-headline-lg text-light-primary tabular-nums">15.000+</span>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Người chơi cá cảnh tin tưởng
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-gutter-lg py-section">
          <h2 className="font-headline text-headline-lg text-light-on-surface mb-gutter-xl">
            Cam Kết Chất Lượng Từ GUPPY WORLD
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <article className="bg-light-surface rounded-lg border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="material-symbols-outlined text-headline-lg text-light-primary" aria-hidden="true">
                verified
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface">100% Cá Thuần Chủng</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Cam kết đúng dòng, đúng gen, cá sinh sản ra đời con giữ chuẩn màu và form vây.
              </p>
            </article>
            <article className="bg-light-surface rounded-lg border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="material-symbols-outlined text-headline-lg text-light-secondary" aria-hidden="true">
                health_and_safety
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface">Bảo Hành Sống Khỏe</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Đóng gói túi oxy y tế và thùng cách nhiệt. Hoàn tiền 100% nếu cá gặp sự cố vận chuyển.
              </p>
            </article>
            <article className="bg-light-surface rounded-lg border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="material-symbols-outlined text-headline-lg text-light-primary" aria-hidden="true">
                support_agent
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface">Tư Vấn Kỹ Thuật Trọn Đời</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Hướng dẫn xử lý nước, chọn lọc thức ăn và chăm sóc cá bột 24/7 cùng chuyên gia.
              </p>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
