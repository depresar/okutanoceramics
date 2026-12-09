/* ОКУТАНО — общий скрипт: шапка, меню, корзина, анимации */
(() => {
  const CONTACTS = {
    phone: '+7 981 279-66-85',
    phoneHref: 'tel:+79812796685',
    email: 'okutanoceramics@yandex.ru',
    tg: 'https://t.me/okutanokz',
    vk: 'https://vk.com/okutano',
    ig: 'https://www.instagram.com/okutano_ceramics',
    yt: 'https://www.youtube.com/@okutano'
  };
  window.CONTACTS = CONTACTS;

  const ICONS = {
    tg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 4.3 2.9 11.4c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.8.8.4 0 .6-.2.9-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.3-1.5ZM8.9 14.1l9.4-5.9c.4-.3.8-.1.5.2l-7.6 6.9-.3 3.3-2-4.5Z"/></svg>',
    vk: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.8 18.5C5.6 18.5 1.5 13.6 1.3 5.5h3.6c.1 5.9 2.8 8.4 4.8 8.9V5.5h3.4v5.1c2-.2 4.1-2.5 4.8-5.1h3.4a10 10 0 0 1-4.6 6.5 10.4 10.4 0 0 1 5.4 6.5h-3.7c-.8-2.5-2.8-4.4-5.3-4.7v4.7h-.3Z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.5 7.2a2.8 2.8 0 0 0-2-2C18.8 4.8 12 4.8 12 4.8s-6.8 0-8.5.4a2.8 2.8 0 0 0-2 2C1.1 8.9 1.1 12 1.1 12s0 3.1.4 4.8a2.8 2.8 0 0 0 2 2c1.7.4 8.5.4 8.5.4s6.8 0 8.5-.4a2.8 2.8 0 0 0 2-2c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM9.8 15.1V8.9l5.7 3.1-5.7 3.1Z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 11.2A2 2 0 0 1 15.8 21H8.2a2 2 0 0 1-2-1.8L5 8Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></svg>',
    burger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 9h16M4 15h10"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    arrow: '<svg class="arr" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };
  window.ICONS = ICONS;

  const socials = () => `
    <div class="socials">
      <a href="${CONTACTS.tg}" target="_blank" rel="noopener" aria-label="Telegram">${ICONS.tg}</a>
      <a href="${CONTACTS.vk}" target="_blank" rel="noopener" aria-label="ВКонтакте">${ICONS.vk}</a>
      <a href="${CONTACTS.ig}" target="_blank" rel="noopener" aria-label="Instagram*">${ICONS.ig}</a>
      <a href="${CONTACTS.yt}" target="_blank" rel="noopener" aria-label="YouTube">${ICONS.yt}</a>
    </div>`;

  const page = document.body.dataset.page || '';
  const home = page === 'home';
  const H = home ? '' : 'index.html';

  /* ——— шапка ——— */
  const header = document.createElement('header');
  header.className = 'header' + (home ? ' header--home' : ' header--solid');
  header.innerHTML = `
    <div class="header__bar">
      <a class="logo" href="index.html" aria-label="Окутано — на главную"><img src="assets/img/logo-okutano.png" alt="Окутано — интерьерная керамика" width="216" height="170"><img class="logo__alt" src="assets/img/logo-okutano-honey.png" alt="" width="216" height="170" aria-hidden="true"></a>
      <nav class="nav">
        <a href="catalog.html" class="${page === 'catalog' ? 'is-active' : ''}">Каталог</a>
        <a href="${H}#about">Обо мне</a>
        <a href="${H}#workshops">Мастер-классы</a>
        <a href="${H}#certificate">Сертификаты</a>
        <a href="${H}#faq">Покупателям</a>
      </nav>
      <div class="header__actions">
        <button class="icon-btn" data-cart-open aria-label="Корзина">${ICONS.bag}<span class="cart-count">0</span></button>
        <button class="icon-btn burger" data-menu-open aria-label="Меню">${ICONS.burger}</button>
        <a class="btn btn--sm" href="${H}#workshops">Записаться</a>
      </div>
    </div>`;
  document.body.prepend(header);

  const menu = document.createElement('div');
  menu.className = 'menu';
  menu.innerHTML = `
    <button class="menu__close" data-menu-close aria-label="Закрыть">${ICONS.close}</button>
    <nav>
      <a href="catalog.html">Каталог</a>
      <a href="${H}#about">Обо мне</a>
      <a href="${H}#workshops">Мастер-классы</a>
      <a href="${H}#certificate">Сертификаты</a>
      <a href="${H}#faq">Покупателям</a>
    </nav>
    <div class="menu__foot">
      <a href="${CONTACTS.phoneHref}">${CONTACTS.phone}</a>
      <a href="mailto:${CONTACTS.email}">${CONTACTS.email}</a>
      ${socials()}
    </div>`;
  document.body.append(menu);
  const toggleMenu = (on) => { menu.classList.toggle('is-open', on); document.body.style.overflow = on ? 'hidden' : ''; };
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-menu-open]')) toggleMenu(true);
    if (e.target.closest('[data-menu-close]') || e.target.closest('.menu nav a')) toggleMenu(false);
  });

  /* ——— кнопка «наверх» с прогрессом прокрутки по контуру ——— */
  const top = document.createElement('button');
  top.className = 'to-top';
  top.setAttribute('aria-label', 'Наверх');
  top.innerHTML = `
    <svg class="to-top__ring" viewBox="0 0 60 60"><circle cx="30" cy="30" r="27"/><circle class="to-top__bar" cx="30" cy="30" r="27"/></svg>
    <svg class="to-top__arr" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>`;
  document.body.append(top);
  const bar = top.querySelector('.to-top__bar');
  const LEN = 2 * Math.PI * 27;
  bar.style.strokeDasharray = LEN;
  top.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(scrollY / max, 1) : 0;
    bar.style.strokeDashoffset = LEN * (1 - p);
    top.classList.toggle('is-on', scrollY > innerHeight * 0.6);
    if (home) header.classList.toggle('is-solid', scrollY > 30);
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* ——— футер ——— */
  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.innerHTML = `
    <div class="wrap">
      <div class="footer__top">
        <div class="footer__brand">
          <a class="logo logo--light" href="index.html"><img src="assets/img/logo-okutano.png" alt="Окутано — интерьерная керамика" width="216" height="170"></a>
          <p>Мастерская интерьерной керамики. Вазы, кашпо и горшки ручной работы — и мастер-классы, где вы сделаете свои.</p>
          ${socials()}
        </div>
        <div>
          <h5>Каталог</h5>
          <ul>
            <li><a href="catalog.html#Вазы">Вазы</a></li>
            <li><a href="catalog.html#Кашпо">Кашпо</a></li>
            <li><a href="catalog.html#Подарочные сертификаты">Сертификаты</a></li>
            <li><a href="catalog.html">Все изделия</a></li>
          </ul>
        </div>
        <div>
          <h5>Меню</h5>
          <ul>
            <li><a href="${H}#about">Обо мне</a></li>
            <li><a href="${H}#workshops">Мастер-классы</a></li>
            <li><a href="${H}#faq">Доставка и оплата</a></li>
            <li><a href="politika.html">Политика конфиденциальности</a></li>
          </ul>
        </div>
        <div class="footer__contact">
          <h5>Связаться</h5>
          <a href="${CONTACTS.phoneHref}">${CONTACTS.phone}</a>
          <a href="mailto:${CONTACTS.email}">${CONTACTS.email}</a>
        </div>
      </div>
      <div class="footer__big" aria-hidden="true">ОКУТАНО</div>
      <div class="footer__bottom">
        <span>© ${new Date().getFullYear()} Завьялова Кристина Игоревна · ИНН 220422465490</span>
        <span>*Instagram принадлежит компании Meta Platforms Inc., признанной экстремистской организацией и запрещённой на территории РФ.</span>
        <a href="https://t.me/fvdsgn" target="_blank" rel="noopener">Разработка сайта</a>
      </div>
    </div>`;
  document.body.append(footer);

  /* ——— тост ——— */
  const toast = document.createElement('div');
  toast.className = 'toast';
  document.body.append(toast);
  let tt;
  window.showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(tt);
    tt = setTimeout(() => toast.classList.remove('is-on'), 4200);
  };

  /* ——— cookie ——— */
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };
  if (!store.get('ok-cookie', false)) {
    const c = document.createElement('div');
    c.className = 'cookie';
    c.innerHTML = '<span>Сайт использует cookie 🍪, чтобы всё работало как надо</span><button class="btn btn--sm">Ок</button>';
    document.body.append(c);
    setTimeout(() => c.classList.add('is-on'), 1800);
    c.querySelector('button').onclick = () => { store.set('ok-cookie', true); c.classList.remove('is-on'); };
  }

  /* ——— корзина ——— */
  const rub = (n) => new Intl.NumberFormat('ru-RU').format(n) + ' ₽';
  window.rub = rub;
  let cart = store.get('ok-cart', []);
  const drawer = document.createElement('div');
  drawer.className = 'drawer';
  drawer.innerHTML = `
    <div class="drawer__bg" data-cart-close></div>
    <aside class="drawer__panel" role="dialog" aria-label="Корзина">
      <div class="drawer__head"><h3>Корзина</h3><button class="icon-btn" data-cart-close aria-label="Закрыть">${ICONS.close}</button></div>
      <div class="drawer__body"></div>
      <div class="drawer__foot"></div>
    </aside>`;
  document.body.append(drawer);
  const body = drawer.querySelector('.drawer__body');
  const foot = drawer.querySelector('.drawer__foot');
  const counter = header.querySelector('.cart-count');

  const saveCart = () => { store.set('ok-cart', cart); renderCart(); };
  const total = () => cart.reduce((s, i) => s + i.price * i.qty, 0);

  function renderCart() {
    const count = cart.reduce((s, i) => s + i.qty, 0);
    counter.textContent = count;
    counter.classList.toggle('has', count > 0);
    if (!cart.length) {
      body.innerHTML = `<div class="empty-cart"><svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M24 14h32c0 8-6 10-6 18 0 6 12 12 12 26 0 6-6 10-22 10S18 64 18 58c0-14 12-20 12-26 0-8-6-10-6-18Z"/><path d="M24 14h32"/></svg>Пока пусто — загляните в каталог,<br>там много красивого</div>`;
      foot.innerHTML = `<a class="btn" href="catalog.html">Перейти в каталог ${ICONS.arrow}</a>`;
      return;
    }
    body.innerHTML = cart.map((i) => `
      <div class="line">
        <img src="${i.img}" alt="">
        <div>
          <h6>${i.title}</h6>
          <small>${i.meta || ''}</small>
          <div class="qty"><button data-q="-1" data-id="${i.key}" aria-label="Меньше">−</button><span>${i.qty}</span><button data-q="1" data-id="${i.key}" aria-label="Больше">+</button></div>
        </div>
        <div style="text-align:right"><b>${i.price ? rub(i.price * i.qty) : 'по запросу'}</b><br><button class="line__del" data-del="${i.key}">убрать</button></div>
      </div>`).join('');
    foot.innerHTML = `
      <div class="total"><span>Итого</span><b>${rub(total())}</b></div>
      <form class="form" id="orderForm">
        <div class="form__row">
          <div class="field"><input name="name" placeholder=" " required><label>Ваше имя</label></div>
          <div class="field"><input name="phone" type="tel" placeholder=" " required><label>Телефон</label></div>
        </div>
        <div class="field"><input name="tg" placeholder=" "><label>Ваш @ в Telegram</label></div>
        <div class="field"><input name="comment" placeholder=" "><label>Город и комментарий</label></div>
        <div class="send">
          <button class="btn" type="submit" data-via="tg">В Telegram</button>
          <button class="btn btn--ghost" type="submit" data-via="mail">На почту</button>
        </div>
        <p class="form__note">Отправляя заказ, вы соглашаетесь с <a href="politika.html">политикой конфиденциальности</a>. Мы свяжемся с вами, подтвердим наличие и рассчитаем доставку.</p>
      </form>`;
  }

  window.addToCart = (item) => {
    const ex = cart.find((i) => i.key === item.key);
    if (ex) {
      if (item.max != null && ex.qty >= item.max) { showToast('Это изделие в единственном экземпляре'); return; }
      ex.qty++;
    } else cart.push({ ...item, qty: 1 });
    saveCart();
    counter.classList.remove('bump'); void counter.offsetWidth; counter.classList.add('bump');
    showToast(`«${item.title}» в корзине`);
  };
  const openCart = (on) => { drawer.classList.toggle('is-open', on); document.body.style.overflow = on ? 'hidden' : ''; };
  window.openCart = openCart;

  drawer.addEventListener('click', (e) => {
    const q = e.target.closest('[data-q]');
    if (q) {
      const it = cart.find((i) => i.key === q.dataset.id);
      const n = it.qty + +q.dataset.q;
      if (it.max != null && n > it.max) return showToast('Это изделие в единственном экземпляре');
      it.qty = n;
      if (it.qty < 1) cart = cart.filter((i) => i !== it);
      saveCart();
    }
    const d = e.target.closest('[data-del]');
    if (d) { cart = cart.filter((i) => i.key !== d.dataset.del); saveCart(); }
  });

  let via = 'tg';
  drawer.addEventListener('click', (e) => { const b = e.target.closest('[data-via]'); if (b) via = b.dataset.via; });
  drawer.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const lines = cart.map((i, n) => `${n + 1}. ${i.title}${i.meta ? ' (' + i.meta + ')' : ''} × ${i.qty} — ${i.price ? rub(i.price * i.qty) : 'по запросу'}`);
    const text = [
      'Здравствуйте! Хочу оформить заказ на сайте Окутано:',
      ...lines,
      `Итого: ${rub(total())}`,
      '',
      `Имя: ${f.get('name')}`,
      `Телефон: ${f.get('phone')}`,
      f.get('tg') ? `Telegram: ${f.get('tg')}` : '',
      f.get('comment') ? `Комментарий: ${f.get('comment')}` : ''
    ].filter((s) => s !== null).join('\n');
    sendMessage(text, via, 'Заказ с сайта');
  });

  /* отправка: Telegram (текст копируется) или почта */
  window.sendMessage = async (text, how, subject) => {
    if (how === 'mail') {
      location.href = `mailto:${CONTACTS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
      return;
    }
    try { await navigator.clipboard.writeText(text); showToast('Текст заявки скопирован — вставьте его в чат Telegram'); }
    catch { showToast('Откроется Telegram — напишите нам, и мы всё оформим'); }
    setTimeout(() => window.open(CONTACTS.tg, '_blank'), 600);
  };

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-cart-open]')) openCart(true);
    if (e.target.closest('[data-cart-close]')) openCart(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { openCart(false); toggleMenu(false); document.querySelectorAll('.modal.is-open').forEach((m) => m.dispatchEvent(new Event('close'))); }
  });
  renderCart();

  /* ——— модалки ——— */
  window.openModal = (el) => {
    el.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    const close = () => { el.classList.remove('is-open'); document.body.style.overflow = ''; };
    el.addEventListener('close', close, { once: true });
    el.querySelectorAll('[data-modal-close]').forEach((b) => (b.onclick = close));
    return close;
  };

  /* ——— появление при скролле ——— */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  window.observeReveal = (root = document) => root.querySelectorAll('.rv,.rv-img').forEach((el) => io.observe(el));
  observeReveal();

  /* ——— этапы: свечение бежит по линии от кружка к кружку ——— */
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  document.querySelectorAll('.steps').forEach((st) => {
    const ns = [...st.querySelectorAll('.step__n')];
    const fill = document.createElement('div');
    const spark = document.createElement('div');
    fill.className = 'steps__fill';
    spark.className = 'steps__spark';
    st.append(fill, spark);
    let visible = false;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.35 }).observe(st);
    const points = () => {
      const r = st.getBoundingClientRect();
      return ns.map((n) => { const b = n.getBoundingClientRect(); return { x: b.left + b.width / 2 - r.left, y: b.top + b.height / 2 - r.top }; });
    };
    const EASE = 'cubic-bezier(.5,0,.3,1)';
    (async function loop() {
      for (;;) {
        while (!visible) await wait(250);
        const P = points();
        const last = P[P.length - 1];
        const vert = Math.abs(last.x - P[0].x) < 4;
        const total = vert ? last.y - P[0].y : last.x - P[0].x;
        Object.assign(fill.style, vert
          ? { left: P[0].x - 1 + 'px', top: P[0].y + 'px', width: '2px', height: total + 'px', transformOrigin: 'top', transform: 'scaleY(0)' }
          : { left: P[0].x + 'px', top: P[0].y - 1 + 'px', width: total + 'px', height: '2px', transformOrigin: 'left', transform: 'scaleX(0)' });
        fill.style.opacity = 1;
        const sc = (v) => (vert ? `scaleY(${v})` : `scaleX(${v})`);
        const at = (p) => `translate(${p.x}px,${p.y}px)`;
        spark.style.transform = at(P[0]);
        ns.forEach((n) => n.classList.remove('on'));
        for (let i = 0; i < ns.length; i++) {
          ns[i].classList.add('on');
          await wait(350);
          if (i === ns.length - 1) break;
          const from = ((vert ? P[i].y : P[i].x) - (vert ? P[0].y : P[0].x)) / total;
          const to = ((vert ? P[i + 1].y : P[i + 1].x) - (vert ? P[0].y : P[0].x)) / total;
          spark.classList.add('is-on');
          const d = 750;
          fill.animate([{ transform: sc(from) }, { transform: sc(to) }], { duration: d, easing: EASE, fill: 'forwards' });
          await spark.animate([{ transform: at(P[i]) }, { transform: at(P[i + 1]) }], { duration: d, easing: EASE, fill: 'forwards' }).finished;
          spark.classList.remove('is-on');
        }
        await wait(1100);
        await fill.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, fill: 'forwards' }).finished;
        ns.forEach((n) => n.classList.remove('on'));
        fill.getAnimations().forEach((a) => a.cancel());
        fill.style.opacity = 0;
        await wait(400);
      }
    })();
  });

  /* ——— цифры плавно набегают ——— */
  const countIO = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    countIO.unobserve(e.target);
    const el = e.target, to = +el.dataset.countTo, dur = 1600, t0 = performance.now();
    const step = (t) => {
      const k = Math.min((t - t0) / dur, 1), ease = 1 - Math.pow(1 - k, 4);
      el.textContent = Math.round(to * ease);
      el.style.opacity = 0.35 + 0.65 * ease;
      if (k < 1) requestAnimationFrame(step);
    };
    el.textContent = 0;
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  document.querySelectorAll('[data-count-to]').forEach((el) => countIO.observe(el));

  /* ——— сменяющиеся слова (Ozon → СДЭК → Почта России) ——— */
  document.querySelectorAll('.flip').forEach((el) => {
    const words = el.dataset.words.split('|');
    let i = 0;
    setInterval(() => {
      const old = el.querySelector('.flip__w');
      i = (i + 1) % words.length;
      const w = document.createElement('span');
      w.className = 'flip__w is-enter';
      w.textContent = words[i];
      el.append(w);
      old.classList.add('is-leave');
      requestAnimationFrame(() => requestAnimationFrame(() => w.classList.remove('is-enter')));
      setTimeout(() => old.remove(), 800);
    }, 2600);
  });

  /* ——— прелоадер ——— */
  const pre = document.querySelector('.preloader');
  if (pre) {
    const t0 = performance.now();
    let fired = false;
    const done = () => {
      if (fired) return;
      fired = true;
      const left = Math.max(0, 900 - (performance.now() - t0));
      setTimeout(() => { pre.classList.add('is-done'); setTimeout(() => pre.remove(), 900); }, left);
    };
    if (document.readyState === 'complete') done(); else addEventListener('load', done, { once: true });
    setTimeout(done, 3500);
  }

  /* ——— параллакс и бегущие ленты ——— */
  const par = [...document.querySelectorAll('[data-parallax]')];
  const strips = [...document.querySelectorAll('[data-strip]')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && (par.length || strips.length)) {
    const tick = () => {
      const vh = innerHeight;
      par.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const p = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.transform = `translate3d(0,${p * -(+el.dataset.parallax || 60)}px,0)`;
      });
      strips.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const p = (vh - r.top) / (vh + r.height);
        const dir = el.dataset.strip === 'rev' ? 1 : -1;
        const span = el.scrollWidth - el.parentElement.clientWidth;
        el.style.transform = `translate3d(${dir < 0 ? -p * span : -(1 - p) * span}px,0,0)`;
      });
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
})();
