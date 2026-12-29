import { useState, type FormEvent } from 'react';

export function ContactPage() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState('Tư vấn chọn dòng cá Guppy');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setError('Vui lòng điền họ tên, thông tin liên hệ và nội dung tin nhắn.');
      return;
    }
    setError('');
    setSubmitted(true);
    setName('');
    setContact('');
    setMessage('');
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-gutter-lg py-gutter-md md:py-gutter-xl pb-24 md:pb-gutter-xl">
      <div className="hidden md:block mb-gutter-xl">
        <h1 className="font-headline text-headline-lg text-light-on-surface">Liên Hệ GUPPY WORLD</h1>
        <p className="font-body text-body-md text-light-on-surface-variant mt-1">
          Ghé thăm showroom hoặc gửi câu hỏi để được chuyên gia thủy sinh tư vấn nhanh nhất
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-start">
        {/* THÔNG TIN & BẢN ĐỒ */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-sm md:gap-gutter-md">
            <h1 className="md:hidden font-headline text-headline-lg-mobile text-light-on-surface">
              Thông Tin Cửa Hàng
            </h1>
            <div className="flex items-start gap-gutter-md">
              <span className="material-symbols-outlined text-title-lg text-light-primary mt-0.5" aria-hidden="true">
                location_on
              </span>
              <div>
                <h2 className="font-title text-title-md text-light-on-surface">Địa chỉ cửa hàng</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  248 Nguyễn Thị Minh Khai, P. Võ Thị Sáu, Quận 3, TP. Hồ Chí Minh
                </p>
              </div>
            </div>
            <div className="flex items-start gap-gutter-md">
              <span className="material-symbols-outlined text-title-lg text-light-primary mt-0.5" aria-hidden="true">
                call
              </span>
              <div>
                <h2 className="font-title text-title-md text-light-on-surface">Hotline</h2>
                <p className="font-mono text-mono-md text-light-primary tabular-nums">0909 868 686</p>
              </div>
            </div>
            <div className="flex items-start gap-gutter-md">
              <span className="material-symbols-outlined text-title-lg text-light-primary mt-0.5" aria-hidden="true">
                mail
              </span>
              <div>
                <h2 className="font-title text-title-md text-light-on-surface">Email</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">hello@guppyworld.vn</p>
              </div>
            </div>
          </div>

          {/* Bản đồ trực quan */}
          <div className="bg-light-surface rounded-xl border border-light-outline-variant overflow-hidden">
            <div className="relative bg-light-primary-container/40 h-40 md:h-64 flex flex-col items-center justify-center p-gutter-md md:p-gutter-lg text-center">
              <div className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shadow-md mb-gutter-sm">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  location_on
                </span>
              </div>
              <p className="font-title text-title-md text-deep-navy">GUPPY WORLD Showroom</p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                248 Nguyễn Thị Minh Khai, Quận 3, TP.HCM
              </p>
              <span className="mt-gutter-sm px-3 py-1 rounded-full bg-light-surface border border-light-outline-variant font-label text-label-sm text-light-primary">
                Mở cửa 08:30 – 21:00 mỗi ngày
              </span>
            </div>
          </div>
        </div>

        {/* FORM LIÊN HỆ */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-md md:p-gutter-xl flex flex-col gap-gutter-sm md:gap-gutter-md"
        >
          <h2 className="font-headline text-title-lg md:text-headline-md text-light-on-surface">
            Gửi Tin Nhắn Cho Chúng Tôi
          </h2>

          {submitted && (
            <div
              role="status"
              className="rounded-lg bg-light-secondary-container text-light-on-secondary-container px-gutter-md py-3 font-body text-body-md flex items-center gap-gutter-sm"
            >
              <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
                check_circle
              </span>
              <span>Cảm ơn bạn đã liên hệ! Đội ngũ GUPPY WORLD sẽ phản hồi trong vòng 30 phút.</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm md:gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">Họ và tên</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nhập họ tên của bạn"
                className="rounded-md border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md focus:outline-none focus:border-ocean-blue focus:ring-1 focus:ring-ocean-blue"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">Số điện thoại / Email</span>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="0909 xxx xxx hoặc email"
                className="rounded-md border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md focus:outline-none focus:border-ocean-blue focus:ring-1 focus:ring-ocean-blue"
              />
            </label>
          </div>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">Chủ đề cần hỗ trợ</span>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="rounded-md border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md focus:outline-none focus:border-ocean-blue focus:ring-1 focus:ring-ocean-blue"
            >
              <option>Tư vấn chọn dòng cá Guppy</option>
              <option>Hỏi về đơn hàng &amp; vận chuyển</option>
              <option>Hỗ trợ kỹ thuật nuôi cá &amp; xử lý nước</option>
              <option>Hợp tác nhập sỉ trại cá</option>
            </select>
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">Nội dung tin nhắn</span>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Nhập câu hỏi hoặc yêu cầu của bạn..."
              className="rounded-md border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md focus:outline-none focus:border-ocean-blue focus:ring-1 focus:ring-ocean-blue"
            />
          </label>

          {error && (
            <p role="alert" className="font-body text-body-md text-light-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full md:w-auto md:self-start inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-ocean-blue transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              send
            </span>
            <span>Gửi tin nhắn</span>
          </button>
        </form>
      </div>
    </main>
  );
}
