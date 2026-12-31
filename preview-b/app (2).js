/* subtle reveal on scroll */
(function () {
  var els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
  els.forEach(function (el) { io.observe(el); });
})();

const WHATSAPP_NUMBER = '201501089151';

const PRODUCTS = [
  {
    id: 1,
    slug: 'hoodie-ck-black.html',
    name: 'هودي ميلتون قطن CK — أسود',
    brand: 'Calvin Klein',
    color: 'أسود black أسود سوداء',
    keywords: 'كالڤين كلاين كالفين كلاين سي كي ck',
    price: 750,
    oldPrice: 1200,
    category: 'هوديز',
    bestseller: true,
    image: 'images/prod-ck.jpg',
    desc: 'هودي رجالي خامة ميلتون قطن ثقيلة ومريحة، مناسب للشتاء والخروج اليومي بقصة عصرية وتشطيب عالي الجودة.'
  },
  {
    id: 2,
    slug: 'hoodie-tommy-beige.html',
    name: 'هودي ميلتون قطن Tommy Hilfiger — بيج',
    brand: 'Tommy Hilfiger',
    color: 'بيج beige كريمي cream فاتح',
    keywords: 'تومي تومى هيلفيغر tommy',
    price: 780,
    oldPrice: 1250,
    category: 'هوديز',
    bestseller: true,
    image: 'images/prod-tommy.jpg',
    desc: 'هودي ميلتون قطن ناعم باللون البيج الهادئ، خامة دافئة ومثالية للإطلالات الكاجوال اليومية.'
  },
  {
    id: 3,
    slug: 'hoodie-polo-black.html',
    name: 'هودي ميلتون قطن Polo Ralph Lauren — أسود',
    brand: 'Polo Ralph Lauren',
    color: 'أسود black سوداء',
    keywords: 'بولو رالف لورين polo',
    price: 790,
    oldPrice: 1300,
    category: 'هوديز',
    bestseller: true,
    image: 'images/prod-polo.jpg',
    desc: 'هودي أسود كلاسيكي من الميلتون القطني الفاخر مع تطريز وتفاصيل دقيقة تمنحك مظهرًا أنيقًا.'
  },
  {
    id: 4,
    slug: 'hoodie-zegna-green.html',
    name: 'هودي ميلتون قطن Zegna — أخضر زيتوني',
    brand: 'Zegna',
    color: 'أخضر زيتوني green olive أخضر',
    keywords: 'زينيا zegna',
    price: 760,
    oldPrice: 1200,
    category: 'هوديز',
    bestseller: false,
    image: 'images/hoodie-4.jpg',
    desc: 'هودي باللون الأخضر الزيتوني الغامق من الميلتون القطني عالي الجودة، مثالي للتنسيق مع البنطالونات الجينز والجبردين.'
  },
  {
    id: 5,
    slug: 'hoodie-lv-white.html',
    name: 'هودي ميلتون قطن Louis Vuitton — أبيض',
    brand: 'Louis Vuitton',
    color: 'أبيض white بيضاء',
    keywords: 'لويس فيتون lv',
    price: 820,
    oldPrice: 1350,
    category: 'هوديز',
    bestseller: true,
    image: 'images/prod-lv.jpg',
    desc: 'هودي أبيض أنيق بخامة ميلتون قطن ثقيلة ومبطن من الداخل، يمنحك إطلالة جريئة ومميزة.'
  },
  {
    id: 6,
    slug: 'hoodie-zara-black.html',
    name: 'هودي ميلتون قطن Zara — أسود',
    brand: 'Zara',
    color: 'أسود black سوداء',
    keywords: 'زارا zara',
    price: 740,
    oldPrice: 1180,
    category: 'هوديز',
    bestseller: false,
    image: 'images/prod-zara.jpg',
    desc: 'تصميم بسيط وأنيق باللون الأسود من الميلتون القطني الناعم، مناسب للاستخدام اليومي في الأجواء الباردة.'
  },
  {
    id: 7,
    slug: 'hoodie-hollister-grey.html',
    name: 'هودي ميلتون قطن Hollister — رمادي',
    brand: 'Hollister',
    color: 'رمادي grey gray رمادي',
    keywords: 'هولستر هوليستر hollister',
    price: 750,
    oldPrice: 1200,
    category: 'هوديز',
    bestseller: false,
    image: 'images/hoodie-7.jpg',
    desc: 'هودي رمادي كاجوال مريح بخامة ميلتون قطن عالية الجودة مع جيب أمامي عملي.'
  },
  {
    id: 8,
    slug: 'hoodie-armani-black.html',
    name: 'هودي ميلتون قطن Emporio Armani — أسود',
    brand: 'Emporio Armani',
    color: 'أسود black سوداء',
    keywords: 'ارماني أرماني امبوريو armani',
    price: 790,
    oldPrice: 1290,
    category: 'هوديز',
    bestseller: true,
    image: 'images/hoodie-8.jpg',
    desc: 'هودي أسود فاخر خامة ميلتون قطن ثقيلة، قصة مظبوطة ومريحة تناسب جميع الأذواق.'
  }
];

const COUPONS = {
  ALVERO10: 10,
  WELCOME15: 15
};

const GOVERNORATES = [
  { name: 'القاهرة', fee: 60 },
  { name: 'الجيزة', fee: 60 },
  { name: 'الإسكندرية', fee: 70 },
  { name: 'الدقهلية', fee: 80 },
  { name: 'الشرقية', fee: 80 },
  { name: 'الغربية', fee: 80 },
  { name: 'المنوفية', fee: 80 },
  { name: 'القليوبية', fee: 80 },
  { name: 'كفر الشيخ', fee: 80 },
  { name: 'البحيرة', fee: 80 },
  { name: 'دمياط', fee: 80 },
  { name: 'بورسعيد', fee: 80 },
  { name: 'الإسماعيلية', fee: 80 },
  { name: 'السويس', fee: 80 },
  { name: 'الفيوم', fee: 95 },
  { name: 'بني سويف', fee: 95 },
  { name: 'المنيا', fee: 95 },
  { name: 'أسيوط', fee: 95 },
  { name: 'سوهاج', fee: 95 },
  { name: 'قنا', fee: 95 },
  { name: 'الأقصر', fee: 95 },
  { name: 'أسوان', fee: 95 },
  { name: 'البحر الأحمر', fee: 95 },
  { name: 'الوادي الجديد', fee: 95 },
  { name: 'مطروح', fee: 95 },
  { name: 'شمال سيناء', fee: 95 },
  { name: 'جنوب سيناء', fee: 95 }
];

function getStorage(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; }
}
function setStorage(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

let cart = getStorage('alvero_cart', []);
let wishlist = getStorage('alvero_wishlist', []);

function updateBadges() {
  const cEl = document.getElementById('cartCount');
  const wEl = document.getElementById('wishCount');
  if (cEl) cEl.textContent = cart.reduce((s, i) => s + i.qty, 0);
  if (wEl) wEl.textContent = wishlist.length;
}

function calcDiscount(price, oldPrice) {
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

function toggleWish(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(x => x !== id);
  } else {
    wishlist.push(id);
  }
  setStorage('alvero_wishlist', wishlist);
  updateBadges();
  renderProducts();
}

function addToCart(id, size = 'L', qty = 1) {
  const existing = cart.find(i => i.id === id && i.size === size);
  if (existing) existing.qty += qty;
  else cart.push({ id, size, qty });
  setStorage('alvero_cart', cart);
  updateBadges();
  openModal('cart');
}

function openModal(type) {
  const modal = document.getElementById('appModal');
  const title = document.getElementById('modalTitle');
  const body = document.getElementById('modalBody');
  if (!modal) return;

  if (type === 'cart') {
    title.textContent = 'سلة التسوق';
    if (!cart.length) {
      body.innerHTML = '<p style="text-align:center;color:#5F5B54;">السلة فارغة حالياً.</p>';
    } else {
      let total = 0;
      body.innerHTML = cart.map((item, idx) => {
        const p = PRODUCTS.find(x => x.id === item.id);
        if (!p) return '';
        const line = p.price * item.qty;
        total += line;
        return `<div style="display:flex;gap:10px;align-items:center;border-bottom:1px solid #DDD2C5;padding:8px 0;">
          <img src="${p.image}" alt="${p.name}" style="width:52px;height:52px;object-fit:contain;background:#FAF7F3;border-radius:6px;">
          <div style="flex:1;font-size:13px;">
            <strong>${p.name}</strong><br>المقاس: ${item.size} | الكمية: ${item.qty} | ${line} ج.م
          </div>
          <a href="${p.slug}" class="btn btn-gold" style="padding:5px 10px;font-size:11px;">إتمام</a>
          <button onclick="removeCart(${idx})" style="background:none;border:none;color:#B42318;cursor:pointer;font-size:16px;">×</button>
        </div>`;
      }).join('') + `<div style="margin-top:12px;font-weight:800;display:flex;justify-content:space-between;"><span>الإجمالي:</span><span>${total} ج.م</span></div>`;
    }
  } else if (type === 'wish') {
    title.textContent = 'المفضلة';
    if (!wishlist.length) {
      body.innerHTML = '<p style="text-align:center;color:#5F5B54;">لا توجد منتجات في المفضلة.</p>';
    } else {
      body.innerHTML = wishlist.map(id => {
        const p = PRODUCTS.find(x => x.id === id);
        if (!p) return '';
        return `<div style="display:flex;gap:10px;align-items:center;border-bottom:1px solid #DDD2C5;padding:8px 0;">
          <img src="${p.image}" alt="${p.name}" style="width:52px;height:52px;object-fit:contain;background:#FAF7F3;border-radius:6px;">
          <div style="flex:1;font-size:13px;"><strong>${p.name}</strong><br>${p.price} ج.م</div>
          <a href="${p.slug}" class="btn btn-primary" style="padding:5px 10px;font-size:11px;">عرض</a>
        </div>`;
      }).join('');
    }
  } else if (type === 'account') {
    title.textContent = 'حسابي وطلباتي';
    const orders = getStorage('alvero_orders', []);
    if (!orders.length) {
      body.innerHTML = '<p style="text-align:center;color:#5F5B54;">لا توجد طلبات مسجلة على هذا الجهاز بعد.</p>';
    } else {
      body.innerHTML = orders.map(o => `<div style="border-bottom:1px solid #DDD2C5;padding:8px 0;font-size:13px;">
        <strong>طلب #${o.orderId}</strong> — ${o.productName}<br>
        المقاس: ${o.size} | الإجمالي: ${o.total} ج.م | ${o.date}
      </div>`).join('');
    }
  }
  modal.classList.add('open');
}

function removeCart(idx) {
  cart.splice(idx, 1);
  setStorage('alvero_cart', cart);
  updateBadges();
  openModal('cart');
}

function closeModal() {
  const modal = document.getElementById('appModal');
  if (modal) modal.classList.remove('open');
}

function normText(t) {
  return String(t || '')
    .toLowerCase()
    .replace(/[\u0623\u0625\u0622]/g, '\u0627')
    .replace(/\u0649/g, '\u064a')
    .replace(/\u0629/g, '\u0647')
    .replace(/[\u064b-\u0652\u0640]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function productMatches(p, q) {
  const hay = normText([p.name, p.brand, p.color, p.category, p.keywords].join(' '));
  return q.split(' ').every(word => hay.includes(word));
}

function renderProducts(filterText = '', mode = 'all') {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  const fmt = n => n.toLocaleString('en-US') + ' ج.م';

  let list = [...PRODUCTS];
  if (mode === 'bestseller') list = list.filter(p => p.bestseller);
  const q = normText(filterText);
  if (q) list = list.filter(p => productMatches(p, q));

  if (!list.length) {
    grid.innerHTML = '<p class="empty-state">مفيش نتائج مطابقة للبحث.</p>';
    return;
  }

  grid.innerHTML = list.map((p, i) => {
    const disc = calcDiscount(p.price, p.oldPrice);
    const isFav = wishlist.includes(p.id);
    return `<article class="p-card" style="--d:${(i % 4) * 55}ms">
      <div class="p-media">
        <a href="${p.slug}" aria-label="${p.name}">
          <img src="${p.image}" alt="${p.name}" loading="lazy" width="800" height="1066">
        </a>
      </div>
      <div class="p-body">
        <span class="p-brand">${p.brand}</span>
        <h3 class="p-name"><a href="${p.slug}">${p.name}</a></h3>
        <div class="p-price">
          <span class="p-now">${fmt(p.price)}</span>
          <span class="p-old">${fmt(p.oldPrice)}</span>
          <span class="save-chip">خصم ${disc}%</span>
        </div>
        <div class="p-sizes">المقاسات: M / L / XL / XXL</div>
        <a href="${p.slug}" class="btn btn-primary p-cta">اطلب الآن</a>
      </div>
    </article>`;
  }).join('');
}

function initFAQ() {
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      item.classList.toggle('open');
    });
  });
}

function initProductPage() {
  const wrap = document.getElementById('productPageRoot');
  if (!wrap) return;
  const pid = Number(wrap.dataset.productId);
  const p = PRODUCTS.find(x => x.id === pid);
  if (!p) return;

  let selectedSize = 'L';
  let qty = 1;
  let appliedDiscountPct = 0;

  const govSelect = document.getElementById('govSelect');
  govSelect.innerHTML = '<option value="">اختر المحافظة</option>' +
    GOVERNORATES.map(g => `<option value="${g.name}" data-fee="${g.fee}">${g.name} (${g.fee} ج.م)</option>`).join('');

  const phoneInput = document.getElementById('phoneInput');
  const phoneError = document.getElementById('phoneError');
  phoneInput.addEventListener('input', () => {
    phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0, 11);
    const validPrefix = /^(010|011|012|015)/.test(phoneInput.value);
    if (phoneInput.value.length > 0 && !validPrefix && phoneInput.value.length >= 3) {
      phoneError.style.display = 'block';
    } else {
      phoneError.style.display = 'none';
    }
  });

  const altPhone = document.getElementById('altPhoneInput');
  if (altPhone) {
    altPhone.addEventListener('input', () => {
      altPhone.value = altPhone.value.replace(/\D/g, '').slice(0, 11);
    });
  }

  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSize = btn.dataset.size;
    });
  });

  const qtyVal = document.getElementById('qtyVal');
  document.getElementById('qtyMinus').addEventListener('click', () => {
    if (qty > 1) { qty--; qtyVal.textContent = qty; updateSummary(); }
  });
  document.getElementById('qtyPlus').addEventListener('click', () => {
    qty++; qtyVal.textContent = qty; updateSummary();
  });

  function updateSummary() {
    const sub = p.price * qty;
    const discAmt = Math.round(sub * (appliedDiscountPct / 100));
    const afterDisc = sub - discAmt;
    const opt = govSelect.options[govSelect.selectedIndex];
    let ship = opt && opt.dataset.fee ? Number(opt.dataset.fee) : 0;
    if (afterDisc > 2500) ship = 0;
    const total = afterDisc + ship;

    document.getElementById('sumSub').textContent = `${sub} ج.م`;
    document.getElementById('sumDisc').textContent = discAmt > 0 ? `-${discAmt} ج.م` : '0 ج.م';
    document.getElementById('sumShip').textContent = ship === 0 && afterDisc > 2500 ? 'مجاني' : `${ship} ج.م`;
    document.getElementById('sumTotal').textContent = `${total} ج.م`;
    const sticky = document.getElementById('stickyTotal');
    if (sticky) sticky.textContent = `${total} ج.م`;
    return { sub, discAmt, ship, total };
  }

  govSelect.addEventListener('change', updateSummary);

  document.getElementById('applyCouponBtn').addEventListener('click', () => {
    const code = document.getElementById('couponInput').value.trim().toUpperCase();
    const msg = document.getElementById('couponMsg');
    if (COUPONS[code]) {
      appliedDiscountPct = COUPONS[code];
      msg.style.color = '#1E2919';
      msg.textContent = `تم تطبيق كود الخصم (${appliedDiscountPct}%)`;
    } else {
      appliedDiscountPct = 0;
      msg.style.color = '#B42318';
      msg.textContent = 'كود الخصم غير صحيح';
    }
    updateSummary();
  });

  document.querySelectorAll('.thumbs img').forEach(img => {
    img.addEventListener('click', () => {
      document.querySelectorAll('.thumbs img').forEach(t => t.classList.remove('active'));
      img.classList.add('active');
      document.getElementById('mainProdImg').src = img.src;
    });
  });

  document.getElementById('orderForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('custName').value.trim();
    const phone = phoneInput.value.trim();
    const alt = altPhone ? altPhone.value.trim() : '';
    const gov = govSelect.value;
    const address = document.getElementById('custAddress').value.trim();

    if (!name || !/^(010|011|012|015)\d{8}$/.test(phone) || !gov || !address) {
      phoneError.style.display = /^(010|011|012|015)\d{8}$/.test(phone) ? 'none' : 'block';
      return;
    }

    const { discAmt, ship, total } = updateSummary();
    const orderId = 'ALV-' + Math.floor(100000 + Math.random() * 900000);

    const orders = getStorage('alvero_orders', []);
    orders.unshift({
      orderId,
      productName: p.name,
      size: selectedSize,
      total,
      date: new Date().toLocaleDateString('ar-EG')
    });
    setStorage('alvero_orders', orders);

    const waText = [
      `طلب جديد من متجر ALVERO`,
      `رقم الطلب: ${orderId}`,
      `الاسم: ${name}`,
      `الموبايل: ${phone}${alt ? ' / ' + alt : ''}`,
      `المحافظة: ${gov}`,
      `العنوان: ${address}`,
      `المنتج: ${p.name}`,
      `المقاس: ${selectedSize}`,
      `الكمية: ${qty}`,
      `سعر القطعة: ${p.price} ج.م`,
      `الخصم: ${discAmt} ج.م`,
      `الشحن: ${ship === 0 ? 'مجاني' : ship + ' ج.م'}`,
      `الإجمالي: ${total} ج.م`
    ].join('\n');

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
    document.getElementById('confirmOrderId').textContent = orderId;
    document.getElementById('waConfirmLink').href = waUrl;
    document.getElementById('confirmBox').style.display = 'block';
    document.getElementById('confirmBox').scrollIntoView({ behavior: 'smooth' });
  });

  updateSummary();
}

function goToProducts(query) {
  try { sessionStorage.setItem('alveroSearch', query); } catch (e) {}
  window.location.href = 'index.html#products';
}

function initSearch() {
  const input = document.getElementById('searchInput');
  if (!input) return;
  const hasGrid = !!document.getElementById('productsGrid');
  let scrolled = false;

  if (hasGrid) {
    let saved = '';
    try { saved = sessionStorage.getItem('alveroSearch') || ''; sessionStorage.removeItem('alveroSearch'); } catch (e) {}
    if (saved) {
      input.value = saved;
      renderProducts(saved);
      const target = document.getElementById('products');
      if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
    }
  }

  input.addEventListener('input', () => {
    const value = input.value;
    if (hasGrid) {
      renderProducts(value);
      if (value.trim() && !scrolled) {
        scrolled = true;
        const target = document.getElementById('products');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (!value.trim()) scrolled = false;
      return;
    }
    clearTimeout(input._searchTimer);
    if (value.trim()) {
      input._searchTimer = setTimeout(() => goToProducts(value.trim()), 700);
    }
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !hasGrid) {
      e.preventDefault();
      clearTimeout(input._searchTimer);
      goToProducts(input.value.trim());
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  updateBadges();
  renderProducts();
  initFAQ();
  initProductPage();

  initSearch();

  document.querySelectorAll('.nav-list a[data-filter]').forEach(link => {
    link.addEventListener('click', e => {
      document.querySelectorAll('.nav-list a').forEach(a => a.classList.remove('active'));
      link.classList.add('active');
      const si = document.getElementById('searchInput');
      if (si) si.value = '';
      if (document.getElementById('productsGrid')) {
        renderProducts('', link.dataset.filter);
      }
    });
  });

  const modal = document.getElementById('appModal');
  if (modal) {
    modal.addEventListener('click', e => {
      if (e.target === modal) closeModal();
    });
  }
});
