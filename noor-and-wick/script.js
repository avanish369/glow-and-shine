/* ==========================================================================
   GLOW & SHINE — Interactive Storefront Logic
   TIP: Edit SITE_CONFIG below to quickly update your brand name, email,
   Instagram, phone/WhatsApp number, and location across the entire website!
   ========================================================================== */

const SITE_CONFIG = {
  brandName: 'Glow & Shine',
  locationShort: 'Gorakhpur, Uttar Pradesh',
  locationFull: 'Gorakhpur, Uttar Pradesh, India (Home-Based Studio — Pickup by Appointment)',
  email: 'glowandshine79@gmail.com',
  instagramHandle: '@glow&shine.candles',
  instagramUrl: 'https://instagram.com/glow&shine.candles',
  phoneDisplay: '+91 75187 60355',
  whatsappNumber: '917518760355' // Replace with real 10-digit number prefixed by 91 (no + or spaces)
};

// Designer Candle Catalog (Edit prices, scents, shades or descriptions freely!)
const PRODUCTS = [
  {
    id: 'bubble-cube-quartet',
    name: 'Rainbow Bubble Cube',
    category: 'sculptural',
    categoryLabel: 'Sculptural',
    price: 299,
    unit: 'Set of 2 / Single ₹169',
    tag: 'Bestseller',
    tagClass: 'bestseller',
    image: 'images/product-bubble.jpg',
    scent: 'Vanilla Bean & Soft Rose',
    burnTime: '14–18 hrs each',
    description: 'Our most-loved cube silhouette poured in joyful pastel shades. Looks like a miniature art piece on desks, shelves, and coffee tables.',
    swatches: ['#C96B56', '#F2D27A', '#EBB9BD', '#F7F1E5'],
    shades: ['Terracotta & Cream', 'Blush Pink', 'Butter Yellow', 'Mixed Pastel Set']
  },
  {
    id: 'amber-jar-duo',
    name: 'Cozy Amber & Frost Jar',
    category: 'jars',
    categoryLabel: 'Scented Jars',
    price: 449,
    unit: '200g glass jar with wooden lid',
    tag: 'Top Rated',
    tagClass: '',
    image: 'images/product-jar.jpg',
    scent: 'French Lavender & Warm Vanilla',
    burnTime: '38–42 hrs',
    description: 'Clean-burning eco soy wax inside reusable amber or frosted cream glass jars. Perfect for unwinding after a long day — kamre ko turant spa jaisa feel deta hai.',
    swatches: ['#8C4D27', '#EFEAE0'],
    shades: ['Amber Glass (Vanilla)', 'Frosted Cream (Lavender)', 'Duo Combo Pack']
  },
  {
    id: 'festive-lotus-diya',
    name: 'Festive Lotus & Marigold Diya',
    category: 'festive',
    categoryLabel: 'Festive & Diya',
    price: 399,
    unit: 'Set of 4 ceramic / brass bowls',
    tag: 'Festive Pick',
    tagClass: 'festive',
    image: 'images/product-festive.jpg',
    scent: 'Mogra, Rose & Soft Sandalwood',
    burnTime: '8–10 hrs per diya',
    description: 'Hand-sculpted lotus and marigold wax blooms nestled inside charming painted ceramic and antique-finish bowls. Made to elevate Diwali, pujas, and wedding decor.',
    swatches: ['#DF6E66', '#F4B642', '#E597A1', '#FAF4E8'],
    shades: ['Coral & Marigold', 'Rose & Ivory', 'Assorted Festive Box']
  },
  {
    id: 'arch-fluted-pillar',
    name: 'Sculpted Arch & Pillar',
    category: 'sculptural',
    categoryLabel: 'Sculptural',
    price: 349,
    unit: 'Single statement piece',
    tag: 'New',
    tagClass: 'new',
    image: 'images/product-pillar.jpg',
    scent: 'Warm Amber & White Tea',
    burnTime: '22–28 hrs',
    description: 'Architectural ribbed arches and fluted pillars dyed in earthy, joyful tones. Designed as statement home decor that burns slowly and evenly.',
    swatches: ['#B9624A', '#DF9B35', '#CA8A8B', '#7B9476'],
    shades: ['Burnt Terracotta', 'Marigold Gold', 'Dusty Rose', 'Botanical Sage']
  },
  {
    id: 'signature-gift-hamper',
    name: 'Celebration Gift Hamper',
    category: 'hampers',
    categoryLabel: 'Gift Hampers',
    price: 799,
    unit: 'Curated box + ribbon & card',
    tag: 'Bestseller',
    tagClass: 'bestseller',
    image: 'images/product-hamper.jpg',
    scent: 'Assorted Signature Blends',
    burnTime: '60+ combined hrs',
    description: 'A heartfelt, ready-to-gift kraft box filled with mini sculptural candles, an amber jar candle, dried baby’s breath, a match vial, and satin ribbon. Custom message card included!',
    swatches: ['#C87B64', '#EAB6B9', '#88A081'],
    shades: ['Warm Terracotta Ribbon', 'Blush Pink Theme', 'Custom Occasion Theme']
  },
  {
    id: 'peony-bloom-candles',
    name: 'Garden Peony Blossom Set',
    category: 'festive',
    categoryLabel: 'Festive & Diya',
    price: 329,
    unit: 'Set of 3 sculpted flowers',
    tag: 'Gifting Fav',
    tagClass: 'festive',
    image: 'images/product-peony.jpg',
    scent: 'Fresh Peony & Sweet Rose',
    burnTime: '10–12 hrs each',
    description: 'Delicately layered petal-by-petal flower candles in blush, marigold, and ivory. Gorgeous as dining table accents, trousseau additions, or return gifts.',
    swatches: ['#EFA8AD', '#F4C25B', '#F8F3EA'],
    shades: ['Blush Pink', 'Saffron Yellow', 'Mixed Bouquet of 3']
  },
  {
    id: 'botanical-wax-sachets',
    name: 'Botanical Wax Sachets',
    category: 'hampers',
    categoryLabel: 'Gift Hampers',
    price: 249,
    unit: 'Set of 2 hanging bars',
    tag: 'New',
    tagClass: 'new',
    image: 'images/product-sachet.jpg',
    scent: 'Lavender, Rose & Chamomile',
    burnTime: 'Flameless • 2–3 mo aroma',
    description: 'Natural soy wax tablets hand-decorated with real dried rosebuds, chamomile, and lavender. Hang inside wardrobes, gift boxes, or cozy drawers for fresh floral vibes.',
    swatches: ['#F6F0E4', '#F3BFC4', '#F5D99B'],
    shades: ['Rosebud Ivory', 'Lavender Blush', 'Chamomile Trio']
  },
  {
    id: 'twisted-taper-pair',
    name: 'Hand-Twisted Taper Pair',
    category: 'sculptural',
    categoryLabel: 'Sculptural',
    price: 279,
    unit: 'Pair of 2 spiral tapers',
    tag: '',
    tagClass: '',
    image: 'images/product-taper.jpg',
    scent: 'Lightly Scented / Unscented',
    burnTime: '6–8 hrs each',
    description: 'Playful spiral dinner tapers hand-twisted in small batches. Ideal for romantic dinners, birthday cakescapes, and adding a pop of color to brass holders.',
    swatches: ['#7D9668', '#C66A4A', '#DC9B35', '#D69F9F'],
    shades: ['Sage Green Pair', 'Terracotta & Gold', 'Assorted Festive Pair']
  }
];

// State
let cart = [];
let activeFilter = 'all';
let currentQvProduct = null;
let selectedQvShade = '';

// Helpers
const formatINR = (amount) => `₹${amount.toLocaleString('en-IN')}`;
const buildWhatsAppUrl = (message) =>
  `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
}

// Apply editable SITE_CONFIG values to DOM
function hydrateBrandConfig() {
  document.querySelectorAll('[data-brand-name]').forEach((el) => {
    el.textContent = SITE_CONFIG.brandName;
  });
  document.querySelectorAll('[data-brand-location]').forEach((el) => {
    el.textContent = SITE_CONFIG.locationShort;
  });
  document.querySelectorAll('[data-brand-location-full]').forEach((el) => {
    el.textContent = SITE_CONFIG.locationFull;
  });
  document.querySelectorAll('[data-brand-email]').forEach((el) => {
    el.textContent = SITE_CONFIG.email;
    if (el.tagName === 'A') el.href = `mailto:${SITE_CONFIG.email}`;
  });
  document.querySelectorAll('[data-brand-ig]').forEach((el) => {
    el.textContent = SITE_CONFIG.instagramHandle;
    if (el.tagName === 'A') el.href = SITE_CONFIG.instagramUrl;
  });
  document.querySelectorAll('[data-brand-phone]').forEach((el) => {
    el.textContent = SITE_CONFIG.phoneDisplay;
    if (el.tagName === 'A') {
      el.href = buildWhatsAppUrl(`Hi ${SITE_CONFIG.brandName}! I would like to inquire about your candles.`);
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
    }
  });
  document.querySelectorAll('[data-wa-message]').forEach((el) => {
    el.href = buildWhatsAppUrl(el.dataset.waMessage);
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
  });
}

// Render Products Grid
function renderProducts(filter = 'all') {
  const grid = document.getElementById('product-grid');
  if (!grid) return;

  const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  grid.innerHTML = list
    .map(
      (p) => `
      <article class="product-card reveal visible" data-id="${p.id}">
        <div class="product-media" data-open-qv="${p.id}" role="button" tabindex="0" aria-label="View details for ${p.name}">
          ${p.tag ? `<span class="product-tag ${p.tagClass}">${p.tag}</span>` : ''}
          <img src="${p.image}" alt="${p.name} handcrafted designer candle" />
        </div>
        <div class="product-body">
          <span class="product-category">${p.categoryLabel}</span>
          <h3 class="product-title" data-open-qv="${p.id}">${p.name}</h3>
          <p class="product-scent">${p.scent}</p>
          <div class="product-swatches" aria-label="Available color tones">
            ${p.swatches.map((hex) => `<span class="swatch-dot" style="background-color:${hex}"></span>`).join('')}
          </div>
          <div class="product-footer">
            <div class="product-price">
              ${formatINR(p.price)}
              <small>${p.unit}</small>
            </div>
            <button type="button" class="add-btn" data-quick-add="${p.id}" id="add-${p.id}">+ Add to Bag</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  // Bind product actions
  grid.querySelectorAll('[data-open-qv]').forEach((el) => {
    el.addEventListener('click', () => openQuickView(el.dataset.openQv));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openQuickView(el.dataset.openQv);
      }
    });
  });

  grid.querySelectorAll('[data-quick-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const product = PRODUCTS.find((item) => item.id === btn.dataset.quickAdd);
      if (product) addToCart(product, product.shades[0]);
    });
  });
}

// Cart Management
function addToCart(product, shade) {
  const key = `${product.id}__${shade}`;
  const existing = cart.find((item) => item.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      shade,
      qty: 1
    });
  }
  updateCartUI();
  showToast(`Added "${product.name}" to your bag`);
}

function updateQty(key, delta) {
  const item = cart.find((i) => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.key !== key);
  }
  updateCartUI();
}

function removeFromCart(key) {
  cart = cart.filter((i) => i.key !== key);
  updateCartUI();
}

function updateCartUI() {
  const countEl = document.getElementById('cart-count');
  const subtotalEl = document.getElementById('cart-subtotal');
  const container = document.getElementById('cart-items-container');
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (countEl) countEl.textContent = totalQty;
  if (subtotalEl) subtotalEl.textContent = formatINR(subtotal);

  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <span class="hand-note">Abhi bag khaali hai!</span>
        <p>Add your favorite handcrafted candles to place a quick WhatsApp order.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <h4>${item.name}</h4>
          <div class="cart-item-meta">${item.shade}</div>
          <div class="qty-control">
            <button type="button" aria-label="Decrease quantity" data-qty-minus="${item.key}">−</button>
            <span>${item.qty}</span>
            <button type="button" aria-label="Increase quantity" data-qty-plus="${item.key}">+</button>
          </div>
        </div>
        <div class="cart-item-right">
          <span class="cart-item-price">${formatINR(item.price * item.qty)}</span>
          <button type="button" class="remove-btn" data-remove="${item.key}">Remove</button>
        </div>
      </div>
    `
    )
    .join('');

  container.querySelectorAll('[data-qty-minus]').forEach((b) =>
    b.addEventListener('click', () => updateQty(b.dataset.qtyMinus, -1))
  );
  container.querySelectorAll('[data-qty-plus]').forEach((b) =>
    b.addEventListener('click', () => updateQty(b.dataset.qtyPlus, 1))
  );
  container.querySelectorAll('[data-remove]').forEach((b) =>
    b.addEventListener('click', () => removeFromCart(b.dataset.remove))
  );
}

function toggleCart(open) {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  drawer.classList.toggle('open', open);
  backdrop.classList.toggle('open', open);
  drawer.setAttribute('aria-hidden', String(!open));
  document.body.style.overflow = open ? 'hidden' : '';
}

// Quick View Modal
function openQuickView(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  currentQvProduct = product;
  selectedQvShade = product.shades[0];

  document.getElementById('qv-img').src = product.image;
  document.getElementById('qv-img').alt = product.name;
  document.getElementById('qv-category').textContent = product.categoryLabel;
  document.getElementById('qv-title').textContent = product.name;
  document.getElementById('qv-price').textContent = `${formatINR(product.price)}`;
  document.getElementById('qv-desc').textContent = product.description;
  document.getElementById('qv-scent').textContent = product.scent;
  document.getElementById('qv-burn').textContent = product.burnTime;

  const shadesEl = document.getElementById('qv-shades');
  shadesEl.innerHTML = product.shades
    .map(
      (shade, idx) =>
        `<button type="button" class="shade-pill ${idx === 0 ? 'active' : ''}" data-shade="${shade}">${shade}</button>`
    )
    .join('');

  const updateWaLink = () => {
    const waBtn = document.getElementById('qv-wa-btn');
    const msg = `Hi ${SITE_CONFIG.brandName}! I'd like to order:\n• ${product.name} (${selectedQvShade}) — ${formatINR(product.price)}\nPlease share availability & delivery details.`;
    waBtn.href = buildWhatsAppUrl(msg);
    waBtn.target = '_blank';
    waBtn.rel = 'noopener noreferrer';
  };
  updateWaLink();

  shadesEl.querySelectorAll('.shade-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      shadesEl.querySelectorAll('.shade-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedQvShade = btn.dataset.shade;
      updateWaLink();
    });
  });

  document.getElementById('quickview-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeQuickView() {
  document.getElementById('quickview-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// Gallery Lightbox
function openLightbox(src, caption) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox-caption').textContent = caption;
  document.getElementById('lightbox-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  hydrateBrandConfig();
  renderProducts('all');
  updateCartUI();

  // Sticky Header shadow
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  });

  // Mobile Menu
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  menuBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });
  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Filter Tabs
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeFilter = btn.dataset.filter;
      renderProducts(activeFilter);
    });
  });

  // Footer category jump links
  document.querySelectorAll('[data-jump-filter]').forEach((link) => {
    link.addEventListener('click', () => {
      const f = link.dataset.jumpFilter;
      const targetBtn = document.querySelector(`.filter-btn[data-filter="${f}"]`);
      if (targetBtn) targetBtn.click();
    });
  });

  // Cart Drawer events
  document.getElementById('open-cart-btn').addEventListener('click', () => toggleCart(true));
  document.getElementById('close-cart-btn').addEventListener('click', () => toggleCart(false));
  document.getElementById('cart-backdrop').addEventListener('click', () => toggleCart(false));

  document.getElementById('checkout-wa-btn').addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Please add at least one candle to your bag first!');
      return;
    }
    const lines = cart.map(
      (i) => `• ${i.name} (${i.shade}) × ${i.qty} = ${formatINR(i.price * i.qty)}`
    );
    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const msg = `Hi ${SITE_CONFIG.brandName}! I would like to place an order:\n\n${lines.join('\n')}\n\nEstimated Total: ${formatINR(total)}\nLocation: `;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  });

  // Quick View events
  document.getElementById('close-qv-btn').addEventListener('click', closeQuickView);
  document.getElementById('quickview-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'quickview-overlay') closeQuickView();
  });
  document.getElementById('qv-add-btn').addEventListener('click', () => {
    if (!currentQvProduct) return;
    addToCart(currentQvProduct, selectedQvShade);
    closeQuickView();
    toggleCart(true);
  });

  // Lightbox events
  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      openLightbox(img.src, item.dataset.caption || img.alt);
    });
  });
  document.getElementById('close-lightbox-btn').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox-overlay') closeLightbox();
  });

  // ESC key closes overlays
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      toggleCart(false);
      closeQuickView();
      closeLightbox();
    }
  });

  // Inquiry Form Validation & Submission
  const form = document.getElementById('inquiry-form');
  const statusEl = document.getElementById('form-status');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cust-name').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const orderType = document.getElementById('order-type').value;
    const message = document.getElementById('cust-message').value.trim();

    if (!name || !phone || !message) {
      showToast('Please fill in your name, phone number, and message.');
      return;
    }

    statusEl.className = 'form-status success';
    statusEl.textContent = `Shukriya, ${name}! Your ${orderType.toLowerCase()} inquiry is ready. We’ve prepared a warm confirmation — you can also message us directly on WhatsApp for the fastest reply!`;
    showToast('Inquiry received! We will connect with you shortly.');
    form.reset();
  });

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }
});
