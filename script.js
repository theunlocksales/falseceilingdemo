/* STRATA Ceiling Systems — shared behavior */
document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Preloader ---------- */
  var preloader = document.getElementById('preloader');
  window.addEventListener('load', function () {
    setTimeout(function () {
      if (preloader) preloader.classList.add('hide');
    }, 350);
  });
  // Fallback in case 'load' already fired
  setTimeout(function () { if (preloader) preloader.classList.add('hide'); }, 2500);

  /* ---------- Mobile nav toggle ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      toggle.classList.toggle('open');
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        toggle.classList.remove('open');
        links.classList.remove('open');
      });
    });
  }

  /* ---------- Sticky navbar on scroll ---------- */
  var navbar = document.querySelector('.navbar');
  function handleNavScroll() {
    if (!navbar) return;
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  }
  handleNavScroll();
  window.addEventListener('scroll', handleNavScroll, { passive: true });

  /* ---------- Back to top ---------- */
  var toTop = document.querySelector('.fab-top');
  function handleTopBtn() {
    if (!toTop) return;
    if (window.scrollY > 500) toTop.classList.add('show');
    else toTop.classList.remove('show');
  }
  handleTopBtn();
  window.addEventListener('scroll', handleTopBtn, { passive: true });
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Scroll reveal (also doubles as lazy-activation for heavy sections) ---------- */
  var revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Animated counters ---------- */
  var counters = document.querySelectorAll('[data-count]');
  function animateCounter(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 1400;
    var startTime = null;
    function step(ts) {
      if (!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = Math.floor(eased * target);
      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window && counters.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ---------- Testimonial slider ---------- */
  var slides = document.querySelectorAll('.t-slide');
  var dotsWrap = document.querySelector('.t-dots');
  var current = 0;
  if (slides.length) {
    slides.forEach(function (s, i) {
      if (dotsWrap) {
        var dot = document.createElement('button');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', function () { goToSlide(i); });
        dotsWrap.appendChild(dot);
      }
    });
    function goToSlide(i) {
      slides[current].classList.remove('active');
      if (dotsWrap) dotsWrap.children[current].classList.remove('active');
      current = (i + slides.length) % slides.length;
      slides[current].classList.add('active');
      if (dotsWrap) dotsWrap.children[current].classList.add('active');
    }
    var prevBtn = document.querySelector('.t-arrow.prev');
    var nextBtn = document.querySelector('.t-arrow.next');
    if (prevBtn) prevBtn.addEventListener('click', function () { goToSlide(current - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goToSlide(current + 1); });
    setInterval(function () { goToSlide(current + 1); }, 6000);
  }

  /* ---------- Gallery filter ---------- */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var galleryItems = document.querySelectorAll('.g-item');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var cat = btn.getAttribute('data-filter');
      galleryItems.forEach(function (item) {
        var match = cat === 'all' || item.getAttribute('data-category') === cat;
        item.style.display = match ? '' : 'none';
      });
    });
  });

  /* ---------- Lightbox ---------- */
  var lightbox = document.querySelector('.lightbox');
  if (lightbox) {
    var lbPh = lightbox.querySelector('.ph');
    var lbCaption = lightbox.querySelector('.lb-caption');
    galleryItems.forEach(function (item) {
      item.addEventListener('click', function () {
        var label = item.querySelector('.g-cap span');
        var sourcePh = item.querySelector('.ph');
        lbPh.className = sourcePh.className;
        lbPh.innerHTML = sourcePh.innerHTML;
        if (lbCaption && label) lbCaption.textContent = label.textContent;
        lightbox.classList.add('open');
      });
    });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox || e.target.closest('.lightbox-close')) {
        lightbox.classList.remove('open');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') lightbox.classList.remove('open');
    });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var q = item.querySelector('.faq-q');
    var a = item.querySelector('.faq-a');
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  /* ---------- Product category filter (Products page) ---------- */
  var prodFilterBtns = document.querySelectorAll('.prod-filter-bar .filter-btn');
  var prodCards = document.querySelectorAll('[data-prodcat]');
  prodFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      prodFilterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var cat = btn.getAttribute('data-filter');
      prodCards.forEach(function (card) {
        var match = cat === 'all' || card.getAttribute('data-prodcat') === cat;
        card.style.display = match ? '' : 'none';
      });
    });
  });

  /* ---------- Contact form validation ---------- */
  var form = document.getElementById('quote-form-el');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;
      var name = form.querySelector('#c-name');
      var email = form.querySelector('#c-email');
      var phone = form.querySelector('#c-phone');
      var message = form.querySelector('#c-message');

      function setError(field, hasError) {
        var wrap = field.closest('.form-field');
        wrap.classList.toggle('error', hasError);
      }

      setError(name, !name.value.trim());
      if (!name.value.trim()) valid = false;

      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      setError(email, !emailOk);
      if (!emailOk) valid = false;

      var phoneOk = /^[0-9+\-\s()]{7,15}$/.test(phone.value.trim());
      setError(phone, !phoneOk);
      if (!phoneOk) valid = false;

      setError(message, !message.value.trim());
      if (!message.value.trim()) valid = false;

      if (valid) {
        form.style.display = 'none';
        document.querySelector('.form-success').classList.add('show');
      }
    });

    form.querySelectorAll('input,textarea,select').forEach(function (field) {
      field.addEventListener('input', function () {
        field.closest('.form-field').classList.remove('error');
      });
    });
  }

  /* ---------- Set active nav link based on current page ---------- */
  var path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

});
