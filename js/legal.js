(function () {
  'use strict';

  var THEME_KEY = 'raoua-theme';
  var LANG_KEY = 'raoua-lang';

  var TRANSLATIONS = {
    en: {
      skipToContent: 'Skip to main content',
      brandName: 'Raoua Studio',
      navHome: 'Home',
      navStore: 'Store',
      legalEyebrow: 'Trust & Transparency',
      legalTitle: 'Legal Information',
      legalSubtitle: 'Review how Raoua Studio handles browser preferences, demo data, and usage guidelines.',
      tabPrivacy: 'Privacy Policy',
      tabTerms: 'Terms and Conditions',
      privacyHeading: 'Privacy Policy',
      privacyUpdated: 'Last updated: December 19, 2026 · Placeholder Milestone #1 policy',
      privacySec1Title: '1. Overview',
      privacySec1Body: 'Raoua Studio respects your privacy. This Milestone #1 website is a static front-end demonstration and does not operate a backend server, user accounts, or payment processing.',
      privacySec2Title: '2. Information Stored Locally',
      privacySec2Body: 'To enhance your browsing experience, the site stores a small set of preferences strictly in your browser using localStorage:',
      privacyLi1: 'Color theme preference (light or dark mode).',
      privacyLi2: 'Language and reading direction (English LTR or Arabic RTL).',
      privacyLi3: 'Store layout view preference (grid or list) and demo cart items.',
      privacySec3Title: '3. Third-Party Requests',
      privacySec3Body: 'The E-Store page fetches read-only product and category data from fakestoreapi.com. No personal information or shopping cart state is transmitted to that API.',
      privacySec4Title: '4. Your Choices & Controls',
      privacySec4Body: "You can clear your saved theme, language, layout, and cart items at any time by clearing your browser's site data for this domain.",
      privacySec5Title: '5. Contact',
      privacySec5Body: 'If you have questions about this placeholder policy, please reach out via the contact section on the Home page or at hello@raouastudio.example.',
      termsHeading: 'Terms and Conditions',
      termsUpdated: 'Last updated: December 19, 2026 · Placeholder Milestone #1 terms',
      termsSec1Title: '1. Acceptance of Terms',
      termsSec1Body: 'By accessing and browsing the Raoua Studio website, you agree to these placeholder terms created for Milestone #1 evaluation and demonstration purposes.',
      termsSec2Title: '2. Demo Storefront Disclaimer',
      termsSec2Body: 'All products, prices, descriptions, and images shown in the E-Store originate from the public Fake Store API. No real purchases, orders, or shipments are processed on this site.',
      termsSec3Title: '3. Upcoming Projects',
      termsSec3Body: 'Projects labeled "Coming soon" represent planned concepts and are intentionally disabled until future milestones are released.',
      termsSec4Title: '4. Intellectual Property',
      termsSec4Body: 'The Raoua Studio branding, layout design, stylesheet architecture, and custom JavaScript code belong to the project repository owner unless otherwise noted.',
      termsSec5Title: '5. Limitation of Liability',
      termsSec5Body: 'This demonstration site is provided "as is" without warranties of any kind. External API availability and network performance are outside the control of this application.',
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
      navStore: 'المتجر',
      legalEyebrow: 'الثقة والشفافية',
      legalTitle: 'المعلومات القانونية',
      legalSubtitle: 'تعرف على كيفية تعامل استوديو روعة مع تفضيلات المتصفح والبيانات التجريبية وإرشادات الاستخدام.',
      tabPrivacy: 'سياسة الخصوصية',
      tabTerms: 'الشروط والأحكام',
      privacyHeading: 'سياسة الخصوصية',
      privacyUpdated: 'آخر تحديث: 19 ديسمبر 2026 · سياسة تجريبية للمرحلة الأولى',
      privacySec1Title: '1. نظرة عامة',
      privacySec1Body: 'يحترم استوديو روعة خصوصيتك. هذا الموقع في المرحلة الأولى هو نموذج واجهة أمامية ثابت لا يشغّل خادماً خلفياً أو حسابات مستخدمين أو معالجة مدفوعات.',
      privacySec2Title: '2. المعلومات المحفوظة محلياً',
      privacySec2Body: 'لتحسين تجربة التصفح، يحتفظ الموقع بمجموعة صغيرة من التفضيلات داخل متصفحك فقط باستخدام localStorage:',
      privacyLi1: 'تفضيل مظهر الألوان (الوضع الفاتح أو الداكن).',
      privacyLi2: 'اللغة واتجاه القراءة (الإنجليزية أو العربية من اليمين إلى اليسار).',
      privacyLi3: 'طريقة عرض المتجر (شبكة أو قائمة) وعناصر السلة التجريبية.',
      privacySec3Title: '3. طلبات الجهات الخارجية',
      privacySec3Body: 'تجلب صفحة المتجر بيانات المنتجات والأقسام للقراءة فقط من fakestoreapi.com. لا يتم إرسال أي بيانات شخصية أو حالة السلة إلى تلك الواجهة.',
      privacySec4Title: '4. خياراتك وتحكمك',
      privacySec4Body: 'يمكنك مسح المظهر واللغة وطريقة العرض وعناصر السلة في أي وقت عبر مسح بيانات الموقع من متصفحك.',
      privacySec5Title: '5. التواصل',
      privacySec5Body: 'إذا كانت لديك أسئلة حول هذه السياسة التجريبية، يرجى التواصل معنا عبر قسم التواصل في الصفحة الرئيسية أو على البريد hello@raouastudio.example.',
      termsHeading: 'الشروط والأحكام',
      termsUpdated: 'آخر تحديث: 19 ديسمبر 2026 · شروط تجريبية للمرحلة الأولى',
      termsSec1Title: '1. قبول الشروط',
      termsSec1Body: 'بدخولك وتصفحك لموقع استوديو روعة، فإنك توافق على هذه الشروط التجريبية المعدة لأغراض التقييم والعرض في المرحلة الأولى.',
      termsSec2Title: '2. إخلاء مسؤولية المتجر التجريبي',
      termsSec2Body: 'جميع المنتجات والأسعار والأوصاف والصور في المتجر مصدرها Fake Store API العامة. لا تتم أي عمليات شراء أو طلبات أو شحن حقيقية عبر هذا الموقع.',
      termsSec3Title: '3. المشاريع القادمة',
      termsSec3Body: 'المشاريع الموسومة بعبارة "قريباً" تمثل أفكاراً مخططة ومعطلة عمداً حتى إطلاق المراحل المستقبلية.',
      termsSec4Title: '4. الملكية الفكرية',
      termsSec4Body: 'العلامة التجارية وتصميم الواجهة وهيكلة الأنماط وشيفرة JavaScript تعود لمالك المستودع ما لم يُذكر خلاف ذلك.',
      termsSec5Title: '5. حدود المسؤولية',
      termsSec5Body: 'يُقدم هذا الموقع التجريبي "كما هو" دون أي ضمانات. توفر واجهة API الخارجية وسرعة الشبكة خارج نطاق تحكم هذا التطبيق.',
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
  }

  function applyLanguage(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    var dict = TRANSLATIONS[currentLang];
    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');

    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      var key = node.getAttribute('data-i18n');
      if (dict[key]) {
        node.textContent = dict[key];
      }
    });

    var langLabel = document.getElementById('lang-label');
    var langBtn = document.getElementById('lang-toggle');
    if (langLabel) langLabel.textContent = currentLang === 'ar' ? 'EN' : 'AR';
    if (langBtn) {
      langBtn.setAttribute('aria-label', currentLang === 'ar' ? 'Switch language to English' : 'Switch language to Arabic');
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

    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var y = window.scrollY || 0;
        var menuOpen = mobileNav && !mobileNav.hidden;
        header.classList.toggle('is-scrolled', y > 10);

        if (y <= 60 || menuOpen || header.contains(document.activeElement)) {
          header.classList.remove('is-hidden');
        } else if (y > lastY && y - lastY > 6) {
          header.classList.add('is-hidden');
        } else if (y < lastY && lastY - y > 6) {
          header.classList.remove('is-hidden');
        }
        lastY = y;
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- Accessible Tabs Synced With URL Hash ---------- */
  function initTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
    var panels = {
      privacy: document.getElementById('panel-privacy'),
      terms: document.getElementById('panel-terms')
    };

    function activateTab(tabName, options) {
      var opts = options || {};
      var target = tabName === 'terms' ? 'terms' : 'privacy';

      tabs.forEach(function (tab) {
        var isSelected = tab.getAttribute('data-tab') === target;
        tab.setAttribute('aria-selected', String(isSelected));
        tab.setAttribute('tabindex', isSelected ? '0' : '-1');
        if (isSelected && opts.focus) {
          tab.focus();
        }
      });

      Object.keys(panels).forEach(function (key) {
        if (panels[key]) {
          panels[key].hidden = key !== target;
        }
      });

      if (opts.updateHash && window.location.hash !== '#' + target) {
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '#' + target);
        } else {
          window.location.hash = target;
        }
      }
    }

    function syncFromHash() {
      var hash = window.location.hash.replace('#', '').toLowerCase();
      activateTab(hash === 'terms' ? 'terms' : 'privacy', { updateHash: false, focus: false });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activateTab(tab.getAttribute('data-tab'), { updateHash: true, focus: false });
      });

      tab.addEventListener('keydown', function (e) {
        var isRtl = document.documentElement.getAttribute('dir') === 'rtl';
        var nextIndex = index;

        if (e.key === 'ArrowRight') {
          e.preventDefault();
          nextIndex = isRtl
            ? (index - 1 + tabs.length) % tabs.length
            : (index + 1) % tabs.length;
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          nextIndex = isRtl
            ? (index + 1) % tabs.length
            : (index - 1 + tabs.length) % tabs.length;
        } else if (e.key === 'Home') {
          e.preventDefault();
          nextIndex = 0;
        } else if (e.key === 'End') {
          e.preventDefault();
          nextIndex = tabs.length - 1;
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activateTab(tab.getAttribute('data-tab'), { updateHash: true, focus: false });
          return;
        } else {
          return;
        }

        var nextTab = tabs[nextIndex];
        activateTab(nextTab.getAttribute('data-tab'), { updateHash: true, focus: true });
      });
    });

    window.addEventListener('hashchange', syncFromHash);
    syncFromHash();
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
  initTabs();
  initFooterYear();
})();
