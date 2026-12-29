import { useState, type FormEvent } from 'react';
import { SHIPPING_FEE, formatVND } from '../data/catalog';
import { SafeImage } from '../components/SafeImage';
import type { CartItem, OrderConfirmation, PageRoute, UserProfile } from '../types';

interface CheckoutPageProps {
  items: CartItem[];
  user: UserProfile | null;
  onNavigate: (page: PageRoute) => void;
  onCompleteOrder: (order: OrderConfirmation) => void;
}

type PaymentMethod = 'cod' | 'vietqr' | 'ewallet';

const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  title: string;
  desc: string;
}[] = [
  {
    id: 'cod',
    title: 'Thanh toán khi nhận cá (COD)',
    desc: 'Kiểm tra cá khỏe mạnh trước khi thanh toán cho shipper',
  },
  {
    id: 'vietqr',
    title: 'Chuyển khoản ngân hàng (VietQR)',
    desc: 'Quét mã QR xác nhận đơn hàng tức thì',
  },
  {
    id: 'ewallet',
    title: 'Ví điện tử MoMo / VNPay',
    desc: 'Thanh toán nhanh chóng, an toàn',
  },
];

export function CheckoutPage({ items, user, onNavigate, onCompleteOrder }: CheckoutPageProps) {
  const [customerName, setCustomerName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderConfirmation | null>(null);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = items.length > 0 ? SHIPPING_FEE : 0;
  const total = subtotal + shippingFee;

  const handleSubmit = (e?: FormEvent) => {
    e?.preventDefault();
    if (items.length === 0) {
      setError('Giỏ hàng đang trống. Vui lòng chọn sản phẩm trước khi đặt hàng.');
      return;
    }
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setError('Vui lòng nhập đầy đủ họ tên, số điện thoại và địa chỉ nhận cá.');
      return;
    }

    setError('');
    const orderCode = `GW-${Math.floor(100000 + Math.random() * 900000)}`;
    const order: OrderConfirmation = {
      code: orderCode,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      note: note.trim(),
      paymentMethod,
      items: [...items],
      subtotal,
      shippingFee,
      total,
      createdAt: new Date().toLocaleString('vi-VN'),
    };
    setConfirmedOrder(order);
    onCompleteOrder(order);
  };

  if (confirmedOrder) {
    const paymentLabel =
      PAYMENT_OPTIONS.find((p) => p.id === confirmedOrder.paymentMethod)?.title ?? 'COD';
    return (
      <main className="flex-1 max-w-3xl w-full mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl">
        <div className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-col items-center text-center gap-gutter-sm">
            <div className="w-14 h-14 rounded-full bg-light-secondary-container text-light-secondary flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
                check_circle
              </span>
            </div>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Đặt Hàng Thành Công!
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              Cảm ơn <strong className="text-light-on-surface">{confirmedOrder.customerName}</strong> đã đặt cá tại
              GUPPY WORLD. Trại sẽ liên hệ xác nhận và đóng gói oxy trước khi giao.
            </p>
            <p className="font-mono text-title-md text-light-primary tabular-nums mt-1">
              Mã đơn hàng: {confirmedOrder.code}
            </p>
          </div>

          <div className="bg-light-surface-container rounded-lg p-gutter-md flex flex-col gap-gutter-xs font-body text-body-md">
            <p>
              <strong className="text-light-on-surface">Người nhận:</strong> {confirmedOrder.customerName} •{' '}
              <span className="font-mono tabular-nums">{confirmedOrder.phone}</span>
            </p>
            <p>
              <strong className="text-light-on-surface">Địa chỉ:</strong> {confirmedOrder.address}
            </p>
            <p>
              <strong className="text-light-on-surface">Thanh toán:</strong> {paymentLabel}
            </p>
            {confirmedOrder.note && (
              <p>
                <strong className="text-light-on-surface">Ghi chú:</strong> {confirmedOrder.note}
              </p>
            )}
          </div>

          <div className="divide-y divide-light-outline-variant border-y border-light-outline-variant">
            {confirmedOrder.items.map((item) => (
              <div
                key={`${item.productId}-${item.variantId}`}
                className="py-gutter-sm flex items-center justify-between gap-gutter-sm"
              >
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-md object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-title text-title-md text-light-on-surface truncate">{item.name}</p>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      SL: {item.quantity} {item.unitLabel}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">
                  {formatVND(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <span className="font-title text-title-lg text-light-on-surface">Tổng thanh toán</span>
            <span className="font-mono text-headline-md text-light-primary tabular-nums">
              {formatVND(confirmedOrder.total)}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex-1 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-ocean-blue transition-colors cursor-pointer"
            >
              Về trang chủ
            </button>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="flex-1 py-3 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-lg hover:bg-light-surface-container transition-colors cursor-pointer"
            >
              Tiếp tục khám phá
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <>
      <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-gutter-lg py-gutter-md md:py-gutter-xl pb-24 md:pb-gutter-xl">
        <h1 className="hidden md:block font-headline text-headline-lg text-light-on-surface mb-gutter-xl">
          Thanh Toán Đơn Hàng
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-start">
          {/* FORM THÔNG TIN */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 flex flex-col gap-gutter-md md:gap-gutter-lg">
            <section className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-md md:p-gutter-xl flex flex-col gap-gutter-sm md:gap-gutter-md">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface">
                Thông Tin Giao Hàng
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm md:gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-light-on-surface">Họ và tên</span>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nguyễn Minh Tuấn"
                    className="rounded-md border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md focus:outline-none focus:border-ocean-blue focus:ring-1 focus:ring-ocean-blue"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-light-on-surface">Số điện thoại</span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0909 123 456"
                    className="rounded-md border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md focus:outline-none focus:border-ocean-blue focus:ring-1 focus:ring-ocean-blue"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-light-on-surface">Địa chỉ nhận cá chi tiết</span>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/thành phố"
                  className="rounded-md border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md focus:outline-none focus:border-ocean-blue focus:ring-1 focus:ring-ocean-blue"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-light-on-surface">
                  Ghi chú giao hàng (tùy chọn)
                </span>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ví dụ: Giao giờ hành chính, gọi trước 15 phút"
                  className="rounded-md border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md focus:outline-none focus:border-ocean-blue focus:ring-1 focus:ring-ocean-blue"
                />
              </label>
            </section>

            <section className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-md md:p-gutter-xl flex flex-col gap-gutter-sm md:gap-gutter-md">
              <h2 className="font-headline text-title-lg md:text-headline-md text-light-on-surface">
                Phương Thức Thanh Toán
              </h2>
              <div className="flex flex-col gap-gutter-sm">
                {PAYMENT_OPTIONS.map((opt) => {
                  const isSelected = paymentMethod === opt.id;
                  return (
                    <label
                      key={opt.id}
                      className={`flex items-center gap-gutter-md p-3 md:p-gutter-md rounded-lg cursor-pointer transition-colors ${
                        isSelected
                          ? 'border-2 border-light-primary bg-light-primary-container/30'
                          : 'border border-light-outline-variant bg-light-surface hover:bg-light-surface-container'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={opt.id}
                        checked={isSelected}
                        onChange={() => setPaymentMethod(opt.id)}
                        className="text-light-primary focus:ring-ocean-blue accent-light-primary"
                      />
                      <div>
                        <span className="block font-title text-title-md text-light-on-surface">{opt.title}</span>
                        <span className="font-body text-body-md text-light-on-surface-variant">{opt.desc}</span>
                      </div>
                    </label>
                  );
                })}
              </div>

              {paymentMethod === 'vietqr' && (
                <div className="bg-light-surface-container rounded-lg p-gutter-md font-body text-body-md text-light-on-surface flex flex-col gap-1">
                  <p className="font-title text-title-md text-deep-navy">Thông tin chuyển khoản VietQR</p>
                  <p>
                    Ngân hàng: <strong>Vietcombank – CN TP.HCM</strong>
                  </p>
                  <p>
                    Số tài khoản: <span className="font-mono tabular-nums font-medium">0071 0086 8686 8</span>
                  </p>
                  <p>
                    Chủ tài khoản: <strong>CONG TY GUPPY WORLD</strong>
                  </p>
                  <p className="text-light-on-surface-variant">
                    Nội dung: Số điện thoại đặt hàng + GW
                  </p>
                </div>
              )}

              {error && (
                <p role="alert" className="font-body text-body-md text-light-error">
                  {error}
                </p>
              )}
            </section>
          </form>

          {/* THÔNG TIN ĐƠN HÀNG */}
          <aside className="lg:col-span-5 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-md md:p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="hidden md:block font-headline text-headline-md text-light-on-surface">
              Thông Tin Đơn Hàng
            </h2>
            <div className="hidden md:block divide-y divide-light-outline-variant">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="py-gutter-sm flex items-center justify-between gap-gutter-sm"
                >
                  <div className="flex items-center gap-gutter-sm min-w-0">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded-md object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-title text-title-md text-light-on-surface truncate">{item.name}</p>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        SL: {item.quantity} {item.unitLabel}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">
                    {formatVND(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="md:border-t border-light-outline-variant md:pt-gutter-md flex flex-col gap-gutter-xs">
              <div className="hidden md:flex justify-between font-body text-body-md text-light-on-surface-variant">
                <span>Tạm tính</span>
                <span className="font-mono tabular-nums">{formatVND(subtotal)}</span>
              </div>
              <div className="hidden md:flex justify-between font-body text-body-md text-light-on-surface-variant">
                <span>Phí giao hàng hỏa tốc</span>
                <span className="font-mono tabular-nums">{formatVND(shippingFee)}</span>
              </div>
              <div className="flex items-center justify-between md:pt-gutter-sm font-title text-title-md md:text-title-lg text-light-on-surface">
                <span className="md:hidden">Tổng đơn hàng ({totalCount} sản phẩm)</span>
                <span className="hidden md:inline">Tổng thanh toán</span>
                <span className="font-mono text-title-lg md:text-headline-md text-light-primary tabular-nums">
                  {formatVND(total)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleSubmit()}
              className="hidden md:inline-flex mt-gutter-sm w-full items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-ocean-blue transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                check_circle
              </span>
              <span>Xác nhận đặt hàng</span>
            </button>
          </aside>
        </div>
      </main>

      {/* MOBILE STICKY BOTTOM BAR */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-light-surface border-t border-light-outline-variant px-gutter-md py-3">
        <button
          type="button"
          onClick={() => handleSubmit()}
          className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg cursor-pointer"
        >
          Xác nhận đặt hàng
        </button>
      </div>
    </>
  );
}
