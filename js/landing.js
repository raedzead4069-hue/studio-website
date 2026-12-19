(function () {
  'use strict';

  var THEME_KEY = 'raoua-theme';
  var LANG_KEY = 'raoua-lang';

  var TRANSLATIONS = {
    en: {
      skipToContent: 'Skip to main content',
      brandName: 'Raoua Studio',
      navHome: 'Home',
      navServices: 'Services',
      navProjects: 'Projects',
      navContact: 'Contact',
      navStore: 'Store',
      heroEyebrow: 'Software Engineering Studio',
      heroTitleStart: 'We craft reliable software for',
      heroTitleHighlight: 'ambitious teams',
      heroLead: 'Raoua Studio designs and builds fast, accessible web platforms, scalable APIs, and polished digital commerce experiences tailored for modern businesses.',
      heroCtaPrimary: 'Explore E-Store',
      heroCtaSecondary: 'View Projects',
      statProjects: 'Projects Delivered',
      statUptime: 'Target Uptime',
      statYears: 'Years Experience',
      servicesEyebrow: 'What We Do',
      servicesTitle: 'Engineering services built for growth',
      servicesSubtitle: 'From product architecture to accessible front-end delivery, we partner with teams from idea to production.',
      service1Title: 'Web Engineering',
      service1Desc: 'Responsive, accessible, and performance-focused web applications engineered with clean, maintainable standards.',
      service1Bullet1: 'Semantic HTML & modern CSS',
      service1Bullet2: 'Full RTL & dark theme systems',
      service1Bullet3: 'Core Web Vitals optimization',
      service2Title: 'UI/UX & Design Systems',
      service2Desc: 'Cohesive component libraries, intuitive user journeys, and polished interfaces that keep teams shipping fast.',
      service2Bullet1: 'Reusable CSS token systems',
      service2Bullet2: 'WCAG AA contrast & keyboard UX',
      service2Bullet3: 'Interactive prototyping',
      service3Title: 'Commerce & API Integration',
      service3Desc: 'Fast storefront experiences powered by REST APIs, smart client-side filtering, and resilient error handling.',
      service3Bullet1: 'Catalog search, sort & pagination',
      service3Bullet2: 'Persistent shopping carts',
      service3Bullet3: 'Loading skeletons & safe DOM',
      projectsEyebrow: 'Selected Work',
      projectsTitle: 'Our Projects',
      projectsSubtitle: 'Explore our live storefront demo and upcoming studio releases on the roadmap.',
      badgeAvailable: 'Live Demo',
      badgeComingSoon: 'Coming soon',
      tooltipUnavailable: 'Unavailable',
      project1Title: 'E-Store Platform',
      project1Desc: 'Interactive storefront featuring live API catalog, debounced search, filters, sorting, pagination, grid/list toggle, and a persistent cart modal.',
      openProject: 'Open E-Store',
      project2Title: 'Analytics Workspace',
      project2Desc: 'Real-time product telemetry and KPI dashboards crafted for distributed engineering and growth teams.',
      project3Title: 'Client Portal Suite',
      project3Desc: 'Unified milestone tracking, approvals, and project communication hub designed for modern software agencies.',
      contactEyebrow: 'Get In Touch',
      contactTitle: "Let's build your next product",
      contactSubtitle: 'Have a question or a milestone to plan? Send us a message and our engineering team will follow up.',
      contactEmailLabel: 'Email',
      contactLocationLabel: 'Studio',
      contactLocationValue: 'Remote-first · Global Delivery',
      contactHoursLabel: 'Response Time',
      contactHoursValue: 'Within 1 business day',
      formNameLabel: 'Full Name',
      formEmailLabel: 'Work Email',
      formMessageLabel: 'Project Details',
      formSubmit: 'Send Message',
      formError: 'Please complete your name, a valid email address, and project details.',
      formSuccess: 'Thank you! Your message has been validated locally (no backend configured in Milestone #1).',
      footerDesc: 'Modern software engineering studio crafting accessible web applications and digital commerce experiences.',
      footerNavHeading: 'Navigation',
      footerLegalHeading: 'Legal',
      footerPrivacy: 'Privacy Policy',
      footerTerms: 'Terms and Conditions',
      footerRights: 'All rights reserved.',
      footerMilestone: 'Milestone #1 · HTML, CSS & JavaScript'
    },
    ar: {
      skipToContent: 'الانتقال إلى المحتوى الرئيسي',
      brandName: 'استوديو روعة',
      navHome: 'الرئيسية',
      navServices: 'خدماتنا',
      navProjects: 'مشاريعنا',
      navContact: 'تواصل معنا',
      navStore: 'المتجر',
      heroEyebrow: 'استوديو هندسة البرمجيات',
      heroTitleStart: 'نبني برمجيات موثوقة من أجل',
      heroTitleHighlight: 'الفرق الطموحة',
      heroLead: 'يصمم استوديو روعة ويبني منصات ويب سريعة ومتاحة للجميع وواجهات برمجية قابلة للتوسع وتجارب تجارة رقمية متقنة تناسب الأعمال الحديثة.',
      heroCtaPrimary: 'تصفح المتجر',
      heroCtaSecondary: 'عرض المشاريع',
      statProjects: 'مشروعاً منجزاً',
      statUptime: 'استقرار مستهدف',
      statYears: 'سنوات خبرة',
      servicesEyebrow: 'ماذا نقدم',
      servicesTitle: 'خدمات هندسية مصممة للنمو',
      servicesSubtitle: 'من هندسة المنتج إلى واجهات الاستخدام المتاحة للجميع، نرافق الفرق من الفكرة حتى الإطلاق.',
      service1Title: 'هندسة تطبيقات الويب',
      service1Desc: 'تطبيقات ويب متجاوبة وسريعة ومبنية وفق معايير نظيفة وقابلة للصيانة.',
      service1Bullet1: 'HTML دلالي وCSS حديث',
      service1Bullet2: 'دعم كامل للاتجاه من اليمين لليسار والوضع الداكن',
      service1Bullet3: 'تحسين مؤشرات الأداء الأساسية',
      service2Title: 'تصميم الواجهات وأنظمة التصميم',
      service2Desc: 'مكتبات مكونات متماسكة ورحلات مستخدم بديهية تساعد الفرق على الإنجاز بسرعة.',
      service2Bullet1: 'متغيرات CSS قابلة لإعادة الاستخدام',
      service2Bullet2: 'تباين ألوان ودعم كامل للوحة المفاتيح',
      service2Bullet3: 'نماذج تفاعلية احترافية',
      service3Title: 'التجارة الإلكترونية وتكامل API',
      service3Desc: 'متاجر سريعة مدعومة بواجهات REST مع تصفية ذكية ومعالجة مرنة للأخطاء.',
      service3Bullet1: 'بحث وترتيب وتصفح بالصفحات',
      service3Bullet2: 'سلة تسوق محفوظة محلياً',
      service3Bullet3: 'مؤشرات تحميل وعرض آمن للبيانات',
      projectsEyebrow: 'أعمال مختارة',
      projectsTitle: 'مشاريعنا',
      projectsSubtitle: 'اكتشف متجرنا التجريبي المباشر وإصدارات الاستوديو القادمة على خارطة الطريق.',
      badgeAvailable: 'متاح الآن',
      badgeComingSoon: 'قريباً',
      tooltipUnavailable: 'غير متاح',
      project1Title: 'منصة المتجر الإلكتروني',
      project1Desc: 'متجر تفاعلي يعرض منتجات API مباشرة مع بحث مؤجل وتصفية وترتيب وتصفح بالصفحات وتبديل عرض الشبكة والقائمة وسلة محفوظة.',
      openProject: 'فتح المتجر',
      project2Title: 'مساحة التحليلات',
      project2Desc: 'لوحات مؤشرات أداء وقياسات فورية مصممة لفرق الهندسة والنمو الموزعة.',
      project3Title: 'بوابة العملاء',
      project3Desc: 'منصة موحدة لتتبع المراحل والموافقات والتواصل مع العملاء لشركات البرمجيات الحديثة.',
      contactEyebrow: 'تواصل معنا',
      contactTitle: 'لنبني منتجك القادم معاً',
      contactSubtitle: 'هل لديك سؤال أو مشروع قادم؟ أرسل لنا رسالة وسيتواصل معك فريقنا الهندسي.',
      contactEmailLabel: 'البريد الإلكتروني',
      contactLocationLabel: 'الاستوديو',
      contactLocationValue: 'عمل عن بُعد · تسليم عالمي',
      contactHoursLabel: 'وقت الاستجابة',
      contactHoursValue: 'خلال يوم عمل واحد',
      formNameLabel: 'الاسم الكامل',
      formEmailLabel: 'البريد الإلكتروني للعمل',
      formMessageLabel: 'تفاصيل المشروع',
      formSubmit: 'إرسال الرسالة',
      formError: 'يرجى إدخال الاسم وبريد إلكتروني صحيح وتفاصيل المشروع.',
      formSuccess: 'شكراً لك! تم التحقق من رسالتك محلياً (لا يوجد خادم خلفي في المرحلة الأولى).',
      footerDesc: 'استوديو هندسة برمجيات حديث يصمم تطبيقات ويب متاحة وتجارب تجارة رقمية.',
      footerNavHeading: 'التنقل',
      footerLegalHeading: 'قانوني',
      footerPrivacy: 'سياسة الخصوصية',
      footerTerms: 'الشروط والأحكام',
      footerRights: 'جميع الحقوق محفوظة.',
      footerMilestone: 'المرحلة الأولى · HTML وCSS وJavaScript'
    }
  };

  var currentLang = 'en';

  function getSavedTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {}
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var toggle = document.getElementById('theme-toggle');
    if (toggle) {
      var isDark = theme === 'dark';
      toggle.setAttribute('aria-pressed', String(isDark));
      toggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    }
  }

  function initTheme() {
    applyTheme(getSavedTheme());
    var toggle = document.getElementById('theme-toggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch (e) {}
      });
    }

    if (window.matchMedia) {
      var media = window.matchMedia('(prefers-color-scheme: dark)');
      var onMediaChange = function (e) {
        try {
          if (localStorage.getItem(THEME_KEY)) return;
        } catch (err) {}
        applyTheme(e.matches ? 'dark' : 'light');
      };
      if (media.addEventListener) {
        media.addEventListener('change', onMediaChange);
      }
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    var dict = TRANSLATIONS[currentLang];
    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');

    var nodes = document.querySelectorAll('[data-i18n]');
    nodes.forEach(function (node) {
      var key = node.getAttribute('data-i18n');
      if (dict[key]) {
        node.textContent = dict[key];
      }
    });

    var langBtn = document.getElementById('lang-toggle');
    var langLabel = document.getElementById('lang-label');
    if (langLabel) {
      langLabel.textContent = currentLang === 'ar' ? 'EN' : 'AR';
    }
    if (langBtn) {
      langBtn.setAttribute('aria-label', currentLang === 'ar' ? 'Switch language to English' : 'Switch language to Arabic');
    }

    var nameInput = document.getElementById('contact-name');
    var emailInput = document.getElementById('contact-email');
    var msgInput = document.getElementById('contact-message');
    if (nameInput && emailInput && msgInput) {
      if (currentLang === 'ar') {
        nameInput.placeholder = 'أحمد محمد';
        emailInput.placeholder = 'ahmad@company.com';
        msgInput.placeholder = 'حدثنا عن أهداف مشروعك والجدول الزمني...';
      } else {
        nameInput.placeholder = 'Jane Doe';
        emailInput.placeholder = 'jane@company.com';
        msgInput.placeholder = 'Tell us about your goals and timeline...';
      }
    }
  }

  function initLanguage() {
    var saved = 'en';
    try {
      saved = localStorage.getItem(LANG_KEY) === 'ar' ? 'ar' : 'en';
    } catch (e) {}
    applyLanguage(saved);

    var toggle = document.getElementById('lang-toggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        var next = currentLang === 'ar' ? 'en' : 'ar';
        applyLanguage(next);
        try {
          localStorage.setItem(LANG_KEY, next);
        } catch (e) {}
      });
    }
  }

  function initHeadroomAndMenu() {
    var header = document.getElementById('site-header');
    var menuBtn = document.getElementById('mobile-menu-toggle');
    var mobileNav = document.getElementById('mobile-nav');

    function closeMobileNav() {
      if (!mobileNav || !menuBtn) return;
      mobileNav.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'Open menu');
    }

    if (menuBtn && mobileNav) {
      menuBtn.addEventListener('click', function () {
        var willOpen = mobileNav.hidden;
        mobileNav.hidden = !willOpen;
        menuBtn.setAttribute('aria-expanded', String(willOpen));
        menuBtn.setAttribute('aria-label', willOpen ? 'Close menu' : 'Open menu');
        if (willOpen && header) header.classList.remove('is-hidden');
      });

      mobileNav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeMobileNav);
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !mobileNav.hidden) {
          closeMobileNav();
          menuBtn.focus();
        }
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth >= 860) closeMobileNav();
      });
    }

    if (!header) return;
    var lastY = window.scrollY || 0;
    var ticking = false;

    function updateHeader() {
      var y = window.scrollY || 0;
      var menuOpen = mobileNav && !mobileNav.hidden;
      var hasFocusInside = header.contains(document.activeElement);

      header.classList.toggle('is-scrolled', y > 10);

      if (y <= 60 || menuOpen || hasFocusInside) {
        header.classList.remove('is-hidden');
      } else if (y > lastY && y - lastY > 6) {
        header.classList.add('is-hidden');
      } else if (y < lastY && lastY - y > 6) {
        header.classList.remove('is-hidden');
      }

      lastY = y;
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateHeader);
      }
    }, { passive: true });
  }

  function initScrollReveal() {
    var targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      targets.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initDisabledProjectTooltips() {
    var disabledCards = document.querySelectorAll('.project-card--disabled');
    if (!disabledCards.length) return;

    function clearAllTapped() {
      disabledCards.forEach(function (card) {
        card.classList.remove('is-tapped');
      });
    }

    disabledCards.forEach(function (card) {
      card.addEventListener('click', function (e) {
        e.preventDefault();
        var wasTapped = card.classList.contains('is-tapped');
        clearAllTapped();
        if (!wasTapped) {
          card.classList.add('is-tapped');
        }
      });

      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          var wasTapped = card.classList.contains('is-tapped');
          clearAllTapped();
          if (!wasTapped) {
            card.classList.add('is-tapped');
          }
        } else if (e.key === 'Escape') {
          card.classList.remove('is-tapped');
        }
      });

      card.addEventListener('blur', function () {
        card.classList.remove('is-tapped');
      });
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.project-card--disabled')) {
        clearAllTapped();
      }
    });
  }

  function initContactForm() {
    var form = document.getElementById('contact-form');
    var status = document.getElementById('contact-status');
    if (!form || !status) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('contact-name').value.trim();
      var email = document.getElementById('contact-email').value.trim();
      var message = document.getElementById('contact-message').value.trim();
      var dict = TRANSLATIONS[currentLang];

      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      status.classList.add('is-visible');

      if (!name || !emailOk || !message) {
        status.classList.remove('is-success');
        status.classList.add('is-error');
        status.textContent = dict.formError;
        return;
      }

      status.classList.remove('is-error');
      status.classList.add('is-success');
      status.textContent = dict.formSuccess;
      form.reset();
    });
  }

  function initFooterYear() {
    var yearEl = document.getElementById('footer-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  initTheme();
  initLanguage();
  initHeadroomAndMenu();
  initScrollReveal();
  initDisabledProjectTooltips();
  initContactForm();
  initFooterYear();
})();
