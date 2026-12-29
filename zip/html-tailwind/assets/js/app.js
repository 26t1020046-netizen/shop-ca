// Tailwind CDN config shared across all HTML pages
window.tailwind = window.tailwind || {};
window.tailwind.config = {
  theme: {
    extend: {
      colors: {
        'ocean-blue': '#087EBA',
        'aqua-teal': '#14B8A6',
        'deep-navy': '#12304A',
        'pure-white': '#FFFFFF',
        'soft-slate': '#F1F5F9',
        'coral-orange': '#FB923C',
        'light-primary': '#006495',
        'light-on-primary': '#FFFFFF',
        'light-primary-container': '#CBE6FF',
        'light-on-primary-container': '#001E30',
        'light-secondary': '#006B5F',
        'light-on-secondary': '#FFFFFF',
        'light-secondary-container': '#B4FFF1',
        'light-on-secondary-container': '#00201C',
        'light-tertiary': '#B95F01',
        'light-tertiary-container': '#FFEDE4',
        'light-on-tertiary-container': '#301400',
        'light-surface': '#FFFFFF',
        'light-on-surface': '#12304A',
        'light-surface-container-low': '#F8FAFC',
        'light-surface-container': '#F1F5F9',
        'light-surface-container-high': '#E2E8F0',
        'light-on-surface-variant': '#46617D',
        'light-outline': '#7893B2',
        'light-outline-variant': '#CBD5E1',
        'light-error': '#BA1A1A',
      },
      fontFamily: {
        display: ['"Instrument Sans"', 'sans-serif'],
        headline: ['"Instrument Sans"', 'sans-serif'],
        title: ['"Instrument Sans"', 'sans-serif'],
        body: ['"Alata"', 'sans-serif'],
        label: ['"Instrument Sans"', 'sans-serif'],
        mono: ['"Red Hat Mono"', 'monospace'],
      },
      borderRadius: {
        sm: '6px',
        DEFAULT: '10px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        full: '9999px',
      },
    },
  },
};

const GW_CART_KEY = 'guppy_world_html_cart_v1';
const GW_USER_KEY = 'guppy_world_html_user_v1';

window.gwGetCart = function () {
  try {
    const raw = localStorage.getItem(GW_CART_KEY);
    if (!raw) return [...window.GW_INITIAL_CART];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...window.GW_INITIAL_CART];
  } catch (e) {
    return [...window.GW_INITIAL_CART];
  }
};

window.gwSaveCart = function (cart) {
  try {
    localStorage.setItem(GW_CART_KEY, JSON.stringify(cart));
  } catch (e) {
    // ignore quota errors
  }
  window.gwSyncCartBadges();
};

window.gwAddToCart = function (product, variant, quantity) {
  const cart = window.gwGetCart();
  const idx = cart.findIndex((i) => i.productId === product.id && i.variantId === variant.id);
  if (idx >= 0) {
    cart[idx].quantity += quantity;
  } else {
    cart.push({
      productId: product.id,
      variantId: variant.id,
      variantLabel: variant.label,
      unitLabel: variant.unitLabel,
      name: product.name,
      strain: product.strain,
      image: product.image,
      price: variant.price,
      quantity,
    });
  }
  window.gwSaveCart(cart);
  window.gwShowToast(`Đã thêm ${quantity} ${variant.unitLabel} ${product.shortName} vào giỏ hàng`, true);
};

window.gwSyncCartBadges = function () {
  const count = window.gwGetCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('[data-cart-badge]').forEach((el) => {
    el.textContent = String(count);
    el.hidden = count === 0;
  });
  document.querySelectorAll('[data-cart-count-text]').forEach((el) => {
    el.textContent = String(count);
  });
};

window.gwShowToast = function (message, showCartLink) {
  const old = document.getElementById('gw-toast-box');
  if (old) old.remove();
  const box = document.createElement('div');
  box.id = 'gw-toast-box';
  box.className = 'gw-toast';
  box.setAttribute('role', 'status');
  const msg = document.createElement('span');
  msg.className = 'text-sm';
  msg.textContent = message;
  box.appendChild(msg);
  if (showCartLink) {
    const link = document.createElement('a');
    link.href = 'gio-hang.html';
    link.className = 'text-xs font-semibold text-coral-orange hover:underline whitespace-nowrap shrink-0';
    link.textContent = 'Xem giỏ hàng';
    box.appendChild(link);
  }
  document.body.appendChild(box);
  setTimeout(() => {
    if (box.parentNode) box.remove();
  }, 3200);
};

window.gwGetUser = function () {
  try {
    const raw = localStorage.getItem(GW_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
};

window.gwSyncAuthUI = function () {
  const user = window.gwGetUser();
  const area = document.getElementById('gw-auth-area');
  if (!area) return;
  if (user) {
    area.innerHTML =
      '<span class="font-label text-sm font-semibold text-deep-navy whitespace-nowrap">Xin chào, ' +
      user.name.replace(/[<>&]/g, '') +
      '</span>' +
      '<button type="button" id="gw-logout-btn" class="px-4 py-2 rounded-full bg-light-surface-container text-sm font-label font-semibold text-light-on-surface hover:bg-light-surface-container-high whitespace-nowrap">Đăng xuất</button>';
    const logoutBtn = document.getElementById('gw-logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        localStorage.removeItem(GW_USER_KEY);
        window.gwSyncAuthUI();
        window.gwShowToast('Đã đăng xuất tài khoản.');
      });
    }
  } else {
    area.innerHTML =
      '<button type="button" data-open-auth="login" class="px-4 py-2 rounded-full text-sm font-label font-semibold text-light-on-surface hover:bg-light-surface-container whitespace-nowrap">Đăng nhập</button>' +
      '<button type="button" data-open-auth="register" class="px-4 py-2 rounded-full bg-light-surface-container text-sm font-label font-semibold text-light-on-surface hover:bg-light-surface-container-high whitespace-nowrap">Đăng ký</button>';
    area.querySelectorAll('[data-open-auth]').forEach((btn) => {
      btn.addEventListener('click', () => window.gwOpenAuthModal(btn.dataset.openAuth));
    });
  }
};

window.gwOpenAuthModal = function (mode) {
  const existing = document.getElementById('gw-auth-modal');
  if (existing) existing.remove();
  let currentMode = mode || 'login';
  const overlay = document.createElement('div');
  overlay.id = 'gw-auth-modal';
  overlay.className = 'fixed inset-0 z-50 flex items-center justify-center bg-deep-navy/50 p-4';

  function render() {
    const isReg = currentMode === 'register';
    overlay.innerHTML =
      '<div class="bg-white rounded-2xl border border-light-outline-variant w-full max-w-md p-6 shadow-xl flex flex-col gap-4">' +
      '<div class="flex items-start justify-between gap-4">' +
      '<div>' +
      '<h2 class="font-headline text-xl font-bold text-deep-navy">' +
      (isReg ? 'Tạo tài khoản mới' : 'Đăng nhập GUPPY WORLD') +
      '</h2>' +
      '<p class="text-sm text-light-on-surface-variant mt-1">' +
      (isReg ? 'Đăng ký nhanh để lưu địa chỉ giao cá hỏa tốc' : 'Theo dõi đơn hàng và nhận ưu đãi thành viên') +
      '</p>' +
      '</div>' +
      '<button type="button" id="gw-auth-close" aria-label="Đóng" class="w-8 h-8 rounded-full flex items-center justify-center hover:bg-light-surface-container text-light-on-surface-variant">' +
      '<span class="material-symbols-outlined">close</span></button>' +
      '</div>' +
      '<form id="gw-auth-form" class="flex flex-col gap-3">' +
      (isReg
        ? '<label class="flex flex-col gap-1"><span class="text-sm font-label font-semibold">Họ và tên</span><input id="gw-auth-name" type="text" placeholder="Nguyễn Minh Tuấn" class="rounded-xl border border-light-outline-variant px-3.5 py-2.5 text-sm focus:outline-none focus:border-ocean-blue"></label>'
        : '') +
      '<label class="flex flex-col gap-1"><span class="text-sm font-label font-semibold">Email</span><input id="gw-auth-email" type="email" placeholder="ban@email.com" class="rounded-xl border border-light-outline-variant px-3.5 py-2.5 text-sm focus:outline-none focus:border-ocean-blue"></label>' +
      '<label class="flex flex-col gap-1"><span class="text-sm font-label font-semibold">Mật khẩu</span><input id="gw-auth-pass" type="password" placeholder="Ít nhất 6 ký tự" class="rounded-xl border border-light-outline-variant px-3.5 py-2.5 text-sm focus:outline-none focus:border-ocean-blue"></label>' +
      '<p id="gw-auth-err" class="text-sm text-light-error hidden"></p>' +
      '<button type="submit" class="w-full py-3 rounded-full bg-light-primary text-white font-label font-semibold text-sm hover:bg-ocean-blue">' +
      (isReg ? 'Đăng ký ngay' : 'Đăng nhập') +
      '</button>' +
      '</form>' +
      '<div class="border-t border-light-outline-variant pt-3 text-center text-sm text-light-on-surface-variant">' +
      (isReg ? 'Đã có tài khoản? ' : 'Chưa có tài khoản? ') +
      '<button type="button" id="gw-auth-switch" class="text-light-primary font-semibold hover:underline">' +
      (isReg ? 'Đăng nhập' : 'Đăng ký') +
      '</button>' +
      '</div>' +
      '</div>';

    overlay.querySelector('#gw-auth-close').addEventListener('click', () => overlay.remove());
    overlay.querySelector('#gw-auth-switch').addEventListener('click', () => {
      currentMode = isReg ? 'login' : 'register';
      render();
    });
    overlay.querySelector('#gw-auth-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = overlay.querySelector('#gw-auth-email').value.trim();
      const pass = overlay.querySelector('#gw-auth-pass').value;
      const err = overlay.querySelector('#gw-auth-err');
      const nameInput = overlay.querySelector('#gw-auth-name');
      const nameVal = nameInput ? nameInput.value.trim() : '';
      if (!email || !pass || (isReg && !nameVal)) {
        err.textContent = 'Vui lòng nhập đầy đủ thông tin.';
        err.classList.remove('hidden');
        return;
      }
      if (pass.length < 6) {
        err.textContent = 'Mật khẩu cần ít nhất 6 ký tự.';
        err.classList.remove('hidden');
        return;
      }
      const displayName = isReg
        ? nameVal
        : email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
      localStorage.setItem(GW_USER_KEY, JSON.stringify({ name: displayName, email }));
      overlay.remove();
      window.gwSyncAuthUI();
      window.gwShowToast('Chào mừng ' + displayName + ' đến với GUPPY WORLD!');
    });
  }

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove();
  });
  render();
  document.body.appendChild(overlay);
};

document.addEventListener('DOMContentLoaded', () => {
  window.gwSyncCartBadges();
  window.gwSyncAuthUI();

  // Wire global header search forms
  document.querySelectorAll('[data-gw-search-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="search"]');
      const q = input ? input.value.trim() : '';
      if (q.toLowerCase().includes('phụ kiện')) {
        window.location.href = 'san-pham.html?strain=accessory';
      } else if (q) {
        window.location.href = 'san-pham.html?q=' + encodeURIComponent(q);
      } else {
        window.location.href = 'san-pham.html';
      }
    });
  });
});
