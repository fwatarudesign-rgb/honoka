document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.l-header');
  const hamburger = document.querySelector('.l-header__hamburger');
  const globalNav = document.querySelector('.l-global-nav');
  const navLinks = document.querySelectorAll('.l-global-nav a');
  const hero = document.querySelector('.p-hero');

  /* --------------------------------------------------
   * 1. SPグローバルナビゲーションの開閉（.is-open）
   * -------------------------------------------------- */
  if (hamburger && globalNav) {
    const toggleMenu = (forceOpen) => {
      const isOpen =
        typeof forceOpen === 'boolean'
          ? forceOpen
          : !globalNav.classList.contains('is-open');

      globalNav.classList.toggle('is-open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      hamburger.setAttribute(
        'aria-label',
        isOpen ? 'メニューを閉じる' : 'メニューを開く'
      );
      // メニュー展開中は背景スクロールを固定
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    // ハンバーガーボタン押下時
    hamburger.addEventListener('click', () => {
      toggleMenu();
    });

    // ナビ内のリンククリック時に自動で閉じる
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (globalNav.classList.contains('is-open')) {
          toggleMenu(false);
        }
      });
    });

    // Escキー押下時に閉じる
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && globalNav.classList.contains('is-open')) {
        toggleMenu(false);
      }
    });

    // PC幅へリサイズされた際にドロワー状態をリセット
    window.addEventListener('resize', () => {
      if (window.innerWidth > 767 && globalNav.classList.contains('is-open')) {
        toggleMenu(false);
      }
    });
  }

  /* --------------------------------------------------
   * 2. メインビジュアル通過時のヘッダー切り替え（.is-active）
   * -------------------------------------------------- */
  if (header && hero) {
    // IntersectionObserver で .p-hero が画面外に出たかを高パフォーマンスに監視
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // ヒーロー領域がビューポートから外れたら .is-active を付与
          header.classList.toggle('is-active', !entry.isIntersecting);
        });
      },
      {
        root: null,
        // ヘッダーの高さ分だけ手前で切り替える場合はマイナス値を調整
        rootMargin: '-80px 0px 0px 0px',
        threshold: 0,
      }
    );

    observer.observe(hero);
  }
});