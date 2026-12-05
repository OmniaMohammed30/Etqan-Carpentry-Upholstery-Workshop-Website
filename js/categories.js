(function () {
  var STORE = 'etqan-lang';
  var broken = '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/><path d="M3 3l18 18"/></svg>';
  var msg = { en: 'Image failed to load', ar: 'تعذّر تحميل الصورة' };
  var pre = { en: 'Image: ', ar: 'صورة: ' };

  /* ---- language ---- */
  function setLang(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-en]').forEach(function (el) {
      el.innerHTML = el.getAttribute('data-' + lang);
    });
    document.querySelectorAll('.media[data-alt-en]').forEach(function (m) {
      var alt = m.getAttribute('data-alt-' + lang);
      m.querySelector('img').alt = alt;
      var fb = m.querySelector('.fallback');
      if (fb) {
        fb.querySelector('strong').innerHTML = pre[lang] + alt;
        fb.querySelector('span').textContent = msg[lang];
      }
    });
    try { localStorage.setItem(STORE, lang); } catch (e) {}
  }

  /* ---- image fallback ---- */
  function fail(m) {
    m.classList.add('failed');
    if (m.classList.contains('logo')) {
      var t = m.querySelector('.logo-txt'); if (t) t.hidden = false;
    }
  }
  document.querySelectorAll('.media').forEach(function (m) {
    var img = m.querySelector('img');
    if (m.hasAttribute('data-alt-en')) {
      var fb = document.createElement('div');
      fb.className = 'fallback'; fb.setAttribute('role', 'img');
      fb.innerHTML = broken + '<strong></strong><span></span>';
      m.appendChild(fb);
    }
    img.addEventListener('error', function () { fail(m); });
    img.addEventListener('load', function () { m.classList.add('loaded'); });
    if (img.complete && img.naturalWidth === 0) fail(m);
  });

  /* ---- categories dropdown ---- */
  var dd = document.querySelector('.dd'), ddBtn = dd.querySelector('.dd-btn');
  function toggleDD(open) {
    dd.classList.toggle('open', open);
    ddBtn.setAttribute('aria-expanded', open);
  }
  ddBtn.addEventListener('click', function () { toggleDD(!dd.classList.contains('open')); });
  document.addEventListener('click', function (e) { if (!dd.contains(e.target)) toggleDD(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { toggleDD(false); ddBtn.focus(); } });

  /* ---- init ---- */
  var lang = 'en';
  try { lang = localStorage.getItem(STORE) || (document.documentElement.lang || 'en'); } catch (e) {}
  setLang(lang);
  document.getElementById('langBtn').addEventListener('click', function () {
    setLang(document.documentElement.lang === 'ar' ? 'en' : 'ar');
  });
})();

/* ===== category pages: lightbox + before/after ===== */
(function () {
  var lb = document.getElementById('lb'), lbImg = lb.querySelector('img');
  function close() { lb.classList.remove('open'); lbImg.removeAttribute('src'); }
  document.querySelectorAll('.gal .media').forEach(function (m) {
    m.addEventListener('click', function () {
      if (m.classList.contains('failed')) return;
      var i = m.querySelector('img'); lbImg.src = i.src; lbImg.alt = i.alt; lb.classList.add('open');
    });
  });
  lb.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  var ba = document.querySelector('.ba');
  if (ba) {
    var r = ba.querySelector('input');
    var set = function () { ba.style.setProperty('--pos', r.value + '%'); };
    r.addEventListener('input', set); set();
  }
})();
