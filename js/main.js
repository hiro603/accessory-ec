/* ===========================
   ハンバーガーメニュー
=========================== */
function initMobileMenu() {
  const btn = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-label', 'メニューを開く');
      document.body.style.overflow = '';
    });
  });
}

/* ===========================
   スクロール：ヘッダー影
=========================== */
function initHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 10
      ? '0 2px 16px rgba(139, 111, 111, 0.1)'
      : 'none';
  }, { passive: true });
}

/* ===========================
   スクロール：フェードイン
=========================== */
function initFadeIn() {
  const targets = document.querySelectorAll('.product-card, .section-head, .about-section__body, .contact-form');
  if (!targets.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(el => {
    el.classList.add('fade-target');
    observer.observe(el);
  });
}

/* ===========================
   お問い合わせフォーム
=========================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    alert('お問い合わせを受け付けました。\nありがとうございます。');
    form.reset();
  });
}

/* ===========================
   初期化
=========================== */
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initHeaderScroll();
  initFadeIn();
  initContactForm();
});
