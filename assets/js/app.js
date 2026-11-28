/* =========================================================
   Youssef Gadiri — store logic (vanilla JS, no dependencies)
   To edit products / prices: change PRODUCTS below.
   ========================================================= */
(() => {
  'use strict';

  /* ---------------- CONFIG ---------------- */
  const CONFIG = {
    whatsapp: '212602026088',          // order destination (international format, no +)
    brand: 'Youssef Gadiri',
    currency: 'درهم',
    storageKey: 'yg_cart_v1',
  };

  const COLORS = {
    black: { name: 'أسود', hex: '#141414' },
    brown: { name: 'بني غامق', hex: '#4a2c1d' },
    camel: { name: 'كاميل', hex: '#a3622f' },
    olive: { name: 'زيتوني', hex: '#4c5737' },
    beige: { name: 'بيج', hex: '#bba98a' },
    choco: { name: 'شوكولا', hex: '#4b3122' },
  };

  const MEN = [39, 40, 41, 42, 43, 44, 45];
  const WOMEN = [36, 37, 38, 39, 40, 41];
  const CAT = { men: 'رجال', women: 'نساء' };

  const CLASSIC_DESC = 'بوط كلاسيك مصنوع من الجلد الطبيعي 100%، ضد الماء، بنعل سميك ومريح كيشد مزيان فالأرض. مناسب للخدمة، للسفر ولفصل الشتا.';

  const PRODUCTS = [
    { id: 'classic-black', group: 'classic', cat: 'men', color: 'black', price: 350,
      title: 'بوط كلاسيك — جلد طبيعي', badges: ['ضد الماء'], sizes: MEN, desc: CLASSIC_DESC,
      img: 'images/p-black.webp', gallery: ['images/p-black.webp', 'images/hero-black.webp', 'images/p-forest.webp', 'images/hero-forest.webp'] },
    { id: 'classic-brown', group: 'classic', cat: 'men', color: 'brown', price: 350,
      title: 'بوط كلاسيك — جلد طبيعي', badges: ['ضد الماء'], sizes: MEN, desc: CLASSIC_DESC,
      img: 'images/p-brown.webp', gallery: ['images/p-brown.webp', 'images/hero-brown.webp'] },
    { id: 'classic-camel', group: 'classic', cat: 'men', color: 'camel', price: 350,
      title: 'بوط كلاسيك — جلد طبيعي', badges: ['ضد الماء', 'جديد'], sizes: MEN, desc: CLASSIC_DESC,
      img: 'images/p-camel.webp', gallery: ['images/p-camel.webp', 'images/hero-camel.webp'] },
    { id: 'classic-olive', group: 'classic', cat: 'men', color: 'olive', price: 350,
      title: 'بوط كلاسيك — جلد طبيعي', badges: ['ضد الماء', 'جديد'], sizes: MEN, desc: CLASSIC_DESC,
      img: 'images/p-olive.webp', gallery: ['images/p-olive.webp', 'images/hero-olive.webp'] },
    { id: 'city-black', group: 'city', cat: 'men', color: 'black', price: 350,
      title: 'بوط سيتي — جلد أصلي', badges: ['جلد أصلي'], sizes: MEN,
      desc: 'بوط عصري بجلد أصلي ونعل طبي خفيف. كيجي مع الجينز ومع اللبسة الكلاسيكية، ومريح لنهار كامل ديال المشي.',
      img: 'images/p-city.webp', gallery: ['images/p-city.webp'] },
    { id: 'slipon-black', group: 'slipon', cat: 'men', color: 'black', price: 350,
      title: 'سليب أون — جلد طبيعي', badges: ['جديد'], sizes: MEN,
      desc: 'حذاء بلا خيوط، كيتلبس فثانية. جلد طبيعي محبب ونعل مريح — أناقة يومية بلا تعقيد.',
      img: 'images/p-slipon.webp', gallery: ['images/p-slipon.webp'] },
    { id: 'mule-black', group: 'mule', cat: 'women', color: 'black', price: 350,
      title: 'ميول سويد', badges: ['نسائي'], sizes: WOMEN,
      desc: 'ميول من السويد الناعم، خفيف ومريح، كيتلبس بسهولة ومناسب للخرجات اليومية.',
      img: 'images/p-moc-black.webp', gallery: ['images/p-moc-black.webp', 'images/p-moc-all.webp'] },
    { id: 'mule-beige', group: 'mule', cat: 'women', color: 'beige', price: 350,
      title: 'ميول سويد', badges: ['نسائي'], sizes: WOMEN,
      desc: 'ميول من السويد الناعم، خفيف ومريح، كيتلبس بسهولة ومناسب للخرجات اليومية.',
      img: 'images/p-moc-beige.webp', gallery: ['images/p-moc-beige.webp', 'images/p-moc-all.webp'] },
    { id: 'mule-choco', group: 'mule', cat: 'women', color: 'choco', price: 350,
      title: 'ميول سويد', badges: ['نسائي'], sizes: WOMEN,
      desc: 'ميول من السويد الناعم، خفيف ومريح، كيتلبس بسهولة ومناسب للخرجات اليومية.',
      img: 'images/p-moc-brown.webp', gallery: ['images/p-moc-brown.webp', 'images/p-moc-all.webp'] },
  ];

  const HERO_SLIDES = [
    { id: 'classic-black', img: 'images/hero-black.webp' },
    { id: 'classic-brown', img: 'images/hero-brown.webp' },
    { id: 'classic-camel', img: 'images/hero-camel.webp' },
    { id: 'classic-olive', img: 'images/hero-olive.webp' },
  ];

  /* ---------------- helpers ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const money = (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ${CONFIG.currency}`;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const waLink = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
  const store = {
    get() { try { return JSON.parse(localStorage.getItem(CONFIG.storageKey)) || []; } catch { return []; } },
    set(v) { try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(v)); } catch { /* private mode */ } },
  };

  /* =========================================================
     HEADER, MENU, SCROLL
     ========================================================= */
  const header = $('#header');
  const progress = $('#scrollProgress');
  const toTop = $('#toTop');
  let scrollFrame = 0;
  const onScroll = () => {
    scrollFrame = 0;
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, y / max)) : 0})`;
    header.classList.toggle('is-solid', y > 20);
    toTop.classList.toggle('is-on', y > innerHeight * 1.2);
  };
  addEventListener('scroll', () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(onScroll);
  }, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  const burger = $('#burger');
  const mmenu = $('#mmenu');
  const setMenu = (open) => {
    burger.classList.toggle('is-open', open);
    mmenu.classList.toggle('is-open', open);
    document.body.classList.toggle('lock', open);
  };
  burger.addEventListener('click', () => setMenu(!mmenu.classList.contains('is-open')));
  $$('a', mmenu).forEach((a) => a.addEventListener('click', () => setMenu(false)));

  // duplicate ticker content so the loop is seamless on mobile
  const tb = $('.topbar__track');
  [...tb.children].forEach((c) => { const d = c.cloneNode(true); d.classList.add('dup'); tb.appendChild(d); });
  const dupStyle = document.createElement('style');
  dupStyle.textContent = '@media (min-width: 901px){.topbar__track .dup{display:none}}';
  document.head.appendChild(dupStyle);

  $('#year').textContent = new Date().getFullYear();

  /* ---------------- reveal on scroll ---------------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el) => io.observe(el));

  /* ---------------- magnetic buttons ---------------- */
  if (finePointer && !reduced) {
    $$('.magnetic').forEach((b) => {
      b.addEventListener('mousemove', (e) => {
        const r = b.getBoundingClientRect();
        b.style.setProperty('--bx', ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + 'px');
        b.style.setProperty('--by', ((e.clientY - r.top - r.height / 2) * 0.25).toFixed(1) + 'px');
      });
      b.addEventListener('mouseleave', () => { b.style.setProperty('--bx', '0px'); b.style.setProperty('--by', '0px'); });
    });
  }

  /* =========================================================
     HERO — color switcher slideshow + 3D tilt
     ========================================================= */
  const heroMedia = $('#heroMedia');
  const heroSw = $('#heroSwatches');
  const frame = $('#heroFrame');
  let heroIdx = 0;
  let requestedHero = 0;
  let heroTimer;
  let heroTransition;
  let heroVisible = false;
  const heroImages = [heroMedia.querySelector('img')];
  const swatches = HERO_SLIDES.map((slide, i) => {
    const product = byId(slide.id);
    const color = COLORS[product.color];
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'swatch' + (i === 0 ? ' is-active' : '');
    button.style.background = color.hex;
    button.setAttribute('aria-label', color.name);
    button.setAttribute('aria-pressed', String(i === 0));
    button.innerHTML = `<span class="swatch__tip">${color.name}</span>`;
    button.addEventListener('click', () => { showHero(i); restartHero(); });
    heroSw.appendChild(button);
    return button;
  });

  async function showHero(i) {
    requestedHero = i;
    if (i === heroIdx) return;
    let img = heroImages[i];
    if (!img) {
      const slide = HERO_SLIDES[i];
      const product = byId(slide.id);
      img = new Image();
      img.alt = `${product.title} — ${COLORS[product.color].name}`;
      img.src = slide.img;
      heroImages[i] = img;
    }
    try {
      await img.decode();
    } catch {
      if (heroImages[i] === img) delete heroImages[i];
      return;
    }
    if (requestedHero !== i || heroIdx === i) return;

    const prev = heroImages[heroIdx];
    clearTimeout(heroTransition);
    heroMedia.querySelector('.is-leaving')?.classList.remove('is-leaving');
    prev.classList.replace('is-active', 'is-leaving');
    heroTransition = setTimeout(() => prev.classList.remove('is-leaving'), 1300);
    swatches[heroIdx].classList.remove('is-active');
    swatches[heroIdx].setAttribute('aria-pressed', 'false');
    if (!img.parentNode) heroMedia.appendChild(img);
    img.classList.add('is-active');
    swatches[i].classList.add('is-active');
    swatches[i].setAttribute('aria-pressed', 'true');
    heroIdx = i;
  }

  function restartHero() {
    clearInterval(heroTimer);
    if (heroVisible && !reduced && !document.hidden) {
      heroTimer = setInterval(() => showHero((heroIdx + 1) % HERO_SLIDES.length), 4800);
    }
  }
  new IntersectionObserver(([entry]) => {
    heroVisible = entry.isIntersecting;
    restartHero();
  }).observe(frame);
  document.addEventListener('visibilitychange', restartHero);
  frame.addEventListener('click', () => openProduct(HERO_SLIDES[heroIdx].id));
  frame.style.cursor = 'pointer';
  if (finePointer && !reduced) {
    const vis = $('.hero__visual');
    vis.addEventListener('mousemove', (e) => {
      const r = frame.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      frame.style.setProperty('--ry', (x * 12).toFixed(2) + 'deg');
      frame.style.setProperty('--rx', (y * -10).toFixed(2) + 'deg');
      frame.style.setProperty('--mx', ((x + 0.5) * 100).toFixed(0) + '%');
      frame.style.setProperty('--my', ((y + 0.5) * 100).toFixed(0) + '%');
    });
    vis.addEventListener('mouseleave', () => { frame.style.setProperty('--rx', '0deg'); frame.style.setProperty('--ry', '0deg'); });
  }

  /* =========================================================
     COLLECTION GRID + FILTERS
     ========================================================= */
  const grid = $('#grid');
  const iconBag = '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>';
  const siblings = (p) => PRODUCTS.filter((q) => q.group === p.group);

  grid.innerHTML = PRODUCTS.map((p) => `
    <article class="card" data-id="${p.id}" data-cat="${p.cat}" tabindex="0" aria-label="${p.title} — ${COLORS[p.color].name}">
      <div class="card__media">
        <img src="${p.img}" alt="${p.title} — ${COLORS[p.color].name}" loading="lazy" decoding="async" />
        <div class="card__badges">${p.badges.map((b, i) => `<span class="badge${i === 0 ? ' badge--solid' : ''}">${b}</span>`).join('')}</div>
        <button class="card__quick" data-quick>${iconBag}<span>اختار المقاس وزيد للسلة</span></button>
      </div>
      <div class="card__body">
        <div class="card__cat">${CAT[p.cat]} · ${COLORS[p.color].name}</div>
        <h3 class="card__title">${p.title}</h3>
        <div class="card__row">
          <div class="card__price">${p.price}<small>${CONFIG.currency}</small></div>
          <div class="dots">${siblings(p).length > 1 ? siblings(p).map((s) => `<button class="dot${s.id === p.id ? ' is-on' : ''}" style="background:${COLORS[s.color].hex}" data-variant="${s.id}" aria-label="${COLORS[s.color].name}"></button>`).join('') : ''}</div>
        </div>
      </div>
    </article>`).join('');

  $$('.card', grid).forEach((card) => {
    const img = $('img', card);
    const own = img.getAttribute('src');
    card.addEventListener('click', (e) => {
      const v = e.target.closest('[data-variant]');
      openProduct(v ? v.dataset.variant : card.dataset.id);
    });
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter') openProduct(card.dataset.id); });
    $$('[data-variant]', card).forEach((d) => {
      d.addEventListener('mouseenter', () => { img.src = byId(d.dataset.variant).img; });
      d.addEventListener('mouseleave', () => { img.src = own; });
    });
  });

  const counts = { all: PRODUCTS.length, men: PRODUCTS.filter((p) => p.cat === 'men').length, women: PRODUCTS.filter((p) => p.cat === 'women').length };
  Object.entries(counts).forEach(([k, v]) => { $('#cnt-' + k).textContent = v; });

  const ink = $('#filtersInk');
  const moveInk = () => {
    const a = $('.filter.is-active');
    ink.style.left = a.offsetLeft + 'px';
    ink.style.width = a.offsetWidth + 'px';
  };
  function applyFilter(f) {
    $$('.filter').forEach((b) => b.classList.toggle('is-active', b.dataset.filter === f));
    moveInk();
    let i = 0;
    $$('.card', grid).forEach((c) => {
      const show = f === 'all' || c.dataset.cat === f;
      c.classList.toggle('is-hidden', !show);
      c.classList.remove('pop');
      if (show) { void c.offsetWidth; c.style.setProperty('--i', (i++ * 0.06) + 's'); c.classList.add('pop'); }
    });
  }
  $$('.filter').forEach((b) => b.addEventListener('click', () => applyFilter(b.dataset.filter)));
  $$('[data-filter-link]').forEach((a) => a.addEventListener('click', () => applyFilter(a.dataset.filterLink)));
  addEventListener('resize', moveInk);
  moveInk();
  if (document.fonts) document.fonts.ready.then(moveInk);

  // animate cards the first time the grid scrolls into view
  new IntersectionObserver(([e], obs) => {
    if (e.isIntersecting) { applyFilter($('.filter.is-active').dataset.filter); obs.disconnect(); }
  }, { threshold: 0.05 }).observe(grid);

  /* =========================================================
     OVERLAYS (modal / drawer / search) — shared open/close
     ========================================================= */
  const stack = [];
  function openLayer(el) {
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    if (!stack.includes(el)) stack.push(el);
    document.body.classList.add('lock');
  }
  function closeLayer(el) {
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    const i = stack.indexOf(el);
    if (i > -1) stack.splice(i, 1);
    if (!stack.length && !mmenu.classList.contains('is-open')) document.body.classList.remove('lock');
  }
  $$('.modal, .drawer, .search').forEach((el) => {
    el.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeLayer(el); });
  });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (stack.length) closeLayer(stack[stack.length - 1]);
      else if (mmenu.classList.contains('is-open')) setMenu(false);
    }
  });

  /* =========================================================
     PRODUCT MODAL
     ========================================================= */
  const pm = $('#productModal');
  const pmMain = $('#pmMain');
  let cur = null;
  let curSize = null;
  let curQty = 1;

  function openProduct(id) {
    cur = byId(id);
    if (!cur) return;
    curSize = null; curQty = 1;
    $('#pmCat').textContent = `${CAT[cur.cat]} · Youssef Gadiri`;
    $('#pmTitle').textContent = cur.title;
    $('#pmPrice').textContent = cur.price;
    $('#pmDesc').textContent = cur.desc;
    $('#pmColorName').textContent = COLORS[cur.color].name;
    $('#pmSizeName').textContent = 'اختار المقاس';
    $('#pmSizeErr').classList.remove('on');
    $('#pmQty span').textContent = '1';
    setMainImg(cur.gallery[0]);
    $('#pmThumbs').innerHTML = cur.gallery.length > 1 ? cur.gallery.map((g, i) => `<button class="${i === 0 ? 'is-on' : ''}" data-src="${g}"><img src="${g}" alt="" /></button>`).join('') : '';
    $('#pmColors').innerHTML = siblings(cur).map((s) => `<button class="${s.id === cur.id ? 'is-on' : ''}" style="background:${COLORS[s.color].hex}" data-variant="${s.id}" aria-label="${COLORS[s.color].name}" title="${COLORS[s.color].name}"></button>`).join('');
    $('#pmSizes').innerHTML = cur.sizes.map((s) => `<button data-size="${s}">${s}</button>`).join('');
    $('#pmWa').href = waLink(`السلام عليكم، عندي سؤال على «${cur.title}» — اللون ${COLORS[cur.color].name}.`);
    $('#pmWa').target = '_blank';
    if (!pm.classList.contains('is-open')) openLayer(pm);
  }
  function setMainImg(src) {
    pmMain.classList.remove('is-zoom');
    pmMain.innerHTML = `<img src="${src}" alt="${cur.title}" />`;
  }
  $('#pmThumbs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-src]');
    if (!b) return;
    $$('#pmThumbs button').forEach((x) => x.classList.toggle('is-on', x === b));
    setMainImg(b.dataset.src);
  });
  $('#pmColors').addEventListener('click', (e) => {
    const b = e.target.closest('[data-variant]');
    if (b) { const keep = curSize; openProduct(b.dataset.variant); if (keep) selectSize(keep); }
  });
  function selectSize(s) {
    const btn = $(`#pmSizes [data-size="${s}"]`);
    if (!btn) return;
    curSize = s;
    $$('#pmSizes button').forEach((x) => x.classList.toggle('is-on', x === btn));
    $('#pmSizeName').textContent = s;
    $('#pmSizeErr').classList.remove('on');
  }
  $('#pmSizes').addEventListener('click', (e) => { const b = e.target.closest('[data-size]'); if (b) selectSize(+b.dataset.size); });
  $('#pmQty').addEventListener('click', (e) => {
    const b = e.target.closest('[data-q]');
    if (!b) return;
    curQty = Math.max(1, Math.min(10, curQty + +b.dataset.q));
    $('#pmQty span').textContent = curQty;
  });
  pmMain.addEventListener('mousemove', (e) => {
    const r = pmMain.getBoundingClientRect();
    pmMain.style.setProperty('--zx', ((e.clientX - r.left) / r.width * 100) + '%');
    pmMain.style.setProperty('--zy', ((e.clientY - r.top) / r.height * 100) + '%');
  });
  pmMain.addEventListener('click', () => pmMain.classList.toggle('is-zoom'));
  pmMain.addEventListener('mouseleave', () => pmMain.classList.remove('is-zoom'));

  function needSize() {
    if (curSize) return false;
    const s = $('#pmSizes');
    $('#pmSizeErr').classList.add('on');
    s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake');
    return true;
  }
  $('#pmAdd').addEventListener('click', () => {
    if (needSize()) return;
    addToCart(cur.id, curSize, curQty);
    flyToCart($('img', pmMain));
    toast(cur.img, `تزاد للسلة — مقاس ${curSize}`);
    setTimeout(() => closeLayer(pm), 450);
  });
  $('#pmBuy').addEventListener('click', () => {
    if (needSize()) return;
    addToCart(cur.id, curSize, curQty);
    closeLayer(pm);
    openCheckout();
  });

  /* =========================================================
     CART
     ========================================================= */
  let cart = store.get().filter((i) => byId(i.id));
  const cartEl = $('#cart');
  const subtotal = () => cart.reduce((s, i) => s + byId(i.id).price * i.qty, 0);
  const itemsCount = () => cart.reduce((s, i) => s + i.qty, 0);

  function addToCart(id, size, qty) {
    const key = `${id}|${size}`;
    const ex = cart.find((i) => i.key === key);
    if (ex) ex.qty = Math.min(10, ex.qty + qty);
    else cart.push({ key, id, size, qty });
    saveCart();
  }
  function saveCart() {
    store.set(cart);
    renderCart();
  }
  function renderCart() {
    const n = itemsCount();
    const c = $('#cartCount');
    c.textContent = n;
    c.classList.toggle('has', n > 0);
    $('#cartHeadCount').textContent = n ? `(${n})` : '';
    const box = $('#cartItems');
    if (!cart.length) {
      box.innerHTML = `<div class="cart-empty">${iconBag}<p>السلة خاوية دابا</p><a href="#collection" class="btn btn--gold" data-close>تسوق المجموعة</a></div>`;
      $('#cartFoot').classList.add('is-hidden');
      return;
    }
    $('#cartFoot').classList.remove('is-hidden');
    box.innerHTML = cart.map((i) => {
      const p = byId(i.id);
      return `<div class="citem" data-key="${i.key}">
        <img src="${p.img}" alt="" />
        <div>
          <div class="citem__t">${p.title}</div>
          <div class="citem__m">${COLORS[p.color].name} · مقاس ${i.size}</div>
          <div class="qty"><button data-cq="-1" aria-label="نقص">−</button><span>${i.qty}</span><button data-cq="1" aria-label="زيد">+</button></div>
        </div>
        <div class="citem__side"><div class="citem__p">${p.price * i.qty}</div><button class="citem__rm" data-rm>حيد</button></div>
      </div>`;
    }).join('');
    $('#cartSub').textContent = money(subtotal());
    $('#cartTotal').textContent = money(subtotal());
  }
  $('#cartItems').addEventListener('click', (e) => {
    const row = e.target.closest('.citem');
    if (!row) return;
    const it = cart.find((i) => i.key === row.dataset.key);
    if (e.target.closest('[data-rm]')) cart = cart.filter((i) => i !== it);
    const q = e.target.closest('[data-cq]');
    if (q) { it.qty += +q.dataset.cq; if (it.qty < 1) cart = cart.filter((i) => i !== it); if (it.qty > 10) it.qty = 10; }
    saveCart();
  });
  $('#openCart').addEventListener('click', () => openLayer(cartEl));
  $('#toCheckout').addEventListener('click', () => { closeLayer(cartEl); openCheckout(); });
  renderCart();

  function flyToCart(src) {
    if (!src || reduced) return bump();
    const from = src.getBoundingClientRect();
    const to = $('#openCart').getBoundingClientRect();
    const f = document.createElement('img');
    f.src = src.src; f.className = 'fly';
    f.style.left = from.left + from.width / 2 - 35 + 'px';
    f.style.top = from.top + from.height / 2 - 35 + 'px';
    document.body.appendChild(f);
    requestAnimationFrame(() => {
      f.style.transform = `translate(${to.left + to.width / 2 - (from.left + from.width / 2)}px, ${to.top + to.height / 2 - (from.top + from.height / 2)}px) scale(.2) rotate(-20deg)`;
      f.style.opacity = '.3';
    });
    setTimeout(() => { f.remove(); bump(); }, 900);
  }
  function bump() {
    const b = $('#openCart');
    b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
  }

  let toastT;
  function toast(img, text) {
    const t = $('#toast');
    t.innerHTML = `${img ? `<img src="${img}" alt="" />` : ''}<span>${text}</span>`;
    t.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('on'), 2600);
  }

  /* =========================================================
     CHECKOUT → WhatsApp order
     ========================================================= */
  const co = $('#checkout');
  const form = $('#orderForm');
  function openCheckout() {
    if (!cart.length) { toast(null, 'السلة خاوية'); return; }
    $('#coForm').hidden = false;
    $('#coDone').hidden = true;
    $('#coSummary').innerHTML = cart.map((i) => {
      const p = byId(i.id);
      return `<div class="row"><span>${p.title} — ${COLORS[p.color].name} — مقاس ${i.size} × ${i.qty}</span><b>${money(p.price * i.qty)}</b></div>`;
    }).join('') + `<div class="row"><span>التوصيل</span><b style="color:var(--ok)">مجاني</b></div><div class="row row--t"><span>المجموع</span><b>${money(subtotal())}</b></div>`;
    openLayer(co);
  }
  const PHONE_RE = /^0[567]\d{8}$/;
  function validate() {
    let ok = true;
    const set = (name, bad) => { form.elements[name].closest('.field').classList.toggle('err', bad); if (bad) ok = false; };
    const phone = form.elements.phone.value.replace(/[\s.-]/g, '').replace(/^\+?212/, '0');
    set('name', form.elements.name.value.trim().length < 3);
    set('phone', !PHONE_RE.test(phone));
    set('city', !form.elements.city.value);
    set('address', form.elements.address.value.trim().length < 4);
    return ok ? phone : null;
  }
  form.addEventListener('input', (e) => { const f = e.target.closest('.field'); if (f) f.classList.remove('err'); });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const phone = validate();
    if (!phone) { const f = $('.field.err input, .field.err select', form); if (f) f.focus(); return; }
    const id = 'YG-' + Date.now().toString(36).slice(-5).toUpperCase();
    const lines = cart.map((i, k) => {
      const p = byId(i.id);
      return `${k + 1}) ${p.title} — ${COLORS[p.color].name} — مقاس ${i.size} × ${i.qty} = ${p.price * i.qty} ${CONFIG.currency}`;
    });
    const el = form.elements;
    const msg = [
      `🛍️ طلب جديد — ${CONFIG.brand}`,
      `رقم الطلب: ${id}`,
      '',
      `👤 الاسم: ${el.name.value.trim()}`,
      `📞 الهاتف: ${phone}`,
      `🏙️ المدينة: ${el.city.value}`,
      `📍 العنوان: ${el.address.value.trim()}`,
      el.note.value.trim() ? `📝 ملاحظة: ${el.note.value.trim()}` : '',
      '',
      '— المنتجات —',
      ...lines,
      '',
      `💰 المجموع: ${subtotal()} ${CONFIG.currency} (التوصيل مجاني)`,
      '💵 الدفع عند الاستلام',
    ].filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n');
    const url = waLink(msg);
    $('#orderId').textContent = id;
    $('#waConfirm').href = url;
    $('#coForm').hidden = true;
    $('#coDone').hidden = false;
    window.open(url, '_blank', 'noopener');
    cart = [];
    saveCart();
    form.reset();
  });

  /* =========================================================
     SEARCH
     ========================================================= */
  const search = $('#search');
  const sIn = $('#searchInput');
  const sRes = $('#searchResults');
  const norm = (s) => s.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  function runSearch() {
    const q = norm(sIn.value.trim());
    const list = PRODUCTS.filter((p) => !q || norm(`${p.title} ${COLORS[p.color].name} ${CAT[p.cat]} ${p.badges.join(' ')}`).includes(q));
    sRes.innerHTML = list.length
      ? list.map((p, i) => `<button class="sres" data-id="${p.id}" style="animation-delay:${i * 0.04}s"><img src="${p.img}" alt="" /><div><b>${p.title}</b><small style="color:var(--muted)">${CAT[p.cat]} · ${COLORS[p.color].name}</small><br><span>${money(p.price)}</span></div></button>`).join('')
      : '<div class="search__empty">ما لقينا والو — جرب كلمة أخرى ولا سولنا فالواتساب.</div>';
  }
  $('#openSearch').addEventListener('click', () => { openLayer(search); runSearch(); setTimeout(() => sIn.focus(), 200); });
  sIn.addEventListener('input', runSearch);
  sRes.addEventListener('click', (e) => { const b = e.target.closest('[data-id]'); if (b) { closeLayer(search); openProduct(b.dataset.id); } });

  /* =========================================================
     MISC: WhatsApp links, size guide, FAQ accordion
     ========================================================= */
  $$('[data-wa]').forEach((a) => {
    a.href = waLink(`السلام عليكم، بغيت نسول على الصبابط ديال ${CONFIG.brand}.`);
    a.target = '_blank';
    a.rel = 'noopener';
  });
  document.addEventListener('click', (e) => {
    const s = e.target.closest('[data-open-size]');
    if (s) { e.preventDefault(); openLayer($('#sizeModal')); }
  });
  // only one FAQ open at a time
  $$('.qa').forEach((d) => d.addEventListener('toggle', () => {
    if (d.open) $$('.qa').forEach((o) => { if (o !== d) o.open = false; });
  }));
})();
