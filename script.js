/* 현대냉동탑차수리 — 최소 스크립트
   1) 스크롤 등장  2) 작업 사진 크게 보기  3) 연도 표시 */
(function () {
  'use strict';

  /* 연도 */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* 스크롤 등장 (지원하지 않거나 스크립트가 없으면 그냥 보임) */
  var items = document.querySelectorAll('[data-reveal]');
  if (items.length && document.documentElement.classList.contains('reveal')) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* 작업 사진 크게 보기 */
  var dialog = document.getElementById('lightbox');
  if (dialog && typeof dialog.showModal === 'function') {
    var lbImg = dialog.querySelector('img');
    var lbCap = dialog.querySelector('.lb-cap');
    var closeBtn = dialog.querySelector('.lb-close');

    document.querySelectorAll('.shot').forEach(function (shot) {
      shot.addEventListener('click', function () {
        var thumb = shot.querySelector('img');
        lbImg.src = shot.dataset.full || (thumb ? thumb.currentSrc || thumb.src : '');
        lbImg.alt = thumb ? thumb.alt : '';
        lbCap.textContent = shot.dataset.caption || '';
        dialog.showModal();
      });
    });

    closeBtn.addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', function () {
      lbImg.removeAttribute('src');
    });
  }
})();
