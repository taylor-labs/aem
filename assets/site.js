/* AEM shared script: language, theme, header and mobile menu.
   Pages add their own strings with AEM.addStrings({ en: {...}, ar: {...} })
   and react to language changes with AEM.onLangChange(fn). */
(function () {
  'use strict';

  var LANG_KEY = 'aem_lang';
  var THEME_KEY = 'aem_theme';
  var root = document.documentElement;

  var strings = {
    en: {
      'skip': 'Skip to content',
      'nav.app': 'App',
      'nav.about': 'About',
      'nav.support': 'Support',
      'nav.privacy': 'Privacy',
      'nav.appstore': 'App Store',
      'cta.get': 'Get the app',
      'menu.open': 'Open menu',
      'menu.close': 'Close menu',
      'lang.switch': 'التبديل إلى العربية',
      'lang.label': '\uD83C\uDDF8\uD83C\uDDE6', // Saudi flag: switch to Arabic
      'theme.toggle': 'Toggle dark mode',
      'footer.tagline': 'A personal evaluation tool for the habits, methods and behaviours in your life.',
      'footer.made': 'AEM — Aryam’s Effectiveness Metric',
      'footer.rights': '© 2026 Aryam. All rights reserved.'
    },
    ar: {
      'skip': 'تخطَّ إلى المحتوى',
      'nav.app': 'التطبيق',
      'nav.about': 'عن AEM',
      'nav.support': 'الدعم',
      'nav.privacy': 'الخصوصية',
      'nav.appstore': 'App Store',
      'cta.get': 'حمّل التطبيق',
      'menu.open': 'فتح القائمة',
      'menu.close': 'إغلاق القائمة',
      'lang.switch': 'Switch to English',
      'lang.label': '\uD83C\uDDEC\uD83C\uDDE7', // British flag: switch to English
      'theme.toggle': 'تبديل الوضع الداكن',
      'footer.tagline': 'أداة تقييم شخصية لعاداتك وأساليبك وسلوكياتك.',
      'footer.made': 'AEM — مقياس فعالية أريام',
      'footer.rights': '© 2026 أريام. جميع الحقوق محفوظة.'
    }
  };

  var listeners = [];
  var lang = localStorage.getItem(LANG_KEY) === 'ar' ? 'ar' : 'en';

  function t(key) {
    return (strings[lang] && strings[lang][key]) || strings.en[key] || key;
  }

  function addStrings(dict) {
    Object.keys(dict).forEach(function (l) {
      strings[l] = strings[l] || {};
      Object.keys(dict[l]).forEach(function (k) { strings[l][k] = dict[l][k]; });
    });
    if (document.readyState !== 'loading') applyStrings();
  }

  function applyStrings() {
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    // data-i18n-attr="aria-label:key; placeholder:key2"
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        if (parts.length === 2) el.setAttribute(parts[0].trim(), t(parts[1].trim()));
      });
    });

    document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
      btn.textContent = t('lang.label');
      btn.setAttribute('aria-label', t('lang.switch'));
      btn.setAttribute('lang', lang === 'ar' ? 'en' : 'ar');
    });

    var menuBtn = document.querySelector('[data-menu-toggle]');
    if (menuBtn) {
      var open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-label', t(open ? 'menu.close' : 'menu.open'));
    }
  }

  function setLang(next) {
    lang = next === 'ar' ? 'ar' : 'en';
    localStorage.setItem(LANG_KEY, lang);
    applyStrings();
    listeners.forEach(function (fn) { fn(lang); });
  }

  function onLangChange(fn) { listeners.push(fn); }

  /* ── Theme ── pages can lock a theme with <html data-theme-lock="light"> */
  function currentTheme() { return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }

  function setTheme(theme) {
    if (root.hasAttribute('data-theme-lock')) return;
    root.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    syncThemeButtons();
  }

  function syncThemeButtons() {
    var dark = currentTheme() === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(dark));
      btn.setAttribute('aria-label', t('theme.toggle'));
      btn.innerHTML = dark
        ? '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="8" cy="8" r="3"/><path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3.05 3.05l1.06 1.06M11.89 11.89l1.06 1.06M3.05 12.95l1.06-1.06M11.89 4.11l1.06-1.06"/></svg>'
        : '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M13.5 10A6 6 0 0 1 6 2.5a6 6 0 1 0 7.5 7.5z"/></svg>';
    });
  }

  /* ── Header: solid background once scrolled ── */
  function initHeader() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    function update() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  /* ── Mobile menu ── */
  function initMenu() {
    var btn = document.querySelector('[data-menu-toggle]');
    var menu = document.getElementById(btn ? btn.getAttribute('aria-controls') : '');
    if (!btn || !menu) return;
    var header = document.querySelector('.site-header');

    function set(open) {
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', t(open ? 'menu.close' : 'menu.open'));
      menu.classList.toggle('is-open', open);
      menu.inert = !open;
      if (header) header.classList.toggle('is-solid', open);
      document.body.style.overflow = open ? 'hidden' : '';
    }

    set(false);
    btn.addEventListener('click', function () { set(btn.getAttribute('aria-expanded') !== 'true'); });
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); }
    });
    window.matchMedia('(min-width: 860px)').addEventListener('change', function (mq) { if (mq.matches) set(false); });
  }

  function init() {
    applyStrings();
    syncThemeButtons();
    initHeader();
    initMenu();
    document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () { setLang(lang === 'en' ? 'ar' : 'en'); });
    });
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () { setTheme(currentTheme() === 'dark' ? 'light' : 'dark'); });
    });
  }

  window.AEM = {
    t: t,
    addStrings: addStrings,
    setLang: setLang,
    onLangChange: onLangChange,
    setTheme: setTheme,
    get lang() { return lang; },
    appStoreUrl: 'https://apps.apple.com/gb/app/aem/id6775062554'
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
