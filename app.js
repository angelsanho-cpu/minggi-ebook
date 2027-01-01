/* 하단 고정 구매바:
   - 히어로의 첫 CTA(무료 루틴 점수 테스트 상자)가 화면 밖으로 나가면 표시
   - 가격 박스(#price-box)가 화면에 들어오면 숨김
*/
(function () {
  var bar = document.getElementById('buybar');
  var priceBox = document.getElementById('price-box');
  /* 히어로 첫 CTA는 무료 체험 상자 — 사야 할 마음이 분명해진 뒤(첫 CTA가 화면을 벗어난 뒤)에만 구매바가 뜬다 */
  var heroCta = document.querySelector('.hero .free-strip') || document.querySelector('.hero .cta-row');
  if (!bar || !priceBox || !heroCta) return;

  if (!('IntersectionObserver' in window)) return;

  var heroCtaOut = false;
  var priceInView = false;

  function render() {
    var show = heroCtaOut && !priceInView;
    bar.classList.toggle('is-visible', show);
    bar.setAttribute('aria-hidden', show ? 'false' : 'true');
  }

  var ctaObserver = new IntersectionObserver(function (entries) {
    heroCtaOut = !entries[0].isIntersecting;
    render();
  }, { threshold: 0 });
  ctaObserver.observe(heroCta);

  // 화면 아래 18%는 구매바에 가리므로 그 위쪽 영역에 들어왔을 때를 기준으로 삼는다.
  var priceObserver = new IntersectionObserver(function (entries) {
    priceInView = entries[0].isIntersecting;
    render();
  }, { rootMargin: '0px 0px -18% 0px', threshold: 0 });
  priceObserver.observe(priceBox);

  render();
})();
