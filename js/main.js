// ============================================
// Зёрна — Основной скрипт (полный, финальный)
// ============================================

let currentMenuFilter = 'all';
let cart = [];
let loyaltyStamps = parseInt(localStorage.getItem('zerna-stamps') || '0');

document.addEventListener('DOMContentLoaded', () => {
  renderMenuFilters();
  renderMenuCards('all');
  setupBookingForm();
  renderReviews();
  setupStarRating();
  setupReviewForm();
  renderShopCards();
  setupCartModal();
  setupCheckout();
  setupSubscribeForm();
  setupLoyalty();
  setupChat();
  setupSmoothScroll();
  setupNavbarActiveLink();
  setupMobileScroll();
});

// ========== ПЛАВНЫЙ СКРОЛЛ ДЛЯ ЯКОРНЫХ ССЫЛОК ==========
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navbarHeight = document.getElementById('mainNav')?.offsetHeight || 80;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        const navCollapse = document.getElementById('navbarMain');
        if (navCollapse?.classList.contains('show')) {
          bootstrap.Collapse.getInstance(navCollapse).hide();
        }
      }
    });
  });
}

// ========== АКТИВНАЯ ССЫЛКА В НАВБАРЕ ==========
function setupNavbarActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('#mainNav .nav-link');
  
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 120;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// ========== МОБИЛЬНЫЙ ГОРИЗОНТАЛЬНЫЙ СКРОЛЛ ==========
function setupMobileScroll() {
  if (window.innerWidth > 768) return;
  
  function addScrollControls(container) {
    if (!container?.parentElement) return;
    
    if (container.parentElement.querySelector('.scroll-arrows')) return;
    
    const hint = document.createElement('div');
    hint.className = 'scroll-hint';
    hint.innerHTML = '<span></span>';
    container.parentElement.appendChild(hint);
    
    const arrows = document.createElement('div');
    arrows.className = 'scroll-arrows';
    arrows.innerHTML = `
      <button class="scroll-arrow scroll-left" title="Листать влево"><i class="bi bi-chevron-left"></i></button>
      <button class="scroll-arrow scroll-right" title="Листать вправо"><i class="bi bi-chevron-right"></i></button>
    `;
    container.parentElement.appendChild(arrows);
    
    const leftBtn = arrows.querySelector('.scroll-left');
    const rightBtn = arrows.querySelector('.scroll-right');
    
    leftBtn.addEventListener('click', () => container.scrollBy({ left: -290, behavior: 'smooth' }));
    rightBtn.addEventListener('click', () => container.scrollBy({ left: 290, behavior: 'smooth' }));
    
    function updateScrollState() {
      const isEnd = container.scrollLeft + container.clientWidth >= container.scrollWidth - 15;
      const isStart = container.scrollLeft <= 15;
      
      leftBtn.style.opacity = isStart ? '0.3' : '1';
      leftBtn.style.pointerEvents = isStart ? 'none' : 'auto';
      rightBtn.style.opacity = isEnd ? '0.3' : '1';
      rightBtn.style.pointerEvents = isEnd ? 'none' : 'auto';
      hint.style.opacity = isEnd ? '0' : '1';
    }
    
    container.addEventListener('scroll', updateScrollState);
    updateScrollState();
  }
  
  setTimeout(() => {
    addScrollControls(document.getElementById('menu-cards'));
    addScrollControls(document.getElementById('shop-cards'));
  }, 300);
  
  window.addEventListener('resize', () => {
    if (window.innerWidth <= 768) {
      addScrollControls(document.getElementById('menu-cards'));
      addScrollControls(document.getElementById('shop-cards'));
    }
  });
}

// ========== МЕНЮ: ФИЛЬТРЫ ==========
function renderMenuFilters() {
  const container = document.getElementById('menu-filters');
  if (!container) return;
  
  container.innerHTML = siteData.menuCategories.map(cat => `
    <button class="btn btn-filter ${cat.key === 'all' ? 'active' : ''}" data-filter="${cat.key}">
      <i class="bi ${cat.icon} me-2"></i>${cat.label}
    </button>
  `).join('');
  
  container.querySelectorAll('.btn-filter').forEach(btn => {
    btn.addEventListener('click', function() {
      container.querySelectorAll('.btn-filter').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      currentMenuFilter = this.dataset.filter;
      renderMenuCards(currentMenuFilter);
      
      if (window.innerWidth <= 768) {
        const menuCards = document.getElementById('menu-cards');
        if (menuCards) menuCards.scrollLeft = 0;
      }
    });
  });
}

// ========== МЕНЮ: КАРТОЧКИ ==========
function renderMenuCards(filter = 'all') {
  const container = document.getElementById('menu-cards');
  if (!container) return;
  
  const items = filter === 'all' 
    ? siteData.menu 
    : siteData.menu.filter(item => item.category === filter);
  
  if (items.length === 0) {
    container.innerHTML = `<div class="col-12 text-center py-5 text-muted"><i class="bi bi-emoji-frown fs-1 d-block mb-2"></i>Ничего не найдено</div>`;
    return;
  }
  
  container.innerHTML = items.map((item, index) => `
    <div class="col-md-6 col-lg-4 menu-item" data-category="${item.category}">
      <div class="card h-100 border-0 shadow-sm overflow-hidden menu-card">
        <div class="position-relative menu-card-img-wrapper">
          <img src="${item.image}" alt="${item.name}" class="card-img-top menu-card-img" loading="lazy">
          ${item.badge ? `<span class="badge bg-accent text-dark position-absolute top-0 end-0 m-3 rounded-pill px-3 py-2"><i class="bi bi-star-fill me-1"></i>${item.badge}</span>` : ''}
        </div>
        <div class="card-body p-4">
          <div class="d-flex justify-content-between align-items-start mb-2">
            <h5 class="card-title fw-bold mb-0">${item.name}</h5>
            <span class="text-muted small flex-shrink-0 ms-2">${item.volume}</span>
          </div>
          <p class="card-text text-muted small mb-3">${item.desc}</p>
          <div class="d-flex justify-content-between align-items-center">
            <span class="fs-5 fw-bold text-coffee">${item.price} ₽</span>
            <button class="btn btn-sm btn-outline-accent rounded-pill px-3 add-to-cart-menu" data-id="${item.id}">
              <i class="bi bi-plus-lg"></i> В корзину
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
  
  if (window.innerWidth > 768) {
    container.querySelectorAll('.menu-item').forEach((item, index) => {
      item.style.animation = `fadeInUp 0.5s ease ${index * 0.08}s forwards`;
      item.style.opacity = '0';
    });
  }
  
  container.querySelectorAll('.add-to-cart-menu').forEach(btn => {
    btn.addEventListener('click', function() {
      const id = this.dataset.id;
      addToCart(id, 'menu');
      
      const originalHTML = this.innerHTML;
      this.innerHTML = '<i class="bi bi-check-lg me-1"></i>Добавлено';
      this.classList.add('btn-accent');
      this.classList.remove('btn-outline-accent');
      this.disabled = true;
      
      setTimeout(() => {
        this.innerHTML = originalHTML;
        this.classList.remove('btn-accent');
        this.classList.add('btn-outline-accent');
        this.disabled = false;
      }, 1500);
    });
  });
  
  if (window.innerWidth <= 768) {
    setTimeout(() => setupMobileScroll(), 100);
  }
}

// ========== БРОНИРОВАНИЕ ==========
function setupBookingForm() {
  const form = document.getElementById('booking-form');
  if (!form) return;
  
  const dateInput = document.getElementById('booking-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }
  
  const phoneInput = document.getElementById('booking-phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', function() {
      let value = this.value.replace(/[^\d]/g, '');
      if (value.startsWith('7') || value.startsWith('8')) {
        value = value.substring(1);
      }
      if (value.length > 10) value = value.substring(0, 10);
      
      let formatted = '+7';
      if (value.length > 0) formatted += ' (' + value.substring(0, 3);
      if (value.length >= 4) formatted += ') ' + value.substring(3, 6);
      if (value.length >= 7) formatted += '-' + value.substring(6, 8);
      if (value.length >= 9) formatted += '-' + value.substring(8, 10);
      
      this.value = formatted;
    });
  }
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    form.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
    
    let isValid = true;
    const name = document.getElementById('booking-name');
    const phone = document.getElementById('booking-phone');
    const date = document.getElementById('booking-date');
    const time = document.getElementById('booking-time');
    const guests = document.getElementById('booking-guests');
    
    if (!name.value.trim()) { name.classList.add('is-invalid'); isValid = false; }
    if (!phone.value.trim() || phone.value.length < 16) { phone.classList.add('is-invalid'); isValid = false; }
    if (!date.value) { date.classList.add('is-invalid'); isValid = false; }
    if (!time.value) { time.classList.add('is-invalid'); isValid = false; }
    if (!guests.value) { guests.classList.add('is-invalid'); isValid = false; }
    
    if (!isValid) {
      showToast('Пожалуйста, заполните все обязательные поля', 'error');
      return;
    }
    
    const confirmDate = document.getElementById('booking-confirm-date');
    const confirmTime = document.getElementById('booking-confirm-time');
    
    if (confirmDate && confirmTime) {
      confirmDate.textContent = formatDate(date.value);
      confirmTime.textContent = time.value;
    }
    
    const submitBtn = document.getElementById('booking-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Бронируем...';
    
    setTimeout(() => {
      const modal = new bootstrap.Modal(document.getElementById('bookingSuccessModal'));
      modal.show();
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      showToast('Столик успешно забронирован!', 'success');
    }, 1000);
  });
}

function formatDate(dateStr) {
  const [year, month, day] = dateStr.split('-');
  const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 
                  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  return `${parseInt(day)} ${months[parseInt(month) - 1]}`;
}

// ========== ОТЗЫВЫ ==========
function renderReviews() {
  const container = document.getElementById('reviews-cards');
  if (!container) return;
  
  container.innerHTML = siteData.reviews.map((review, i) => `
    <div class="col-md-6 col-lg-4">
      <div class="card h-100 border-0 shadow-sm review-card">
        <div class="card-body p-4">
          <div class="d-flex align-items-center mb-3">
            <img src="${review.photo}" alt="${review.name}" class="rounded-circle me-3" width="48" height="48" style="object-fit: cover; border: 2px solid var(--color-accent);">
            <div>
              <p class="fw-bold mb-0 small">${review.name}</p>
              <p class="text-muted mb-0 small">${review.date}</p>
            </div>
          </div>
          <div class="text-accent mb-2">
            ${'<i class="bi bi-star-fill me-1"></i>'.repeat(review.rating)}
            ${review.rating < 5 ? '<i class="bi bi-star text-muted me-1"></i>'.repeat(5 - review.rating) : ''}
          </div>
          <p class="text-muted small mb-3">«${review.text}»</p>
          <span class="badge bg-accent bg-opacity-25 text-coffee rounded-pill small"><i class="bi bi-check-circle me-1"></i>${review.visit}</span>
        </div>
      </div>
    </div>
  `).join('');
  
  setupReviewsScroll();
}

// ========== ГОРИЗОНТАЛЬНЫЙ СКРОЛЛ ДЛЯ ОТЗЫВОВ ==========
function setupReviewsScroll() {
  const container = document.getElementById('reviews-cards');
  if (!container?.parentElement) return;
  
  const oldHint = container.parentElement.querySelector('.reviews-scroll-hint');
  const oldArrows = container.parentElement.querySelector('.reviews-scroll-arrows');
  if (oldHint) oldHint.remove();
  if (oldArrows) oldArrows.remove();
  
  const hint = document.createElement('div');
  hint.className = 'reviews-scroll-hint';
  hint.innerHTML = '<span></span>';
  container.parentElement.appendChild(hint);
  
  const arrows = document.createElement('div');
  arrows.className = 'reviews-scroll-arrows';
  arrows.innerHTML = `
    <button class="reviews-scroll-arrow scroll-left" title="Листать влево"><i class="bi bi-chevron-left"></i></button>
    <button class="reviews-scroll-arrow scroll-right" title="Листать вправо"><i class="bi bi-chevron-right"></i></button>
  `;
  container.parentElement.appendChild(arrows);
  
  const leftBtn = arrows.querySelector('.scroll-left');
  const rightBtn = arrows.querySelector('.scroll-right');
  
  leftBtn.addEventListener('click', () => container.scrollBy({ left: -350, behavior: 'smooth' }));
  rightBtn.addEventListener('click', () => container.scrollBy({ left: 350, behavior: 'smooth' }));
  
  container.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      container.scrollLeft += e.deltaY;
    }
  }, { passive: false });
  
  function updateState() {
    const isEnd = container.scrollLeft + container.clientWidth >= container.scrollWidth - 15;
    const isStart = container.scrollLeft <= 15;
    const needsScroll = container.scrollWidth > container.clientWidth + 10;
    
    leftBtn.style.opacity = isStart ? '0.3' : '1';
    leftBtn.style.pointerEvents = isStart ? 'none' : 'auto';
    rightBtn.style.opacity = isEnd ? '0.3' : '1';
    rightBtn.style.pointerEvents = isEnd ? 'none' : 'auto';
    hint.style.opacity = isEnd ? '0' : '1';
    
    arrows.style.display = needsScroll ? 'flex' : 'none';
    hint.style.display = needsScroll ? 'block' : 'none';
  }
  
  container.addEventListener('scroll', updateState);
  
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      container.scrollBy({ left: -350, behavior: 'smooth' });
    } else if (e.key === 'ArrowRight') {
      container.scrollBy({ left: 350, behavior: 'smooth' });
    }
  };
  
  container.setAttribute('tabindex', '0');
  container.addEventListener('keydown', handleKeyDown);
  
  updateState();
}

function setupStarRating() {
  const stars = document.querySelectorAll('.star-select');
  const ratingInput = document.getElementById('review-rating');
  
  stars.forEach(star => {
    star.addEventListener('mouseenter', function() {
      const rating = parseInt(this.dataset.rating);
      stars.forEach((s, i) => {
        if (i < rating) {
          s.className = 'bi bi-star-fill text-accent star-select';
        } else {
          s.className = 'bi bi-star text-muted star-select';
        }
      });
    });
    
    star.addEventListener('click', function() {
      const rating = parseInt(this.dataset.rating);
      ratingInput.value = rating;
    });
  });
  
  document.getElementById('star-rating')?.addEventListener('mouseleave', () => {
    const currentRating = parseInt(ratingInput.value);
    stars.forEach((s, i) => {
      if (i < currentRating) {
        s.className = 'bi bi-star-fill text-accent star-select';
      } else {
        s.className = 'bi bi-star text-muted star-select';
      }
    });
  });
}

function setupReviewForm() {
  const form = document.getElementById('review-form');
  if (!form) return;
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = form.querySelector('input[type="text"]').value.trim();
    const text = form.querySelector('textarea').value.trim();
    const rating = parseInt(document.getElementById('review-rating').value);
    
    if (!name || !text || rating === 0) {
      showToast('Пожалуйста, заполните все поля и поставьте оценку', 'error');
      return;
    }
    
    if (text.length < 10) {
      showToast('Отзыв должен содержать минимум 10 символов', 'error');
      return;
    }
    
    const now = new Date();
    const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 
                    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
    
    siteData.reviews.unshift({
      name: name,
      photo: `https://placehold.co/64x64/C69C6D/white?text=${name.charAt(0).toUpperCase()}`,
      text: text,
      rating: rating,
      date: `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`,
      visit: 'Новый отзыв'
    });
    
    renderReviews();
    bootstrap.Modal.getInstance(document.getElementById('reviewModal')).hide();
    form.reset();
    document.getElementById('review-rating').value = '0';
    document.querySelectorAll('.star-select').forEach(s => {
      s.className = 'bi bi-star text-muted star-select';
    });
    showToast('Спасибо за отзыв! Он появится на сайте', 'success');
  });
}

// ========== МАГАЗИН: КАРТОЧКИ ==========
function renderShopCards() {
  const container = document.getElementById('shop-cards');
  if (!container) return;
  
  container.innerHTML = siteData.shop.map(product => `
    <div class="col-md-6 col-lg-4">
      <div class="card h-100 border-0 shadow-sm shop-card">
        <div class="position-relative shop-card-img-wrapper">
          <img src="${product.image}" alt="${product.name}" class="card-img-top shop-card-img" loading="lazy">
          ${product.badge ? `<span class="badge bg-accent text-dark position-absolute top-0 end-0 m-3 rounded-pill px-3 py-2"><i class="bi bi-star-fill me-1"></i>${product.badge}</span>` : ''}
        </div>
        <div class="card-body p-4">
          <div class="d-flex justify-content-between align-items-start mb-2">
            <h5 class="card-title fw-bold mb-0">${product.name}</h5>
            <span class="text-muted small flex-shrink-0 ms-2">${product.weight}</span>
          </div>
          <p class="card-text text-muted small mb-3">${product.desc}</p>
          <div class="d-flex justify-content-between align-items-center">
            <span class="fs-5 fw-bold text-coffee">${product.price.toLocaleString('ru-RU')} ₽</span>
            <button class="btn btn-accent btn-sm rounded-pill px-4 add-to-cart-shop" data-id="${product.id}">
              <i class="bi bi-bag-plus me-1"></i>В корзину
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
  
  if (window.innerWidth > 768) {
    container.querySelectorAll('.col-md-6').forEach((card, i) => {
      card.style.animation = `fadeInUp 0.5s ease ${i * 0.08}s forwards`;
      card.style.opacity = '0';
    });
  }
  
  container.querySelectorAll('.add-to-cart-shop').forEach(btn => {
    btn.addEventListener('click', function() {
      const id = parseInt(this.dataset.id);
      addToCart(id, 'shop');
      
      const originalHTML = this.innerHTML;
      this.innerHTML = '<i class="bi bi-check-lg me-1"></i>Добавлено';
      this.classList.add('btn-success');
      this.classList.remove('btn-accent');
      this.disabled = true;
      
      setTimeout(() => {
        this.innerHTML = originalHTML;
        this.classList.remove('btn-success');
        this.classList.add('btn-accent');
        this.disabled = false;
      }, 1500);
    });
  });
  
  if (window.innerWidth <= 768) {
    setTimeout(() => setupMobileScroll(), 100);
  }
}

// ========== УНИВЕРСАЛЬНАЯ ФУНКЦИЯ ДОБАВЛЕНИЯ В КОРЗИНУ ==========
function addToCart(id, source = 'shop') {
  let product;
  
  if (source === 'menu') {
    product = siteData.menu.find(p => p.id === id);
  } else {
    product = siteData.shop.find(p => p.id === id);
  }
  
  if (!product) return;
  
  const cartId = source === 'menu' ? `menu_${id}` : `shop_${id}`;
  
  const existingItem = cart.find(item => item.cartId === cartId);
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ 
      ...product, 
      cartId: cartId,
      source: source,
      quantity: 1 
    });
  }
  
  updateCartUI();
  showToast(`«${product.name}» добавлен в корзину`, 'accent');
  
  const cartButton = document.getElementById('cart-button');
  if (cartButton) {
    cartButton.style.transform = 'scale(1.2)';
    setTimeout(() => { cartButton.style.transform = 'scale(1)'; }, 200);
  }
}

// ========== ОБНОВЛЕНИЕ СЧЁТЧИКА КОРЗИНЫ ==========
function updateCartUI() {
  const countEl = document.getElementById('cart-count');
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  if (totalItems > 0) {
    countEl.textContent = totalItems;
    countEl.classList.remove('d-none');
  } else {
    countEl.classList.add('d-none');
  }
}

// ========== РЕНДЕР МОДАЛЬНОГО ОКНА КОРЗИНЫ ==========
function renderCartModal() {
  const cartList = document.getElementById('cart-list');
  const cartEmpty = document.getElementById('cart-empty');
  const cartFooter = document.getElementById('cart-footer');
  const cartTotal = document.getElementById('cart-total');
  
  if (!cartList) return;
  
  if (cart.length === 0) {
    cartList.innerHTML = '';
    cartEmpty.style.display = 'block';
    cartFooter.classList.add('d-none');
    return;
  }
  
  cartEmpty.style.display = 'none';
  cartFooter.classList.remove('d-none');
  
  cartList.innerHTML = cart.map(item => `
    <div class="d-flex align-items-center gap-3 p-3 border-bottom">
      <img src="${item.image}" alt="${item.name}" class="rounded-3" width="60" height="60" style="object-fit: cover;">
      <div class="flex-grow-1">
        <p class="fw-bold mb-0 small">
          ${item.name}
          ${item.source === 'menu' 
            ? '<span class="badge bg-accent bg-opacity-25 text-coffee ms-1" style="font-size: 0.6rem;">Меню</span>' 
            : '<span class="badge bg-secondary bg-opacity-25 text-muted ms-1" style="font-size: 0.6rem;">Мерч</span>'}
        </p>
        <small class="text-muted">${item.price.toLocaleString('ru-RU')} ₽ × ${item.quantity}</small>
      </div>
      <div class="d-flex align-items-center gap-2">
        <button class="btn btn-sm btn-outline-secondary rounded-circle cart-qty-btn" data-cart-id="${item.cartId}" data-action="minus" style="width: 30px; height: 30px;"><i class="bi bi-dash small"></i></button>
        <span class="fw-bold small">${item.quantity}</span>
        <button class="btn btn-sm btn-outline-secondary rounded-circle cart-qty-btn" data-cart-id="${item.cartId}" data-action="plus" style="width: 30px; height: 30px;"><i class="bi bi-plus small"></i></button>
      </div>
      <p class="fw-bold mb-0 small ms-2">${(item.price * item.quantity).toLocaleString('ru-RU')} ₽</p>
      <button class="btn btn-sm text-danger cart-remove-btn" data-cart-id="${item.cartId}"><i class="bi bi-trash3"></i></button>
    </div>
  `).join('');
  
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cartTotal.textContent = total.toLocaleString('ru-RU') + ' ₽';
  
  cartList.querySelectorAll('.cart-qty-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const cartId = this.dataset.cartId;
      const action = this.dataset.action;
      const item = cart.find(i => i.cartId === cartId);
      if (!item) return;
      
      if (action === 'plus') item.quantity++;
      if (action === 'minus') item.quantity--;
      
      if (item.quantity <= 0) cart = cart.filter(i => i.cartId !== cartId);
      
      updateCartUI();
      renderCartModal();
    });
  });
  
  cartList.querySelectorAll('.cart-remove-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const cartId = this.dataset.cartId;
      const item = cart.find(i => i.cartId === cartId);
      cart = cart.filter(i => i.cartId !== cartId);
      updateCartUI();
      renderCartModal();
      if (item) showToast(`«${item.name}» удалён из корзины`, 'error');
    });
  });
}

// ========== ОФОРМЛЕНИЕ ЗАКАЗА ==========
function setupCheckout() {
  const checkoutBtn = document.getElementById('checkout-btn');
  if (!checkoutBtn) return;
  
  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return;
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    showToast(`Заказ на ${total.toLocaleString('ru-RU')} ₽ (${itemsCount} шт.) оформлен! Спасибо!`, 'success');
    
    cart = [];
    updateCartUI();
    renderCartModal();
    bootstrap.Modal.getInstance(document.getElementById('cartModal')).hide();
  });
}

// ========== ИНИЦИАЛИЗАЦИЯ МОДАЛКИ КОРЗИНЫ ==========
function setupCartModal() {
  const cartModal = document.getElementById('cartModal');
  if (!cartModal) return;
  cartModal.addEventListener('show.bs.modal', renderCartModal);
}

// ========== ПОДПИСКА ==========
function setupSubscribeForm() {
  const form = document.getElementById('subscribe-form');
  if (!form) return;
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = form.querySelector('input[type="email"]').value.trim();
    const status = document.getElementById('subscribe-status');
    if (!email) return;
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Пожалуйста, введите корректный email', 'error');
      return;
    }
    
    status.style.display = 'block';
    status.className = 'small mt-2 text-accent';
    status.innerHTML = '<i class="bi bi-check-circle me-1"></i>Готово! Проверь почту — мы отправили письмо для подтверждения.';
    form.reset();
    showToast('Подписка оформлена!', 'success');
    
    setTimeout(() => { status.style.display = 'none'; }, 5000);
  });
}

// ========== КАРТА ЛОЯЛЬНОСТИ ==========
function renderLoyalty() {
  const container = document.getElementById('loyalty-stamps');
  const countEl = document.getElementById('loyalty-count');
  const progressEl = document.getElementById('loyalty-progress');
  if (!container) return;
  
  container.innerHTML = Array.from({ length: 8 }, (_, i) => `
    <div class="loyalty-stamp ${i < loyaltyStamps ? 'filled' : ''}">
      ${i < loyaltyStamps ? '<i class="bi bi-cup-hot-fill"></i>' : ''}
    </div>
  `).join('');
  
  if (countEl) countEl.textContent = loyaltyStamps;
  if (progressEl) progressEl.style.width = `${(loyaltyStamps / 8) * 100}%`;
  
  const btn = document.getElementById('add-stamp-btn');
  if (btn) {
    if (loyaltyStamps >= 8) {
      btn.innerHTML = '<i class="bi bi-gift-fill me-2"></i>Получить подарок';
      btn.classList.add('btn-success');
      btn.classList.remove('btn-accent');
    } else {
      btn.innerHTML = '<i class="bi bi-plus-lg me-2"></i>Добавить зерно';
      btn.classList.add('btn-accent');
      btn.classList.remove('btn-success');
    }
  }
}

function setupLoyalty() {
  const btn = document.getElementById('add-stamp-btn');
  if (!btn) return;
  
  btn.addEventListener('click', () => {
    if (loyaltyStamps >= 8) {
      loyaltyStamps = 0;
      localStorage.setItem('zerna-stamps', '0');
      renderLoyalty();
      showToast('🎁 Поздравляем! Твой любимый напиток — за счёт заведения. Покажи этот экран на кассе!', 'success');
      return;
    }
    
    loyaltyStamps++;
    localStorage.setItem('zerna-stamps', loyaltyStamps.toString());
    renderLoyalty();
    
    if (loyaltyStamps === 8) {
      showToast('🎉 Ты собрал все 8 зёрен! Нажми кнопку, чтобы получить подарок!', 'success');
    } else {
      showToast(`☕ Зерно добавлено! Осталось ${8 - loyaltyStamps} до подарка`, 'accent');
    }
  });
  
  renderLoyalty();
}

// ========== ОНЛАЙН-ЧАТ ==========
function setupChat() {
  const chatBtn = document.getElementById('chatButton');
  const chatWindow = document.getElementById('chatWindow');
  const chatClose = document.getElementById('chatClose');
  const chatSend = document.getElementById('chatSend');
  const chatInput = document.getElementById('chatInput');
  const chatMessages = document.getElementById('chatMessages');
  
  if (!chatBtn || !chatWindow) return;
  
  chatBtn.addEventListener('click', () => {
    chatWindow.classList.toggle('open');
    if (chatWindow.classList.contains('open')) {
      chatBtn.style.opacity = '0';
      chatBtn.style.pointerEvents = 'none';
    } else {
      chatBtn.style.opacity = '1';
      chatBtn.style.pointerEvents = 'auto';
    }
  });
  
  chatClose.addEventListener('click', () => {
    chatWindow.classList.remove('open');
    chatBtn.style.opacity = '1';
    chatBtn.style.pointerEvents = 'auto';
  });
  
  function sendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;
    
    chatMessages.innerHTML += `
      <div class="d-flex justify-content-end mb-3">
        <div class="bg-accent bg-opacity-25 rounded-3 p-2 small" style="max-width: 80%;">${escapeHtml(text)}</div>
      </div>
    `;
    chatInput.value = '';
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    chatMessages.innerHTML += `
      <div class="d-flex gap-2 mb-3 typing-indicator">
        <div class="bg-cream rounded-3 p-2 small">
          <span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>
        </div>
      </div>
    `;
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    const replies = [
      'Отличный выбор! У нас сегодня свежая обжарка из Эфиопии ☕',
      'Рекомендую попробовать наш фирменный раф — он бесподобен!',
      'Столик у окна свободен, бронируй через форму на сайте 😊',
      'Да, мы работаем до 23:00 по будням. Приходи, будем рады!',
      'По будням с 8 до 10 утра скидка 15% на все напитки!',
      'У нас есть карта лояльности — собирай зёрна и получай кофе в подарок!',
      'Мерч можно заказать прямо на сайте, доставка по всей России 📦'
    ];
    const randomReply = replies[Math.floor(Math.random() * replies.length)];
    
    setTimeout(() => {
      const indicator = chatMessages.querySelector('.typing-indicator');
      if (indicator) indicator.remove();
      
      chatMessages.innerHTML += `
        <div class="d-flex gap-2 mb-3">
          <div class="bg-cream rounded-3 p-2 small" style="max-width: 80%;">${randomReply}</div>
        </div>
      `;
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 800 + Math.random() * 1200);
  }
  
  chatSend.addEventListener('click', sendMessage);
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ========== ТОСТ-УВЕДОМЛЕНИЯ ==========
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  
  const bgClass = type === 'success' 
    ? 'bg-success text-white' 
    : type === 'error' 
      ? 'bg-danger text-white' 
      : 'bg-accent text-dark';
  
  const icon = type === 'success' 
    ? 'bi-check-circle-fill' 
    : type === 'error' 
      ? 'bi-exclamation-circle-fill' 
      : 'bi-info-circle-fill';
  
  const toastEl = document.createElement('div');
  toastEl.className = `toast align-items-center border-0 shadow-lg ${bgClass}`;
  toastEl.setAttribute('role', 'alert');
  toastEl.setAttribute('aria-live', 'assertive');
  toastEl.setAttribute('aria-atomic', 'true');
  toastEl.innerHTML = `
    <div class="d-flex">
      <div class="toast-body d-flex align-items-center gap-2">
        <i class="bi ${icon}"></i>
        <span>${message}</span>
      </div>
      <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Закрыть"></button>
    </div>
  `;
  
  container.appendChild(toastEl);
  const toast = new bootstrap.Toast(toastEl, { delay: 4000 });
  toast.show();
  
  toastEl.addEventListener('hidden.bs.toast', () => toastEl.remove());
}