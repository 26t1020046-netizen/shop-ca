import { useState, type FormEvent } from 'react';
import type { UserProfile } from '../types';

interface AuthModalProps {
  mode: 'login' | 'register';
  onClose: () => void;
  onSwitchMode: (mode: 'login' | 'register') => void;
  onSuccess: (user: UserProfile) => void;
}

export function AuthModal({ mode, onClose, onSwitchMode, onSuccess }: AuthModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Vui lòng nhập đầy đủ email và mật khẩu.');
      return;
    }
    if (mode === 'register' && !name.trim()) {
      setError('Vui lòng nhập họ và tên của bạn.');
      return;
    }
    if (password.length < 6) {
      setError('Mật khẩu cần ít nhất 6 ký tự.');
      return;
    }

    const displayName =
      mode === 'register'
        ? name.trim()
        : email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

    onSuccess({
      name: displayName,
      email: email.trim(),
      phone: phone.trim() || undefined,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-deep-navy/50 p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface rounded-xl border border-light-outline-variant w-full max-w-md p-gutter-lg sm:p-gutter-xl shadow-lg flex flex-col gap-gutter-md">
        <div className="flex items-start justify-between gap-gutter-md">
          <div>
            <h2 id="auth-modal-title" className="font-headline text-headline-md text-light-on-surface">
              {mode === 'login' ? 'Đăng nhập GUPPY WORLD' : 'Tạo tài khoản mới'}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              {mode === 'login'
                ? 'Theo dõi đơn hàng và nhận ưu đãi thành viên'
                : 'Đăng ký nhanh để lưu địa chỉ giao cá hỏa tốc'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          {mode === 'register' && (
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">Họ và tên</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nguyễn Minh Tuấn"
                className="rounded-md border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md focus:outline-none focus:border-ocean-blue focus:ring-1 focus:ring-ocean-blue"
              />
            </label>
          )}
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ban@email.com"
              className="rounded-md border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md focus:outline-none focus:border-ocean-blue focus:ring-1 focus:ring-ocean-blue"
            />
          </label>
          {mode === 'register' && (
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">Số điện thoại (tùy chọn)</span>
              <input
                type="tel"
                inputMode="numeric"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0909 123 456"
                className="rounded-md border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md focus:outline-none focus:border-ocean-blue focus:ring-1 focus:ring-ocean-blue"
              />
            </label>
          )}
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">Mật khẩu</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ít nhất 6 ký tự"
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
            className="w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-ocean-blue transition-colors duration-state-change cursor-pointer"
          >
            {mode === 'login' ? 'Đăng nhập' : 'Đăng ký ngay'}
          </button>
        </form>

        <div className="border-t border-light-outline-variant pt-gutter-md text-center font-body text-body-md text-light-on-surface-variant">
          {mode === 'login' ? (
            <>
              Chưa có tài khoản?{' '}
              <button
                type="button"
                onClick={() => {
                  setError('');
                  onSwitchMode('register');
                }}
                className="font-label text-light-primary hover:underline cursor-pointer"
              >
                Đăng ký
              </button>
            </>
          ) : (
            <>
              Đã có tài khoản?{' '}
              <button
                type="button"
                onClick={() => {
                  setError('');
                  onSwitchMode('login');
                }}
                className="font-label text-light-primary hover:underline cursor-pointer"
              >
                Đăng nhập
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
