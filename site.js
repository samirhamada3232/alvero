/* ============================================================
   رقم واتساب الطلبات — غيّره من هنا فقط (دولي: بدون + وبدون مسافات)
   ============================================================ */
const WHATSAPP_NUMBER = '201501089151';

/* ============================================================
   باقي إعدادات المتجر
   ============================================================ */
const FREE_SHIPPING_OVER = 2500;

/* مناطق الشحن ومصاريفها (ج.م) — نفس مصاريف المتجر الحالي */
const ZONES = [
  { name: 'القاهرة', fee: 60 },
  { name: 'الجيزة', fee: 60 },
  { name: 'الإسكندرية', fee: 70 },
  { name: 'الدلتا ومدن القناة', fee: 80 },
  { name: 'الصعيد والبحر الأحمر', fee: 95 }
];

/* أكواد الخصم */
const COUPONS = { 'ALVERO10': 0.10, 'WELCOME15': 0.15 };

const SIZES = ['M', 'L', 'XL', 'XXL'];

/* ============================================================
   المنتجات — الاسم والسعر والصورة من هنا
   ============================================================ */
const PRODUCTS = [
  { slug:'ck-black', brand:'كالفن كلاين', name:'هودي كالفن كلاين أسود', price:850, old:1100, img:'ck-black.jpg',
    desc:'هودي ميلتون قطن تقيل بلون أسود صريح، بجيب أمامي واسع وحبل رقبة — قصّة عصرية مريحة تناسب الشتاء واللبس اليومي.' },
  { slug:'tommy-cream', brand:'تومي هيلفيغر', name:'هودي تومي هيلفيغر بيج كريمي', price:890, old:1150, img:'tommy-cream.jpg',
    desc:'هودي ميلتون قطن بلون بيج كريمي هادي، واسع ومريح من عند الصدر — سهل يتنسّق مع أي بنطلون.' },
  { slug:'polo-black', brand:'بولو رالف لورين', name:'هودي بولو رالف لورين أسود', price:850, old:1100, img:'polo-black.jpg',
    desc:'هودي أسود بقصّة كلاسيكية مريحة وجيب أمامي — قطعة أساسية في الدولاب لأي يوم.' },
  { slug:'zegna-green', brand:'زينيا', name:'هودي زينيا أخضر داكن', price:870, old:1120, img:'zegna-green.jpg',
    desc:'هودي ميلتون قطن بلون أخضر داكن، لمسة مختلفة عن الأسود والرمادي — دافي ومريح وهادي.' },
  { slug:'lv-white', brand:'لويس فيتون', name:'هودي لويس فيتون أبيض', price:850, old:1100, img:'lv-white.jpg',
    desc:'هودي أبيض بقصّة مريحة وجيب أمامي — إطلالة نظيفة وخفيفة، وينفع تلبسه فوق القميص.' },
  { slug:'zara-black', brand:'زارا', name:'هودي زارا أسود', price:890, old:1150, img:'zara-black.jpg',
    desc:'هودي أسود بسيط من غير زحمة، بحبل رقبة وقصّة مريحة — ينفع يومي ومع أي حاجة.' },
  { slug:'hollister-grey', brand:'هولستر', name:'هودي هولستر رمادي', price:850, old:1100, img:'hollister-grey.jpg',
    desc:'هودي رمادي فاتح بلون هادي وقصّة مريحة — من أسهل الألوان اللي بتتنسّق مع أي لبس.' },
  { slug:'armani-black', brand:'إمبوريو أرماني', name:'هودي إمبوريو أرماني أسود', price:870, old:1120, img:'armani-black.jpg',
    desc:'هودي أسود بقصّة مريحة وتفاصيل نظيفة — إطلالة راقية من غير مبالغة.' }
];

/* ============================================================
   أدوات عامة
   ============================================================ */
function money(n) { return Number(n).toLocaleString('en-US') + ' ج.م'; }
function discountPct(p) { return Math.round((1 - p.price / p.old) * 100); }
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

/* ---------- القائمة الجانبية ---------- */
function initDrawer() {
  var d = $('#drawer'); if (!d) return;
  var open = function () { d.classList.add('on'); document.body.style.overflow = 'hidden'; };
  var close = function () { d.classList.remove('on'); document.body.style.overflow = ''; };
  $$('[data-drawer-open]').forEach(function (b) { b.addEventListener('click', open); });
  $$('[data-drawer-close]').forEach(function (b) { b.addEventListener('click', close); });
  $$('#drawer a').forEach(function (a) { a.addEventListener('click', close); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
}

/* ---------- زر الرجوع لأعلى ---------- */
function initToTop() {
  var b = $('#toTop'); if (!b) return;
  window.addEventListener('scroll', function () {
    b.classList.toggle('on', window.scrollY > 500);
  }, { passive: true });
  b.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
}

/* ---------- السنة في الفوتر ---------- */
function initYear() { $$('[data-year]').forEach(function (e) { e.textContent = new Date().getFullYear(); }); }

/* ============================================================
   صفحة المنتج — فورم الطلب
   ============================================================ */
function initProduct() {
  var slug = document.body.getAttribute('data-product');
  var p = PRODUCTS.filter(function (x) { return x.slug === slug; })[0];
  if (!p) return;

  var form = $('#orderForm'); if (!form) return;

  /* المقاس الافتراضي L زي ما هو معلّم في الصفحة */
  var state = { size: 'L', qty: 1, coupon: '' };
  var sizeWrap = $('#sizes');
  var qtyEl = $('#qtyVal');
  var sumEl = $('#sum');
  var couponInput = $('#coupon');
  var couponMsg = $('#couponMsg');
  var zoneSel = $('#zone');

  /* المقاسات */
  $$('.size', sizeWrap).forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.size', sizeWrap).forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      state.size = b.getAttribute('data-size');
      clearError('sizeField');
    });
  });

  /* الكمية */
  $('#qtyMinus').addEventListener('click', function () { if (state.qty > 1) { state.qty--; qtyEl.textContent = state.qty; calc(); } });
  $('#qtyPlus').addEventListener('click', function () { if (state.qty < 10) { state.qty++; qtyEl.textContent = state.qty; calc(); } });

  /* المناطق */
  ZONES.forEach(function (z) {
    var o = document.createElement('option');
    o.value = z.name; o.textContent = z.name + ' — ' + z.fee + ' ج.م';
    zoneSel.appendChild(o);
  });

  /* الكوبون */
  $('#couponApply').addEventListener('click', function () {
    var code = (couponInput.value || '').trim().toUpperCase();
    if (!code) { state.coupon = ''; couponMsg.className = 'coupon-msg'; couponMsg.textContent = ''; calc(); return; }
    if (COUPONS[code]) {
      state.coupon = code;
      couponMsg.className = 'coupon-msg ok';
      couponMsg.textContent = 'الكود اتطبّق: خصم ' + Math.round(COUPONS[code] * 100) + '%';
    } else {
      state.coupon = '';
      couponMsg.className = 'coupon-msg no';
      couponMsg.textContent = 'الكود مش صحيح';
    }
    calc();
  });
  couponInput.addEventListener('input', function () {
    if (!couponInput.value.trim()) { state.coupon = ''; couponMsg.className = 'coupon-msg'; couponMsg.textContent = ''; calc(); }
  });

  zoneSel.addEventListener('change', calc);

  /* الحساب */
  function calc() {
    var subtotal = p.price * state.qty;
    var disc = state.coupon ? Math.round(subtotal * COUPONS[state.coupon]) : 0;
    var zone = ZONES.filter(function (z) { return z.name === zoneSel.value; })[0];
    var ship = subtotal >= FREE_SHIPPING_OVER ? 0 : (zone ? zone.fee : null);
    var total = subtotal - disc + (ship || 0);

    var rows = '<div><span class="muted">سعر القطعة × ' + state.qty + '</span><span>' + money(subtotal) + '</span></div>';
    if (disc) rows += '<div><span class="muted">خصم (' + state.coupon + ')</span><span>-' + money(disc) + '</span></div>';
    rows += '<div><span class="muted">الشحن</span><span>' + (ship === null ? 'اختار المنطقة' : (ship === 0 ? 'مجاني' : money(ship))) + '</span></div>';
    if (subtotal >= FREE_SHIPPING_OVER) rows += '<div><span class="muted" style="font-size:10px">الشحن مجاني على الطلب ده</span><span></span></div>';
    rows += '<div class="tot"><span>الإجمالي</span><span>' + money(total) + '</span></div>';
    sumEl.innerHTML = rows;

    var btnTotal = $('#submitTotal');
    if (btnTotal) btnTotal.textContent = money(total);
    return { subtotal: subtotal, disc: disc, ship: ship, total: total };
  }

  /* الأخطاء */
  function setError(id, msg) {
    var f = document.getElementById(id);
    if (!f) return;
    f.classList.add('bad');
    var e = f.querySelector('.err');
    if (e && msg) e.textContent = msg;
  }
  function clearError(id) {
    var f = document.getElementById(id);
    if (f) f.classList.remove('bad');
  }
  $$('#orderForm input, #orderForm select, #orderForm textarea').forEach(function (el) {
    el.addEventListener('input', function () { var f = el.closest('.field'); if (f) f.classList.remove('bad'); });
  });

  /* الإرسال */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('#name').value.trim();
    var phone = $('#phone').value.trim().replace(/[\s\-]/g, '');
    var phone2 = $('#phone2').value.trim().replace(/[\s\-]/g, '');
    var zone = zoneSel.value;
    var addr = $('#addr').value.trim();
    var ok = true;

    if (name.length < 3) { setError('nameField', 'اكتب الاسم بالكامل'); ok = false; }
    if (!/^01[0125][0-9]{8}$/.test(phone)) { setError('phoneField', 'رقم موبايل مصري صحيح (11 رقم)'); ok = false; }
    if (phone2 && !/^01[0125][0-9]{8}$/.test(phone2)) { setError('phone2Field', 'الرقم الإضافي مش صحيح'); ok = false; }
    if (!state.size) { setError('sizeField', 'اختار المقاس'); ok = false; }
    if (!zone) { setError('zoneField', 'اختار المنطقة'); ok = false; }
    if (addr.length < 8) { setError('addrField', 'اكتب العنوان بالتفصيل'); ok = false; }

    if (!ok) {
      var first = $('#orderForm .field.bad, #sizeField.bad');
      if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    var t = calc();
    var orderId = 'ALV-' + Math.floor(100000 + Math.random() * 900000);

    var lines = [
      'طلب جديد من ALVERO',
      'رقم الطلب: ' + orderId,
      'الاسم: ' + name,
      'الموبايل: ' + phone
    ];
    if (phone2) lines.push('رقم إضافي: ' + phone2);
    lines.push('المحافظة: ' + zone);
    lines.push('العنوان: ' + addr);
    lines.push('الموديل: ' + p.name);
    lines.push('المقاس: ' + state.size);
    lines.push('الكمية: ' + state.qty);
    lines.push('سعر القطعة: ' + money(p.price));
    if (t.disc) lines.push('كود الخصم: ' + state.coupon + ' (-' + money(t.disc) + ')');
    lines.push('الشحن: ' + (t.ship === 0 ? 'مجاني' : money(t.ship)));
    lines.push('الإجمالي: ' + money(t.total));
    lines.push('الدفع: عند الاستلام');

    var wa = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));

    $('#orderId').textContent = orderId;
    $('#waLink').setAttribute('href', wa);
    $('#successModal').classList.add('on');
    document.body.style.overflow = 'hidden';

    /* فتح واتساب بالرسالة كاملة */
    var win = window.open(wa, '_blank');
    if (!win) { /* لو المتصفح منع النافذة، الزر في المودال شغّال */ }
  });

  /* إغلاق المودال */
  var modal = $('#successModal');
  $('#successClose').addEventListener('click', function () {
    modal.classList.remove('on'); document.body.style.overflow = '';
  });
  modal.addEventListener('click', function (e) {
    if (e.target === modal) { modal.classList.remove('on'); document.body.style.overflow = ''; }
  });

  calc();
}



/* ============================================================
   الرئيسية — فلترة الأقسام والبحث
   ============================================================ */
function initHome() {
  var grid = $('#grid'); if (!grid) return;
  var cards = $$('.pcard', grid);
  var empty = $('#empty');
  var chips = $$('#chips .chip');
  var state = { cat: 'all', q: '' };

  function render() {
    var shown = 0;
    cards.forEach(function (c) {
      var okCat = state.cat === 'all' || c.getAttribute('data-cat') === state.cat;
      var hay = (c.getAttribute('data-search') || '').toLowerCase();
      var okQ = !state.q || hay.indexOf(state.q) > -1;
      var show = okCat && okQ;
      c.style.display = show ? '' : 'none';
      if (show) shown++;
    });
    if (empty) empty.hidden = shown > 0;
    chips.forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-chip') === state.cat); });
  }

  chips.forEach(function (b) {
    b.addEventListener('click', function () { state.cat = b.getAttribute('data-chip'); render(); });
  });
  $$('[data-filter]').forEach(function (a) {
    a.addEventListener('click', function () { state.cat = a.getAttribute('data-filter'); render(); });
  });

  window.__setSearch = function (v) { state.q = (v || '').trim().toLowerCase(); render(); };

  var m = /[?&]q=([^&]*)/.exec(location.search);
  if (m) {
    var v = decodeURIComponent(m[1].replace(/\+/g, ' '));
    var qi = $('#q'); if (qi) qi.value = v;
    window.__setSearch(v);
  }
  render();
}

function initSearch() {
  var f = $('#searchForm'); if (!f) return;
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = ($('#q').value || '').trim();
    if (typeof window.__setSearch === 'function') {
      window.__setSearch(v);
      var sec = $('#products');
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      location.href = 'index.html' + (v ? '?q=' + encodeURIComponent(v) : '') + '#products';
    }
  });
}

/* ============================================================
   التشغيل
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {
  initDrawer();
  initToTop();
  initYear();
  initSearch();
  initHome();
  if (document.body.getAttribute('data-product')) initProduct();
});
