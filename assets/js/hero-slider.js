document.addEventListener('DOMContentLoaded', () => {
  /* ==================================================
   * スライダー設定（ここを調整してください）
   * ================================================== */
  const SLIDER_CONFIG = {
    displayDuration: 7000,    // 1枚あたりの表示時間（ミリ秒：5000 = 5秒）
    transitionDuration: 1800, // 切り替えアニメーション時間（ミリ秒：1800 = 1.8秒）
    enableLightLeak: true,    // ライトリーク演出のON/OFF（true / false）
  };

  const slider = document.querySelector('.p-hero__slider');
  const slides = document.querySelectorAll('.p-hero__slide');
  const lightLeak = document.querySelector('.p-hero__light-leak');

  if (!slider || slides.length === 0) return;

  // CSS側に切り替え時間を反映
  slider.style.setProperty(
    '--slide-duration',
    `${SLIDER_CONFIG.transitionDuration}ms`
  );

  let currentIndex = 0;
  let timerId = null;

  // 初期スライドを表示状態にする
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      slides[0].classList.add('is-active');
    });
  });

  let leakTimeoutId = null;

  const triggerLightLeak = () => {
    if (!SLIDER_CONFIG.enableLightLeak || !lightLeak) return;

    clearTimeout(leakTimeoutId);
    lightLeak.style.transition = 'none';
    lightLeak.classList.remove('is-flashing');
    void lightLeak.offsetWidth;
    lightLeak.style.transition = '';
    lightLeak.classList.add('is-flashing');

    leakTimeoutId = setTimeout(() => {
      lightLeak.style.transition = 'none';
      lightLeak.classList.remove('is-flashing');
      void lightLeak.offsetWidth;
      lightLeak.style.transition = '';
    }, SLIDER_CONFIG.transitionDuration);
  };
  const goToNextSlide = () => {
    const prevIndex = currentIndex;
    currentIndex = (currentIndex + 1) % slides.length;

    // 前のスライドのクラスを整理
    slides.forEach((slide) => slide.classList.remove('is-prev'));
    slides[prevIndex].classList.remove('is-active');
    slides[prevIndex].classList.add('is-prev');

    // 次のスライドを表示＆ライトリーク発動
    slides[currentIndex].classList.add('is-active');
    triggerLightLeak();

    // 切り替え完了後に is-prev を外す
    setTimeout(() => {
      slides[prevIndex].classList.remove('is-prev');
    }, SLIDER_CONFIG.transitionDuration);
  };

  // スライドが2枚以上ある場合のみ自動再生を開始
  if (slides.length > 1) {
    timerId = setInterval(goToNextSlide, SLIDER_CONFIG.displayDuration);

    // タブが非表示になったときはタイマーを止めて挙動のズレを防止
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        clearInterval(timerId);
      } else {
        timerId = setInterval(goToNextSlide, SLIDER_CONFIG.displayDuration);
      }
    });
  }
});