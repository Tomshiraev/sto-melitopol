/* СТО Мелитополь — скрипты сайта */
(function () {
  'use strict';

  /* ---------- Год в подвале ---------- */
  var yearEls = document.querySelectorAll('[data-year]');
  yearEls.forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Липкая шапка: тень при скролле ---------- */
  var header = document.querySelector('.header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Мобильное меню ---------- */
  var burger = document.querySelector('.burger');
  var mobileNav = document.querySelector('.mobile-nav');
  if (burger && mobileNav) {
    var setOpen = function (open) {
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      mobileNav.classList.toggle('is-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    };
    burger.addEventListener('click', function () {
      setOpen(burger.getAttribute('aria-expanded') !== 'true');
    });
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        setOpen(false);
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  /* ---------- Появление блоков при скролле ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('is-in'); });
    }
  }

  /* ---------- Маска телефона ---------- */
  var phoneInputs = document.querySelectorAll('input[type="tel"]');
  phoneInputs.forEach(function (input) {
    input.addEventListener('input', function () {
      var d = input.value.replace(/\D/g, '');
      if (d.startsWith('8')) d = '7' + d.slice(1);
      if (!d.startsWith('7')) d = '7' + d;
      d = d.slice(0, 11);
      var out = '+7';
      if (d.length > 1) out += ' ' + d.slice(1, 4);
      if (d.length >= 5) out += ' ' + d.slice(4, 7);
      if (d.length >= 8) out += '-' + d.slice(7, 9);
      if (d.length >= 10) out += '-' + d.slice(9, 11);
      input.value = out;
    });
  });

  /* ---------- Форма записи ---------- */
  var form = document.querySelector('#booking-form');
  if (form) {
    // Подставляем услугу из ссылки вида booking.html?service=diagnostika
    var params = new URLSearchParams(window.location.search);
    var svc = params.get('service');
    if (svc) {
      var select = form.querySelector('#service');
      if (select) {
        var opt = select.querySelector('option[value="' + svc + '"]');
        if (opt) select.value = svc;
      }
    }

    // Минимальная дата — сегодня
    var dateInput = form.querySelector('#date');
    if (dateInput) {
      var today = new Date();
      var iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
        .toISOString().slice(0, 10);
      dateInput.min = iso;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = form.querySelector('#name');
      var phone = form.querySelector('#phone');
      var ok = true;

      [name, phone].forEach(function (f) {
        if (!f) return;
        if (!f.value.trim()) { f.style.borderColor = '#e0a3a3'; ok = false; }
        else { f.style.borderColor = ''; }
      });

      var digits = phone ? phone.value.replace(/\D/g, '') : '';
      if (digits.length < 11) {
        if (phone) phone.style.borderColor = '#e0a3a3';
        ok = false;
      }
      if (!ok) return;

      /* ---------------------------------------------------------
         ЗДЕСЬ подключается отправка заявки на сервер.
         Пример: fetch('/api/booking', { method:'POST', body: new FormData(form) })
         Пока данные никуда не уходят — форма только проверяет поля.
      --------------------------------------------------------- */
      var data = Object.fromEntries(new FormData(form).entries());
      console.log('Заявка (демо, не отправлена):', data);

      var success = form.querySelector('.form-ok');
      if (success) {
        success.classList.add('is-visible');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      form.reset();
    });
  }

  /* ---------- Раскрываем блок цены, если пришли по ссылке с якорем ---------- */
  function openHashTarget() {
    if (!window.location.hash) return;
    var target = document.getElementById(window.location.hash.slice(1));
    if (target && target.tagName === 'DETAILS') {
      target.open = true;
      target.scrollIntoView({ block: 'start' });
    }
  }
  openHashTarget();
  window.addEventListener('hashchange', openHashTarget);
})();
