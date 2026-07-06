/* =================================================================
   Debo — all interactive functionality (vanilla JS)
   No jQuery / Bootstrap JS dependency. Each feature is self-guarded
   so the same file runs on every page.
   ================================================================= */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    loader();
    stickyNav();
    mobileNav();
    searchForm();
    contactForm();
    subscribeForm();
    accordion();
    testimonialCarousel();
    trendingFilter();
    scrollToTop();
    revealOnScroll();
  }

  /* ---- small helper: toast notifications ---- */
  function toast(message, type) {
    var el = document.createElement('div');
    el.className = 'toast' + (type === 'error' ? ' error' : '');
    el.textContent = message;
    document.body.appendChild(el);
    requestAnimationFrame(function () { el.classList.add('show'); });
    setTimeout(function () {
      el.classList.remove('show');
      setTimeout(function () { el.remove(); }, 500);
    }, 3200);
  }
  function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

  /* ---- 1. Loader ---- */
  function loader() {
    var el = document.querySelector('.loader');
    if (!el) return;
    setTimeout(function () { el.classList.add('hidden'); }, 1200);
  }

  /* ---- 2. Sticky / shrinking nav ---- */
  function stickyNav() {
    var header = document.querySelector('header');
    var sentinel = document.querySelector('.change-name');
    if (!header) return;

    if (sentinel && 'IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          header.classList.toggle('nav-scrolled', !e.isIntersecting);
        });
      }, { rootMargin: '-200px 0px 0px 0px' });
      obs.observe(sentinel);
    } else {
      // pages without a hero: solid nav after small scroll
      var onScroll = function () {
        header.classList.toggle('nav-scrolled', window.scrollY > 120);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  }

  /* ---- 3. Mobile navigation toggle ---- */
  function mobileNav() {
    var btn = document.querySelector('.navbar-toggler');
    var menu = document.querySelector('.nav-links');
    if (!btn || !menu) return;
    btn.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('open'); });
    });
  }

  /* ---- 4. Search form (homepage) ---- */
  function searchForm() {
    var form = document.getElementById('search-form');
    if (!form) return;
    var out = document.querySelector('.search-results');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var title = (form.querySelector('[name="searchTitle"]') || {}).value || '';
      var category = pick(form, 'Category', 'Choose category');
      var price = pick(form, 'Price', 'Choose price');
      var plan = pick(form, 'Plan', 'Choose plan');
      if (!out) return;
      var parts = [];
      if (title.trim()) parts.push('title “<strong>' + escapeHtml(title.trim()) + '</strong>”');
      if (category) parts.push('category <strong>' + category + '</strong>');
      if (price) parts.push('price <strong>' + price + '</strong>');
      if (plan) parts.push('plan <strong>' + plan + '</strong>');
      out.innerHTML = parts.length
        ? 'Showing results for ' + parts.join(', ') + '. <strong>12</strong> matching projects found.'
        : 'Please enter a title or choose a filter to search.';
      out.classList.add('show');
      out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    function pick(f, name, placeholder) {
      var sel = f.querySelector('[name="' + name + '"]');
      if (!sel) return '';
      var v = sel.value;
      return (v && v !== placeholder) ? escapeHtml(v) : '';
    }
  }

  /* ---- 5. Contact form ---- */
  function contactForm() {
    var form = document.getElementById('contact');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = form.querySelector('#email');
      if (email && email.value && !isEmail(email.value)) {
        toast('Please enter a valid email address.', 'error');
        email.focus();
        return;
      }
      if (!form.checkValidity()) {
        toast('Please fill in all required fields.', 'error');
        form.reportValidity();
        return;
      }
      var name = (form.querySelector('#name') || {}).value || 'there';
      toast('Thanks ' + name + '! Your message has been sent.');
      form.reset();
    });
  }

  /* ---- 6. Newsletter subscribe ---- */
  function subscribeForm() {
    document.querySelectorAll('#subscribe').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = form.querySelector('input[type="text"], input[type="email"]');
        if (!input || !isEmail(input.value)) {
          toast('Enter a valid email to subscribe.', 'error');
          if (input) input.focus();
          return;
        }
        toast('You are subscribed to our newsletter!');
        form.reset();
      });
    });
  }

  /* ---- 7. Accordion ---- */
  function accordion() {
    var buttons = document.querySelectorAll('.accordion-button');
    if (!buttons.length) return;
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var panel = document.getElementById(btn.getAttribute('aria-controls'));
        var isOpen = btn.getAttribute('aria-expanded') === 'true';
        // close siblings within the same accordion
        var root = btn.closest('.accordion');
        root.querySelectorAll('.accordion-button').forEach(function (b) {
          b.setAttribute('aria-expanded', 'false');
        });
        root.querySelectorAll('.accordion-collapse').forEach(function (p) {
          p.classList.remove('show');
        });
        if (!isOpen) {
          btn.setAttribute('aria-expanded', 'true');
          if (panel) panel.classList.add('show');
        }
      });
    });
  }

  /* ---- 8. Testimonial carousel ---- */
  function testimonialCarousel() {
    document.querySelectorAll('.carousel').forEach(function (carousel) {
      var track = carousel.querySelector('.carousel-track');
      if (!track) return;
      var items = track.children;
      var index = 0, timer;

      function perView() { return window.innerWidth >= 768 ? 2 : 1; }
      function maxIndex() { return Math.max(0, items.length - perView()); }
      function go(i) {
        index = Math.min(Math.max(i, 0), maxIndex());
        track.style.transform = 'translateX(' + (-index * (100 / perView())) + '%)';
      }
      function next() { go(index >= maxIndex() ? 0 : index + 1); }
      function prev() { go(index <= 0 ? maxIndex() : index - 1); }

      var prevBtn = carousel.parentElement.querySelector('.carousel-prev');
      var nextBtn = carousel.parentElement.querySelector('.carousel-next');
      if (prevBtn) prevBtn.addEventListener('click', function () { prev(); restart(); });
      if (nextBtn) nextBtn.addEventListener('click', function () { next(); restart(); });

      function start() { timer = setInterval(next, 4000); }
      function restart() { clearInterval(timer); start(); }
      carousel.addEventListener('mouseenter', function () { clearInterval(timer); });
      carousel.addEventListener('mouseleave', start);
      window.addEventListener('resize', function () { go(index); });
      go(0); start();
    });
  }

  /* ---- 9. Trending filter + masonry ---- */
  function trendingFilter() {
    var filters = document.querySelector('.trending-filters');
    var grid = document.querySelector('.grid');
    if (!filters || !grid) return;
    filters.addEventListener('click', function (e) {
      var btn = e.target.closest('button');
      if (!btn) return;
      filters.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var cat = btn.getAttribute('data-filter');
      grid.querySelectorAll('.grid-item').forEach(function (item) {
        var show = cat === '*' || item.getAttribute('data-category') === cat;
        item.classList.toggle('hide', !show);
      });
    });
  }

  /* ---- 10. Scroll-to-top (anchor + floating button) ---- */
  function scrollToTop() {
    document.querySelectorAll("a[href='#top'], .scroll-to-top").forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
    var floatBtn = document.createElement('button');
    floatBtn.className = 'to-top-float';
    floatBtn.setAttribute('aria-label', 'Back to top');
    floatBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M8 12a.5.5 0 0 0 .5-.5V5.707l2.146 2.147a.5.5 0 0 0 .708-.708l-3-3a.5.5 0 0 0-.708 0l-3 3a.5.5 0 1 0 .708.708L7.5 5.707V11.5a.5.5 0 0 0 .5.5z"/></svg>';
    document.body.appendChild(floatBtn);
    floatBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    window.addEventListener('scroll', function () {
      floatBtn.classList.toggle('show', window.scrollY > 500);
    }, { passive: true });
  }

  /* ---- 11. Reveal on scroll ---- */
  function revealOnScroll() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('visible'); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    els.forEach(function (el) { obs.observe(el); });
  }

  /* ---- utils ---- */
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
})();
