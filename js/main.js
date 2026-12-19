/* CBTS — progressive enhancement only. Site works without JS (except tabs/filters degrade to all-visible). */
(function () {
  'use strict';
  var WA_NUMBER = '263772784656'; // +263 77 278 4656

  document.documentElement.classList.remove('no-js');

  /* Mobile nav */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { toggle.click(); toggle.focus(); }
    });
  }

  /* Tabs (study modes). Markup: [data-tabs] > [role=tablist] button[role=tab][aria-controls] + [role=tabpanel] */
  document.querySelectorAll('[data-tabs]').forEach(function (root) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    function select(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var p = document.getElementById(t.getAttribute('aria-controls'));
        if (p) p.classList.toggle('is-active', on);
      });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (n) { e.preventDefault(); n.focus(); select(n); }
      });
    });
    /* Deep link: courses.html#evening etc. */
    var hash = location.hash.replace('#', '');
    var match = tabs.filter(function (t) { return t.dataset.mode === hash; })[0];
    select(match || tabs[0]);
  });

  /* Course filters. Markup: [data-filter-group] button[data-filter] + [data-filter-item][data-category][data-modes] */
  var group = document.querySelector('[data-filter-group]');
  if (group) {
    var state = { category: 'all', mode: 'all' };
    var items = document.querySelectorAll('[data-filter-item]');
    var count = document.getElementById('course-count');
    var empty = document.getElementById('course-empty');
    var apply = function () {
      var shown = 0;
      items.forEach(function (el) {
        var okCat = state.category === 'all' || el.dataset.category === state.category;
        var okMode = state.mode === 'all' || el.dataset.modes.split(' ').indexOf(state.mode) > -1;
        el.hidden = !(okCat && okMode);
        if (!el.hidden) shown++;
      });
      if (count) count.textContent = shown + (shown === 1 ? ' programme' : ' programmes');
      if (empty) empty.hidden = shown !== 0;
    };
    group.addEventListener('click', function (e) {
      var b = e.target.closest('[data-filter]');
      if (!b) return;
      var type = b.dataset.type;
      state[type] = b.dataset.filter;
      group.querySelectorAll('[data-type="' + type + '"]').forEach(function (x) {
        x.setAttribute('aria-pressed', String(x === b));
      });
      apply();
    });
    apply();
  }

  /* Prefill enquiry form from ?course=...&mode=... (links on courses/home pages) */
  var qs = new URLSearchParams(location.search);
  [['course', 'f-course'], ['mode', 'f-mode']].forEach(function (p) {
    var v = qs.get(p[0]), el = document.getElementById(p[1]);
    if (!v || !el) return;
    Array.prototype.some.call(el.options, function (o) {
      if (o.value.toLowerCase() === v.toLowerCase() || o.text.toLowerCase() === v.toLowerCase()) { el.value = o.value || o.text; return true; }
    });
  });

  /* Enquiry forms -> pre-filled WhatsApp message (no backend needed) */
  document.querySelectorAll('form[data-whatsapp]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var d = new FormData(form);
      var lines = ['Hello CBTS, I would like to enquire.'];
      [['name', 'Name'], ['phone', 'Phone'], ['course', 'Course'], ['mode', 'Study mode'], ['intake', 'Intake'], ['message', 'Message']]
        .forEach(function (p) { if (d.get(p[0])) lines.push(p[1] + ': ' + d.get(p[0])); });
      window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    });
  });

  /* Scroll reveal */
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && els.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { threshold: .12 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('is-in'); });
  }
})();
