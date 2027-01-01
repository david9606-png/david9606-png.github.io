/* 현대냉동탑차수리 — 최소 스크립트
   1) 스크롤 등장  2) 작업 사진 크게 보기  3) 연도 표시  4) 주소 복사  5) 전화 버튼 클릭 추적(GA4) */
(function () {
  'use strict';

  /* 연도 */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* 주소 복사 */
  var copyBtns = document.querySelectorAll('[data-copy]');
  if (copyBtns.length) {
    var copyFallback = function (btn, text) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(area);
      return ok;
    };

    var showCopied = function (btn) {
      var label = btn.querySelector('.copy-label');
      if (!label || btn.dataset.copied === 'on') return;
      var original = label.textContent;
      btn.dataset.copied = 'on';
      label.textContent = '복사됨';
      btn.classList.add('is-copied');
      setTimeout(function () {
        label.textContent = original;
        btn.classList.remove('is-copied');
        delete btn.dataset.copied;
      }, 1800);
    };

    Array.prototype.forEach.call(copyBtns, function (btn) {
      btn.addEventListener('click', function () {
        var text = btn.getAttribute('data-copy') || '';
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(function () {
            showCopied(btn);
          }, function () {
            copyFallback(btn, text);
            showCopied(btn);
          });
        } else {
          copyFallback(btn, text);
          showCopied(btn);
        }
      });
    });
  }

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

  /* 전화 버튼 클릭 추적 (GA4 이벤트 phone_call_click) — 페이지 어느 tel: 링크를 눌러도 전송 */
  Array.prototype.forEach.call(document.querySelectorAll('a[href^="tel:"]'), function (el) {
    el.addEventListener('click', function () {
      if (typeof window.gtag !== 'function') return;
      window.gtag('event', 'phone_call_click', {
        link_url: el.getAttribute('href'),
        link_text: (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 50)
      });
    });
  });
})();
