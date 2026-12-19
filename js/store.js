(function () {
  'use strict';

  var API_BASE = 'https://fakestoreapi.com';
  var THEME_KEY = 'raoua-theme';
  var LANG_KEY = 'raoua-lang';
  var CART_KEY = 'raoua-cart';
  var VIEW_KEY = 'raoua-store-view';
  var ITEMS_PER_PAGE = 8;

  var TRANSLATIONS = {
    en: {
      skipToContent: 'Skip to main content',
      brandName: 'Raoua Studio',
      navHome: 'Home',
      navStore: 'Store',
      storeEyebrow: 'Milestone #1 · Live Demo',
      storeTitle: 'Raoua Studio E-Store',
      storeSubtitle: 'Catalog fetched once from Fake Store API with client-side category filtering, debounced search, price sorting, pagination, and a persistent cart.',
      searchLabel: 'Search products by title',
      searchPlaceholder: 'Search products...',
      sortLabel: 'Sort products',
      sortDefault: 'Sort: Featured',
      sortLowHigh: 'Price: Low to High',
      sortHighLow: 'Price: High to Low',
      viewGrid: 'Grid',
      viewList: 'List',
      productsHeading: 'Products',
      allCategories: 'All',
      addToCart: 'Add to cart',
      adding: 'Adding...',
      added: 'Added',
      cartTitle: 'Shopping Cart',
      cartTotal: 'Total',
      cartNote: 'Cart is saved locally in your browser. Checkout is not part of Milestone #1.',
      cartEmptyTitle: 'Your cart is empty',
      cartEmptyDesc: 'Add products from the catalog to see them here.',
      remove: 'Remove',
      clearFilters: 'Clear filters',
      tryAgain: 'Try again',
      errorTitle: 'Could not load products',
      errorDesc: 'Please check your connection and try fetching the catalog again.',
      noMatchPrefix: 'No products match ',
      noMatchCategory: 'No products available in this category.',
      emptyDesc: 'Try adjusting your search query or clearing active filters.',
      previous: 'Previous',
      next: 'Next',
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
      storeEyebrow: 'المرحلة الأولى · تجربة مباشرة',
      storeTitle: 'متجر استوديو روعة',
      storeSubtitle: 'يتم جلب المنتجات مرة واحدة من Fake Store API مع تصفية وبحث مؤجل وترتيب وصفحات وسلة محفوظة محلياً.',
      searchLabel: 'ابحث عن المنتجات بالعنوان',
      searchPlaceholder: 'ابحث عن المنتجات...',
      sortLabel: 'ترتيب المنتجات',
      sortDefault: 'الترتيب: الافتراضي',
      sortLowHigh: 'السعر: من الأقل للأعلى',
      sortHighLow: 'السعر: من الأعلى للأقل',
      viewGrid: 'شبكة',
      viewList: 'قائمة',
      productsHeading: 'المنتجات',
      allCategories: 'الكل',
      addToCart: 'أضف للسلة',
      adding: 'جاري الإضافة...',
      added: 'تمت الإضافة',
      cartTitle: 'سلة التسوق',
      cartTotal: 'الإجمالي',
      cartNote: 'يتم حفظ السلة محلياً في متصفحك. الدفع غير مشمول في المرحلة الأولى.',
      cartEmptyTitle: 'سلتك فارغة',
      cartEmptyDesc: 'أضف منتجات من المتجر لتظهر هنا.',
      remove: 'حذف',
      clearFilters: 'مسح الفلاتر',
      tryAgain: 'حاول مرة أخرى',
      errorTitle: 'تعذر تحميل المنتجات',
      errorDesc: 'يرجى التحقق من الاتصال ثم إعادة المحاولة.',
      noMatchPrefix: 'لا توجد منتجات تطابق ',
      noMatchCategory: 'لا توجد منتجات في هذا القسم حالياً.',
      emptyDesc: 'جرّب تعديل كلمات البحث أو مسح الفلاتر النشطة.',
      previous: 'السابق',
      next: 'التالي',
      footerDesc: 'استوديو هندسة برمجيات حديث يصمم تطبيقات ويب متاحة وتجارب تجارة رقمية.',
      footerNavHeading: 'التنقل',
      footerLegalHeading: 'قانوني',
      footerPrivacy: 'سياسة الخصوصية',
      footerTerms: 'الشروط والأحكام',
      footerRights: 'جميع الحقوق محفوظة.',
      footerMilestone: 'المرحلة الأولى · HTML وCSS وJavaScript'
    }
  };

  /* ---------- Application State ---------- */
  var state = {
    lang: 'en',
    products: [],
    categories: [],
    selectedCategory: 'all',
    searchQuery: '',
    sortBy: 'default',
    currentPage: 1,
    viewMode: 'grid',
    isLoading: true,
    hasError: false,
    hasFetchedOnce: false,
    cart: [],
    lastOpener: null
  };

  /* ---------- DOM References ---------- */
  var productsContainer = document.getElementById('products-container');
  var categoryBar = document.getElementById('category-bar');
  var resultsSummary = document.getElementById('results-summary');
  var paginationEl = document.getElementById('pagination');
  var searchInput = document.getElementById('search-input');
  var searchClearBtn = document.getElementById('search-clear-btn');
  var sortSelect = document.getElementById('sort-select');
  var viewGridBtn = document.getElementById('view-grid-btn');
  var viewListBtn = document.getElementById('view-list-btn');
  var cartOpenBtn = document.getElementById('cart-open-btn');
  var cartCountBadge = document.getElementById('cart-count');
  var productDialog = document.getElementById('product-dialog');
  var productDialogBody = document.getElementById('product-dialog-body');
  var productDialogClose = document.getElementById('product-dialog-close');
  var productDialogTitle = document.getElementById('product-dialog-title');
  var cartDialog = document.getElementById('cart-dialog');
  var cartDialogBody = document.getElementById('cart-dialog-body');
  var cartDialogFooter = document.getElementById('cart-dialog-footer');
  var cartDialogClose = document.getElementById('cart-dialog-close');
  var cartTotalValue = document.getElementById('cart-total-value');

  /* ---------- Utility Helpers ---------- */
  function t(key) {
    return (TRANSLATIONS[state.lang] && TRANSLATIONS[state.lang][key]) || TRANSLATIONS.en[key] || key;
  }

  function formatPrice(value) {
    var num = Number(value);
    if (!Number.isFinite(num)) num = 0;
    return '$' + num.toFixed(2);
  }

  function safeImageUrl(url) {
    if (typeof url === 'string' && (url.indexOf('https://') === 0 || url.indexOf('http://') === 0)) {
      return url;
    }
    return '';
  }

  function createEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  function clearEl(el) {
    while (el.firstChild) {
      el.removeChild(el.firstChild);
    }
  }

  /* ---------- Theme, Language, Headroom ---------- */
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
    state.lang = lang === 'ar' ? 'ar' : 'en';
    document.documentElement.setAttribute('lang', state.lang);
    document.documentElement.setAttribute('dir', state.lang === 'ar' ? 'rtl' : 'ltr');

    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      var key = node.getAttribute('data-i18n');
      if (TRANSLATIONS[state.lang][key]) {
        node.textContent = TRANSLATIONS[state.lang][key];
      }
    });

    if (searchInput) {
      searchInput.placeholder = t('searchPlaceholder');
    }

    var langLabel = document.getElementById('lang-label');
    var langBtn = document.getElementById('lang-toggle');
    if (langLabel) langLabel.textContent = state.lang === 'ar' ? 'EN' : 'AR';
    if (langBtn) {
      langBtn.setAttribute('aria-label', state.lang === 'ar' ? 'Switch language to English' : 'Switch language to Arabic');
    }

    if (!state.isLoading && !state.hasError) {
      renderCategories();
      renderStore();
    } else if (state.hasError) {
      renderErrorState();
    }
    if (cartDialog && cartDialog.open) {
      renderCartModal();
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
        var next = state.lang === 'ar' ? 'en' : 'ar';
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
        var modalOpen = (productDialog && productDialog.open) || (cartDialog && cartDialog.open);
        var menuOpen = mobileNav && !mobileNav.hidden;
        header.classList.toggle('is-scrolled', y > 10);

        if (y <= 60 || modalOpen || menuOpen || header.contains(document.activeElement)) {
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

  /* ---------- Cart Persistence ---------- */
  function loadCart() {
    try {
      var raw = localStorage.getItem(CART_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      state.cart = Array.isArray(parsed) ? parsed.filter(function (item) {
        return item && typeof item.id === 'number' && item.quantity > 0;
      }) : [];
    } catch (e) {
      state.cart = [];
    }
    updateCartBadge(false);
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
    } catch (e) {}
  }

  function getTotalCartCount() {
    return state.cart.reduce(function (sum, item) {
      return sum + item.quantity;
    }, 0);
  }

  function updateCartBadge(animate) {
    var count = getTotalCartCount();
    cartCountBadge.textContent = String(count);
    cartCountBadge.classList.toggle('is-empty', count === 0);
    if (animate) {
      cartCountBadge.classList.remove('is-bump');
      // Force reflow so animation reliably restarts
      void cartCountBadge.offsetWidth;
      cartCountBadge.classList.add('is-bump');
    }
  }

  function addProductToCart(product, triggerBtn) {
    if (!product || !triggerBtn || triggerBtn.disabled) return;
    triggerBtn.disabled = true;
    triggerBtn.classList.add('is-loading');
    clearEl(triggerBtn);
    triggerBtn.appendChild(createEl('span', 'btn-spinner'));
    triggerBtn.appendChild(createEl('span', '', t('adding')));

    window.setTimeout(function () {
      var existing = state.cart.find(function (item) {
        return item.id === product.id;
      });
      if (existing) {
        existing.quantity += 1;
      } else {
        state.cart.push({
          id: product.id,
          title: String(product.title || ''),
          price: Number(product.price) || 0,
          image: safeImageUrl(product.image),
          quantity: 1
        });
      }
      saveCart();
      updateCartBadge(true);
      console.log('[cart] added product ' + product.id);

      triggerBtn.classList.remove('is-loading');
      triggerBtn.classList.add('is-added');
      clearEl(triggerBtn);
      triggerBtn.textContent = '✓ ' + t('added');

      window.setTimeout(function () {
        if (!triggerBtn.isConnected) return;
        triggerBtn.classList.remove('is-added');
        triggerBtn.disabled = false;
        triggerBtn.textContent = t('addToCart');
      }, 950);
    }, 280);
  }

  function updateCartItemQty(productId, delta) {
    var item = state.cart.find(function (entry) {
      return entry.id === productId;
    });
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
      removeCartItem(productId);
      return;
    }
    saveCart();
    updateCartBadge(false);
    console.log('[cart] updated product ' + productId + ' qty = ' + item.quantity);
    renderCartModal();
  }

  function removeCartItem(productId) {
    state.cart = state.cart.filter(function (entry) {
      return entry.id !== productId;
    });
    saveCart();
    updateCartBadge(false);
    console.log('[cart] removed product ' + productId);
    renderCartModal();
  }

  /* ---------- View Mode (Single Class on Container) ---------- */
  function applyViewMode(mode) {
    state.viewMode = mode === 'list' ? 'list' : 'grid';
    var isList = state.viewMode === 'list';
    productsContainer.classList.toggle('is-list', isList);
    viewGridBtn.setAttribute('aria-pressed', String(!isList));
    viewListBtn.setAttribute('aria-pressed', String(isList));
  }

  function initViewToggle() {
    var saved = 'grid';
    try {
      saved = localStorage.getItem(VIEW_KEY) === 'list' ? 'list' : 'grid';
    } catch (e) {}
    applyViewMode(saved);

    viewGridBtn.addEventListener('click', function () {
      applyViewMode('grid');
      try { localStorage.setItem(VIEW_KEY, 'grid'); } catch (e) {}
    });

    viewListBtn.addEventListener('click', function () {
      applyViewMode('list');
      try { localStorage.setItem(VIEW_KEY, 'list'); } catch (e) {}
    });
  }

  /* ---------- Skeletons ---------- */
  function renderSkeletons() {
    productsContainer.setAttribute('aria-busy', 'true');
    clearEl(categoryBar);
    for (var c = 0; c < 5; c++) {
      categoryBar.appendChild(createEl('div', 'skeleton skeleton-pill'));
    }

    clearEl(productsContainer);
    for (var i = 0; i < ITEMS_PER_PAGE; i++) {
      var card = createEl('div', 'skeleton-card');
      card.setAttribute('aria-hidden', 'true');
      card.appendChild(createEl('div', 'skeleton skeleton-media'));
      var body = createEl('div', 'skeleton-body');
      body.appendChild(createEl('div', 'skeleton skeleton-line skeleton-line--short'));
      body.appendChild(createEl('div', 'skeleton skeleton-line'));
      body.appendChild(createEl('div', 'skeleton skeleton-line skeleton-line--med'));
      var row = createEl('div', 'skeleton-row');
      row.appendChild(createEl('div', 'skeleton skeleton-price'));
      row.appendChild(createEl('div', 'skeleton skeleton-btn'));
      body.appendChild(row);
      card.appendChild(body);
      productsContainer.appendChild(card);
    }

    paginationEl.hidden = true;
    resultsSummary.textContent = state.lang === 'ar' ? 'جاري تحميل المنتجات...' : 'Loading products...';
  }

  /* ---------- Fetch Once From Fake Store API ---------- */
  function fetchCatalog() {
    state.isLoading = true;
    state.hasError = false;
    renderSkeletons();
    console.log('[store] fetching products and categories');

    Promise.all([
      fetch(API_BASE + '/products'),
      fetch(API_BASE + '/products/categories')
    ])
      .then(function (responses) {
        if (!responses[0].ok || !responses[1].ok) {
          throw new Error('HTTP error fetching catalog');
        }
        return Promise.all([responses[0].json(), responses[1].json()]);
      })
      .then(function (results) {
        var products = results[0];
        var categories = results[1];
        if (!Array.isArray(products) || !Array.isArray(categories)) {
          throw new Error('Invalid API payload');
        }
        state.products = products;
        state.categories = categories;
        state.hasFetchedOnce = true;
        state.isLoading = false;
        state.hasError = false;
        productsContainer.setAttribute('aria-busy', 'false');
        renderCategories();
        renderStore();
      })
      .catch(function (err) {
        state.isLoading = false;
        state.hasError = true;
        productsContainer.setAttribute('aria-busy', 'false');
        console.warn('[store] fetch failed:', err.message);
        renderErrorState();
      });
  }

  /* ---------- Category Filter ---------- */
  function renderCategories() {
    clearEl(categoryBar);
    var allList = ['all'].concat(state.categories);

    allList.forEach(function (category) {
      var label = category === 'all' ? t('allCategories') : String(category);
      var btn = createEl('button', 'category-pill', label);
      btn.type = 'button';
      btn.setAttribute('aria-pressed', String(state.selectedCategory === category));
      btn.addEventListener('click', function () {
        if (state.selectedCategory === category) return;
        state.selectedCategory = category;
        state.currentPage = 1;
        console.log('[filter] category = ' + category);
        renderCategories();
        renderStore();
      });
      categoryBar.appendChild(btn);
    });
  }

  /* ---------- Pipeline: Filter -> Search -> Sort -> Paginate ---------- */
  function getProcessedProducts() {
    // 1. Filter by category
    var list = state.products.filter(function (product) {
      if (state.selectedCategory === 'all') return true;
      return String(product.category) === state.selectedCategory;
    });

    // 2. Search in titles
    var q = state.searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(function (product) {
        return String(product.title || '').toLowerCase().indexOf(q) !== -1;
      });
    }

    // 3. Sort
    var sorted = list.slice();
    if (state.sortBy === 'price-asc') {
      sorted.sort(function (a, b) {
        return Number(a.price) - Number(b.price);
      });
    } else if (state.sortBy === 'price-desc') {
      sorted.sort(function (a, b) {
        return Number(b.price) - Number(a.price);
      });
    }

    // 4. Paginate
    var total = sorted.length;
    var totalPages = Math.max(1, Math.ceil(total / ITEMS_PER_PAGE));
    if (state.currentPage > totalPages) state.currentPage = totalPages;
    if (state.currentPage < 1) state.currentPage = 1;

    var startIndex = (state.currentPage - 1) * ITEMS_PER_PAGE;
    var endIndex = Math.min(startIndex + ITEMS_PER_PAGE, total);
    var pageItems = sorted.slice(startIndex, endIndex);

    return {
      total: total,
      totalPages: totalPages,
      startIndex: startIndex,
      endIndex: endIndex,
      items: pageItems
    };
  }

  /* ---------- Render States & Products (Safe DOM Only) ---------- */
  function renderErrorState() {
    clearEl(categoryBar);
    clearEl(productsContainer);
    paginationEl.hidden = true;
    resultsSummary.textContent = t('errorTitle');

    var panel = createEl('div', 'state-panel');
    var iconWrap = createEl('div', 'state-icon state-icon--error', '!');
    iconWrap.setAttribute('aria-hidden', 'true');
    iconWrap.style.fontWeight = '800';
    iconWrap.style.fontSize = '1.4rem';

    var title = createEl('h3', '', t('errorTitle'));
    var desc = createEl('p', '', t('errorDesc'));
    var retryBtn = createEl('button', 'btn btn-primary', t('tryAgain'));
    retryBtn.type = 'button';
    retryBtn.addEventListener('click', fetchCatalog);

    panel.appendChild(iconWrap);
    panel.appendChild(title);
    panel.appendChild(desc);
    panel.appendChild(retryBtn);
    productsContainer.appendChild(panel);
  }

  function renderEmptyState() {
    clearEl(productsContainer);
    paginationEl.hidden = true;

    var panel = createEl('div', 'state-panel');
    var iconWrap = createEl('div', 'state-icon', '0');
    iconWrap.setAttribute('aria-hidden', 'true');
    iconWrap.style.fontWeight = '800';

    var trimmed = state.searchQuery.trim();
    var headingText = trimmed
      ? t('noMatchPrefix') + '"' + trimmed + '"'
      : t('noMatchCategory');

    var title = createEl('h3', '', headingText);
    var desc = createEl('p', '', t('emptyDesc'));
    var clearBtn = createEl('button', 'btn btn-primary', t('clearFilters'));
    clearBtn.type = 'button';
    clearBtn.addEventListener('click', clearAllFilters);

    panel.appendChild(iconWrap);
    panel.appendChild(title);
    panel.appendChild(desc);
    panel.appendChild(clearBtn);
    productsContainer.appendChild(panel);
  }

  function clearAllFilters() {
    state.selectedCategory = 'all';
    state.searchQuery = '';
    state.sortBy = 'default';
    state.currentPage = 1;
    searchInput.value = '';
    searchClearBtn.hidden = true;
    sortSelect.value = 'default';
    console.log('[filter] category = all');
    console.log('[search] running for ""');
    renderCategories();
    renderStore();
  }

  function renderProductCard(product) {
    var card = createEl('article', 'product-card');

    var media = createEl('button', 'product-media');
    media.type = 'button';
    media.setAttribute('aria-label', 'View details for ' + String(product.title || 'product'));
    var img = document.createElement('img');
    img.src = safeImageUrl(product.image);
    img.alt = String(product.title || '');
    img.loading = 'lazy';
    media.appendChild(img);
    media.addEventListener('click', function () {
      openProductModal(product, media);
    });

    var content = createEl('div', 'product-content');
    content.appendChild(createEl('span', 'product-category', String(product.category || '')));

    var titleBtn = createEl('button', 'product-title', String(product.title || ''));
    titleBtn.type = 'button';
    titleBtn.addEventListener('click', function () {
      openProductModal(product, titleBtn);
    });
    content.appendChild(titleBtn);

    content.appendChild(createEl('p', 'product-desc', String(product.description || '')));

    var bottom = createEl('div', 'product-bottom');
    bottom.appendChild(createEl('span', 'product-price', formatPrice(product.price)));

    var addBtn = createEl('button', 'btn btn-primary btn-sm add-to-cart-btn', t('addToCart'));
    addBtn.type = 'button';
    addBtn.addEventListener('click', function () {
      addProductToCart(product, addBtn);
    });
    bottom.appendChild(addBtn);

    content.appendChild(bottom);
    card.appendChild(media);
    card.appendChild(content);
    return card;
  }

  function renderPagination(totalPages) {
    clearEl(paginationEl);
    if (totalPages <= 1) {
      paginationEl.hidden = true;
      return;
    }
    paginationEl.hidden = false;

    var prevBtn = createEl('button', 'page-btn', t('previous'));
    prevBtn.type = 'button';
    prevBtn.disabled = state.currentPage === 1;
    prevBtn.addEventListener('click', function () {
      if (state.currentPage > 1) {
        state.currentPage -= 1;
        renderStore();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    paginationEl.appendChild(prevBtn);

    for (var p = 1; p <= totalPages; p++) {
      (function (pageNum) {
        var btn = createEl('button', 'page-btn', String(pageNum));
        btn.type = 'button';
        if (pageNum === state.currentPage) {
          btn.setAttribute('aria-current', 'page');
        }
        btn.setAttribute('aria-label', 'Page ' + pageNum);
        btn.addEventListener('click', function () {
          if (state.currentPage === pageNum) return;
          state.currentPage = pageNum;
          renderStore();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        paginationEl.appendChild(btn);
      })(p);
    }

    var nextBtn = createEl('button', 'page-btn', t('next'));
    nextBtn.type = 'button';
    nextBtn.disabled = state.currentPage === totalPages;
    nextBtn.addEventListener('click', function () {
      if (state.currentPage < totalPages) {
        state.currentPage += 1;
        renderStore();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    paginationEl.appendChild(nextBtn);
  }

  function renderStore() {
    var result = getProcessedProducts();

    if (result.total === 0) {
      resultsSummary.textContent = state.lang === 'ar' ? 'عرض 0 من 0' : 'Showing 0 of 0';
      renderEmptyState();
      return;
    }

    var from = result.startIndex + 1;
    var to = result.endIndex;
    resultsSummary.textContent = state.lang === 'ar'
      ? 'عرض ' + from + '-' + to + ' من ' + result.total
      : 'Showing ' + from + '-' + to + ' of ' + result.total;

    clearEl(productsContainer);
    result.items.forEach(function (product) {
      productsContainer.appendChild(renderProductCard(product));
    });

    renderPagination(result.totalPages);
  }

  /* ---------- Accessible Native <dialog> Modals ---------- */
  function setupDialog(dialogEl, closeBtn) {
    if (!dialogEl) return;

    function finishClose() {
      document.body.classList.remove('modal-open');
      if (state.lastOpener && typeof state.lastOpener.focus === 'function') {
        state.lastOpener.focus();
      }
      state.lastOpener = null;
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        dialogEl.close();
      });
    }

    // Close on backdrop click (click directly on dialog element outside inner content)
    dialogEl.addEventListener('click', function (e) {
      if (e.target === dialogEl) {
        dialogEl.close();
      }
    });

    dialogEl.addEventListener('close', finishClose);
  }

  function openProductModal(product, openerEl) {
    state.lastOpener = openerEl || document.activeElement;
    productDialogTitle.textContent = String(product.title || 'Product Details');
    clearEl(productDialogBody);

    var grid = createEl('div', 'product-modal-grid');
    var media = createEl('div', 'product-modal-media');
    var img = document.createElement('img');
    img.src = safeImageUrl(product.image);
    img.alt = String(product.title || '');
    media.appendChild(img);

    var info = createEl('div', 'product-modal-info');
    info.appendChild(createEl('span', 'product-category', String(product.category || '')));
    info.appendChild(createEl('span', 'product-modal-price', formatPrice(product.price)));
    info.appendChild(createEl('p', 'product-modal-desc', String(product.description || '')));

    var addBtn = createEl('button', 'btn btn-primary add-to-cart-btn', t('addToCart'));
    addBtn.type = 'button';
    addBtn.style.alignSelf = 'flex-start';
    addBtn.style.marginBlockStart = '8px';
    addBtn.addEventListener('click', function () {
      addProductToCart(product, addBtn);
    });
    info.appendChild(addBtn);

    grid.appendChild(media);
    grid.appendChild(info);
    productDialogBody.appendChild(grid);

    document.body.classList.add('modal-open');
    productDialog.showModal();
  }

  function renderCartModal() {
    clearEl(cartDialogBody);

    if (state.cart.length === 0) {
      cartDialogFooter.hidden = true;
      var empty = createEl('div', 'state-panel');
      empty.style.borderStyle = 'solid';
      empty.appendChild(createEl('h3', '', t('cartEmptyTitle')));
      empty.appendChild(createEl('p', '', t('cartEmptyDesc')));
      cartDialogBody.appendChild(empty);
      return;
    }

    var list = createEl('div', 'cart-items');
    var total = 0;

    state.cart.forEach(function (item) {
      total += item.price * item.quantity;

      var row = createEl('div', 'cart-item');
      var img = document.createElement('img');
      img.className = 'cart-item-img';
      img.src = safeImageUrl(item.image);
      img.alt = String(item.title || '');

      var info = createEl('div', 'cart-item-info');
      info.appendChild(createEl('h3', 'cart-item-title', String(item.title || '')));
      info.appendChild(createEl('span', 'cart-item-price', formatPrice(item.price) + ' × ' + item.quantity));

      var actions = createEl('div', 'cart-item-actions');
      var qtyWrap = createEl('div', 'qty-control');

      var decBtn = createEl('button', 'qty-btn', '−');
      decBtn.type = 'button';
      decBtn.setAttribute('aria-label', 'Decrease quantity of ' + item.title);
      decBtn.addEventListener('click', function () {
        updateCartItemQty(item.id, -1);
      });

      var qtyVal = createEl('span', 'qty-value', String(item.quantity));

      var incBtn = createEl('button', 'qty-btn', '+');
      incBtn.type = 'button';
      incBtn.setAttribute('aria-label', 'Increase quantity of ' + item.title);
      incBtn.addEventListener('click', function () {
        updateCartItemQty(item.id, 1);
      });

      qtyWrap.appendChild(decBtn);
      qtyWrap.appendChild(qtyVal);
      qtyWrap.appendChild(incBtn);

      var removeBtn = createEl('button', 'cart-remove-btn', t('remove'));
      removeBtn.type = 'button';
      removeBtn.addEventListener('click', function () {
        removeCartItem(item.id);
      });

      actions.appendChild(qtyWrap);
      actions.appendChild(removeBtn);

      row.appendChild(img);
      row.appendChild(info);
      row.appendChild(actions);
      list.appendChild(row);
    });

    cartDialogBody.appendChild(list);
    cartTotalValue.textContent = formatPrice(total);
    cartDialogFooter.hidden = false;
  }

  function initModals() {
    setupDialog(productDialog, productDialogClose);
    setupDialog(cartDialog, cartDialogClose);

    cartOpenBtn.addEventListener('click', function () {
      state.lastOpener = cartOpenBtn;
      renderCartModal();
      document.body.classList.add('modal-open');
      cartDialog.showModal();
    });
  }

  /* ---------- Search (300ms Debounce) & Sort ---------- */
  function initControls() {
    var debounceTimer = null;

    searchInput.addEventListener('input', function () {
      var val = searchInput.value;
      searchClearBtn.hidden = val.length === 0;
      window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(function () {
        state.searchQuery = val;
        state.currentPage = 1;
        console.log('[search] running for "' + val.trim() + '"');
        renderStore();
      }, 300);
    });

    searchClearBtn.addEventListener('click', function () {
      window.clearTimeout(debounceTimer);
      searchInput.value = '';
      searchClearBtn.hidden = true;
      state.searchQuery = '';
      state.currentPage = 1;
      console.log('[search] running for ""');
      renderStore();
      searchInput.focus();
    });

    sortSelect.addEventListener('change', function () {
      state.sortBy = sortSelect.value;
      state.currentPage = 1;
      console.log('[sort] value = ' + state.sortBy);
      renderStore();
    });
  }

  function initFooterYear() {
    var yearEl = document.getElementById('footer-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ---------- Boot ---------- */
  initTheme();
  initHeadroomAndMenu();
  initViewToggle();
  loadCart();
  initModals();
  initControls();
  initFooterYear();
  initLanguage();
  fetchCatalog();
})();
