/* =====================================================================
   AEON CEREALS — site engine
   Header/footer injection, preloader, smooth scroll, scroll reveals,
   editorial chronicle, business tabs, hero video, voice dock.
   ===================================================================== */
(function () {
  'use strict';

  const SHOP = 'https://4knatural.com/products';
  const PRODUCTS = [
    { name: 'Dhoop & Agarbatti', slug: 'dhoop-agarbatti' },
    { name: 'Dry Fruits', slug: 'dry-fruits' },
    { name: 'Wellness & Supplements', slug: 'wellness-supplements' },
    { name: 'Mukhwas', slug: 'mukhwas' },
    { name: 'Oils', slug: 'oils' },
    { name: 'Ghee', slug: 'ghee' },
    { name: 'Pulses & Rice', slug: 'pulses-rice' },
    { name: 'Snacks', slug: 'snacks', soon: true },
    { name: 'Spices', slug: 'spices' },
    { name: 'Tea and Herbal Tea', slug: 'tea-herbal' },
    { name: 'Organic Products', slug: 'organic-products' }
  ];
  window.AEON_PRODUCTS = PRODUCTS;
  window.AEON_SHOP = SHOP;

  const ABOUT_COMPANY = [
    { name: 'Our History', href: 'history.html', tag: 'Since 1995' },
    { name: 'Founder-Chairman', href: 'founder.html', tag: 'Leadership' },
    { name: 'Chairman & Managing Director', href: 'chairman.html', tag: 'Leadership' },
    { name: 'Board of Directors', href: 'board.html', tag: 'Governance' },
    { name: 'Board Committees', href: 'committees.html', tag: 'Governance' }
  ];
  const ABOUT_RD = [
    { name: 'Aeon Research & Technology Development', href: 'aeon-research-technology-development.html', desc: 'Food-safety science, testing and process technology' },
    { name: 'Innovation', href: 'innovation.html', desc: 'Clean-label products, packaging and digital' }
  ];
  const ABOUT_IMPACT = [
    { name: 'Aeon Research Foundation', href: 'aeon-research-foundation.html', desc: 'Rural development, education, health, women&rsquo;s empowerment and sports' }
  ];
  const ABOUT = [...ABOUT_COMPANY, ...ABOUT_RD, ...ABOUT_IMPACT];
  const BRAND_NAME = 'Aeon Cereals Limited';

  /* Paste the Foundation's payment page here (Razorpay, PayU, bank page, etc.).
     While it is empty, every Donate button opens an email to the Foundation. */
  const DONATION_URL = '';

  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const extIcon = '<svg class="ext" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  const chevRight = '<svg class="chev-r" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 6 6 6-6 6"/></svg>';
  const chev = '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>';

  /* Gold flame-and-grain mark, in the spirit of a corporate seal */
  const logo = `
    <svg class="brand__mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#E09A2E"/>
      <path d="M32 12c0 9-12 12-12 22a12 12 0 0 0 24 0c0-6-4-9-6-13-1 5-3 6-3 9 0-7-3-13-3-18Z" fill="#fff"/>
      <path d="M44 40c4-1 8-4 9-9-4 1-7 3-9 9Z" fill="#fff" opacity=".85"/>
    </svg>`;

  /* ---------- Header ---------- */
  function buildHeader() {
    const cur = h => page === h ? ' class="is-current" aria-current="page"' : '';
    const aboutMenu = `
                <div class="about__company">
                  <div class="dropdown__head">The Company</div>
                  ${ABOUT_COMPANY.map(a => `<a href="${a.href}"${cur(a.href)}><span>${a.name}</span></a>`).join('')}
                </div>
                <div class="about__rdcol">
                  <div class="dropdown__head">Research &amp; Development</div>
                  ${ABOUT_RD.map(a => `<a class="about__rd${page === a.href ? ' is-current' : ''}" href="${a.href}"><b>${a.name}</b><span>${a.desc}</span></a>`).join('')}
                </div>
                <div class="about__impact">
                  <div class="dropdown__head">Our Impact</div>
                  ${ABOUT_IMPACT.map(a => `<a class="about__card" href="${a.href}"><b>${a.name}</b><span>${a.desc}</span><small>Explore the Foundation &rarr;</small></a>`).join('')}
                </div>`;
    const prodLinks = PRODUCTS.map(p => `<a href="${SHOP}?category=${p.slug}" target="_blank" rel="noopener"><span>${p.name}</span>${p.soon ? '<small>Soon</small>' : extIcon}</a>`).join('');

    const isAbout = ABOUT.some(a => a.href === page);
    const isBusiness = page === 'products.html';
    const isInvestors = page === 'financials.html';
    const act = h => page === h ? ' class="is-active"' : '';

    document.body.insertAdjacentHTML('afterbegin', `
    <div class="topbar" id="topbar">
      <div class="container--wide">
        <div class="topbar__stats">
          <span>FSSAI <b>13322001000902</b></span>
          <span>CIN <b>U74899DL1995PLC072664</b></span>
          <span>ISO <b>9001:2015 &amp; 22000</b></span>
        </div>
      </div>
    </div>
    <header class="header" id="header">
      <div class="container--wide">
        <a class="brand" href="index.html" aria-label="Aeon Cereals Limited home">${logo}<span class="brand__name">${BRAND_NAME}</span></a>
        <nav aria-label="Primary">
          <ul class="nav">
            <li class="has-drop${isAbout ? ' is-active' : ''}"><button type="button" aria-haspopup="true">About ${chev}</button>
              <div class="dropdown dropdown--about">${aboutMenu}</div></li>
            <li class="has-drop${isBusiness ? ' is-active' : ''}"><button type="button" aria-haspopup="true">Business ${chev}</button>
              <div class="dropdown dropdown--mega">
                <div class="mega__sectors">
                  <div class="dropdown__head">Our businesses</div>
                  <span class="mega__sector is-current">FMCG ${chevRight}</span>
                </div>
                <div class="mega__brand">
                  <div class="dropdown__head">FMCG &middot; Brands</div>
                  <a class="mega__brandcard" href="products.html">
                    <b>4K Natural</b>
                    <span>Dry fruits, spices, pulses, oils, ghee, teas and certified organic staples.</span>
                    <small>View the brand &rarr;</small>
                  </a>
                </div>
                <div class="mega__products">
                  <div class="dropdown__head">4K Natural products &middot; opens the store</div>
                  <div class="mega__grid">${prodLinks}</div>
                </div>
              </div></li>
            <li class="has-drop${isInvestors ? ' is-active' : ''}"><button type="button" aria-haspopup="true">Investors ${chev}</button>
              <div class="dropdown"><a href="financials.html"><span>Financials</span><small>Reports</small></a></div></li>
            <li${act('news.html')}><a href="news.html">News &amp; Media</a></li>
            <li${act('careers.html')}><a href="careers.html">Careers</a></li>
            <li class="nav__cta${page === 'distributor.html' ? ' is-active' : ''}"><a href="distributor.html">Become a Distributor</a></li>
          </ul>
        </nav>
        <div class="header__cta">
          <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
        </div>
      </div>
    </header>
    <div class="mobile-menu" id="mobileMenu">
      <ul>
        <li><button type="button">About <span>+</span></button><div class="sub">
          <p class="sub__label">The Company</p>
          ${ABOUT_COMPANY.map(a => `<a class="sub__indent" href="${a.href}">${a.name}</a>`).join('')}
          <p class="sub__label">Research &amp; Development</p>
          ${ABOUT_RD.map(a => `<a class="sub__indent" href="${a.href}">${a.name}</a>`).join('')}
          <p class="sub__label">Our Impact</p>
          ${ABOUT_IMPACT.map(a => `<a class="sub__indent" href="${a.href}">${a.name}</a>`).join('')}
        </div></li>
        <li><button type="button">Business <span>+</span></button><div class="sub">
          <p class="sub__label">FMCG</p>
          <a href="products.html"><strong>4K Natural</strong><small>Brand</small></a>
          ${PRODUCTS.map(p => `<a class="sub__indent" href="${SHOP}?category=${p.slug}" target="_blank" rel="noopener">${p.name}${p.soon ? '<small>Soon</small>' : '<small>&#8599;</small>'}</a>`).join('')}
        </div></li>
        <li><button type="button">Investors <span>+</span></button><div class="sub"><a href="financials.html">Financials</a></div></li>
        <li><a href="news.html">News &amp; Media</a></li>
        <li><a href="careers.html">Careers</a></li>
        <li><a href="distributor.html">Become a Distributor</a></li>
      </ul>
      <p class="mobile-menu__foot"><a href="offices.html">Registered Office</a> &middot; B-5/254&ndash;255, IInd Floor, Sector-7, Rohini, New Delhi &ndash; 110085</p>
    </div>`);
  }

  /* ---------- Footer ---------- */
  function buildFooter() {
    document.body.insertAdjacentHTML('beforeend', `
    <footer class="footer">
      <div class="container">
        <div class="footer__grid">
          <div>
            <a class="brand" href="index.html">${logo}<span class="brand__name">${BRAND_NAME}</span></a>
            <p class="footer__tag">Nature is Life &middot; Est. 1995</p>
            <p>CIN: U74899DL1995PLC072664<br>FSSAI: 13322001000902</p>
          </div>
          <div><h4>About</h4><ul>${ABOUT_COMPANY.map(a => `<li><a href="${a.href}">${a.name}</a></li>`).join('')}</ul>
            <h4 class="footer__subhead">R&amp;D and Impact</h4><ul>${[...ABOUT_RD, ...ABOUT_IMPACT].map(a => `<li><a href="${a.href}">${a.name}</a></li>`).join('')}</ul></div>
          <div><h4>Company</h4><ul>
            <li><a href="products.html">Business &middot; 4K Natural</a></li>
            <li><a href="financials.html">Investors &middot; Financials</a></li>
            <li><a href="news.html">News &amp; Media</a></li>
            <li><a href="careers.html">Careers</a></li>
            <li><a href="distributor.html">Become a Distributor</a></li>
          </ul></div>
          <div><h4>Registered Office</h4><ul>
            <li><a href="offices.html">B-5/254&ndash;255, IInd Floor,<br>Sector-7, Rohini,<br>New Delhi &ndash; 110085</a></li>
            <li><a href="mailto:info@aeoncereals.com">info@aeoncereals.com</a></li>
            <li><a href="tel:+919560969531">+91 95609 69531</a></li>
            <li><a class="footer__more" href="offices.html">View office &amp; map &rarr;</a></li>
          </ul></div>
        </div>
        <div class="footer__bottom">
          <span>&copy; ${new Date().getFullYear()} Aeon Cereals Limited. All rights reserved.</span>
          <span>Registrar of Companies, Delhi &middot; Public Limited Company</span>
        </div>
      </div>
    </footer>
    <div class="voice-dock" id="voiceDock" role="group" aria-label="Voice controls">
      <button class="voice-btn" id="btnSpeak" aria-label="Listen to this page" title="Listen to this page">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14"/></svg>
      </button>
      <button class="voice-btn" id="btnMic" aria-label="Voice command" title="Say: open products, go to history, read page">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8"/></svg>
      </button>
      <div class="voice-bars"><i></i><i></i><i></i><i></i></div>
      <span class="voice-dock__label" id="voiceLabel"></span>
    </div>
    <div class="voice-tip" id="voiceTip"></div>
    <div class="modal" id="modal" aria-hidden="true"><div class="modal__box"><button class="modal__close" id="modalClose" aria-label="Close">&times;</button><div id="modalContent"></div></div></div>
    <div class="cursor" id="cursor"><div class="cursor__ring"></div><div class="cursor__dot"></div></div>`);
  }

  function buildPreloader() {
    if (sessionStorage.getItem('aeon-loaded')) return null;
    const el = document.createElement('div');
    el.className = 'preloader';
    el.innerHTML = `<div class="preloader__logo"><span>${BRAND_NAME}</span></div><div class="preloader__bar"><i></i></div><div class="preloader__count">000</div>`;
    document.body.appendChild(el);
    const curtain = document.createElement('div');
    curtain.className = 'curtain';
    document.body.appendChild(curtain);
    return { el, curtain };
  }

  /* ---------- Init ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    buildHeader();
    buildFooter();
    if (DONATION_URL) document.querySelectorAll('[data-donate]').forEach(a => { a.href = DONATION_URL; a.target = '_blank'; a.rel = 'noopener'; });
    const pre = buildPreloader();
    const hasGSAP = typeof gsap !== 'undefined';
    if (hasGSAP && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

    initHeader();
    initMobileMenu();
    initCursor();
    initAccordion();
    initModal();
    initVoice();
    initHeroVideo();
    initBizTabs();

    const start = () => {
      initSmoothScroll();
      initReveals();
      initCounters();
      initParallax();
      initTimeline();
      initStatements();
      initFlow();
      initHScroll();
      initTilt();
      initStory();
      initProductTabs();
      initHeroIntro();
      document.dispatchEvent(new CustomEvent('aeon:ready'));
    };

    if (pre && hasGSAP) {
      let done = false;
      const finish = () => { pre.el.remove(); pre.curtain.remove(); sessionStorage.setItem('aeon-loaded', '1'); };
      const guard = setTimeout(() => { if (!done) { done = true; tl.kill(); finish(); start(); } }, 4500);
      const tl = gsap.timeline({ onComplete: () => { clearTimeout(guard); finish(); } });
      const count = { v: 0 };
      tl.to('.preloader__logo span', { y: 0, duration: .9, ease: 'expo.out' })
        .to(count, {
          v: 100, duration: 1.3, ease: 'power2.inOut', onUpdate: () => {
            pre.el.querySelector('.preloader__count').textContent = String(Math.round(count.v)).padStart(3, '0');
            pre.el.querySelector('.preloader__bar i').style.width = count.v + '%';
          }
        }, '<')
        .to('.preloader__logo span', { y: '-110%', duration: .55, ease: 'expo.in' }, '+=.1')
        .to(pre.curtain, { scaleY: 1, duration: .55, ease: 'expo.inOut' }, '<.1')
        .set(pre.el, { autoAlpha: 0 })
        .add(() => { if (!done) { done = true; start(); } })
        .to(pre.curtain, { scaleY: 0, transformOrigin: 'bottom', duration: .75, ease: 'expo.inOut' });
    } else {
      if (pre) { pre.el.remove(); pre.curtain.remove(); }
      start();
    }
  });

  /* ---------- Header behaviour ---------- */
  function initHeader() {
    const header = document.getElementById('header');
    const topbar = document.getElementById('topbar');
    if (document.body.dataset.header === 'light') header.classList.add('is-light');
    const apply = y => {
      const on = y > 40;
      header.classList.toggle('is-scrolled', on);
      topbar.classList.toggle('is-solid', on);
    };
    apply(window.scrollY);
    window.addEventListener('scroll', () => apply(window.scrollY), { passive: true });
    window.__aeonHeaderScroll = apply;

    document.querySelectorAll('.nav .has-drop > button').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const li = btn.parentElement;
        const open = li.classList.contains('is-open');
        document.querySelectorAll('.nav .has-drop').forEach(l => l.classList.remove('is-open'));
        if (!open) li.classList.add('is-open');
      });
    });
    document.addEventListener('click', () => document.querySelectorAll('.nav .has-drop').forEach(l => l.classList.remove('is-open')));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.nav .has-drop').forEach(l => l.classList.remove('is-open')); });
  }

  function initMobileMenu() {
    const burger = document.getElementById('burger');
    const menu = document.getElementById('mobileMenu');
    burger.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
      document.getElementById('header').classList.toggle('is-scrolled', open || window.scrollY > 40);
      if (window.lenis) open ? window.lenis.stop() : window.lenis.start();
    });
    menu.querySelectorAll('li > button').forEach(b => b.addEventListener('click', () => {
      b.parentElement.classList.toggle('is-open');
      b.querySelector('span').textContent = b.parentElement.classList.contains('is-open') ? '–' : '+';
    }));
  }

  /* ---------- Hero video ---------- */
  function initHeroVideo() {
    const v = document.querySelector('.hero__media video');
    if (!v) return;
    v.muted = true; v.loop = true; v.playsInline = true;
    const tryPlay = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
    tryPlay();
    // Mobile browsers may refuse autoplay until the page is loaded or touched
    ['loadeddata', 'canplay'].forEach(ev => v.addEventListener(ev, tryPlay));
    ['click', 'touchstart', 'scroll'].forEach(ev => document.addEventListener(ev, tryPlay, { once: true, passive: true }));
    // Pause when the hero leaves the viewport so it costs nothing further down the page
    new IntersectionObserver(en => { en[0].isIntersecting ? tryPlay() : v.pause(); }, { threshold: .05 })
      .observe(v.closest('.hero'));

    const mute = document.getElementById('heroMute');
    if (!mute) return;
    const iconOff = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="m17 9 4 6M21 9l-4 6"/></svg>';
    const iconOn = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14"/></svg>';
    mute.innerHTML = iconOff;
    mute.addEventListener('click', () => {
      v.muted = !v.muted;
      mute.innerHTML = v.muted ? iconOff : iconOn;
      mute.setAttribute('aria-label', v.muted ? 'Unmute video' : 'Mute video');
      if (!v.muted) tryPlay();
    });
  }

  /* ---------- Business tabs ---------- */
  function initBizTabs() {
    const biz = document.querySelector('.biz');
    if (!biz) return;
    const buttons = [...biz.querySelectorAll('.biz__list button')];
    const imgs = [...biz.querySelectorAll('.biz__bg img')];
    const copy = biz.querySelector('.biz__copy');
    let idx = 0, timer = null;

    const show = i => {
      idx = i;
      buttons.forEach((b, k) => b.parentElement.classList.toggle('is-active', k === i));
      imgs.forEach((im, k) => im.classList.toggle('is-active', k === i));
      const d = buttons[i].dataset;
      copy.innerHTML = `<span class="eyebrow">Our businesses</span><h3>${d.title}</h3><p>${d.text}</p>` +
        (d.link ? `<a class="link-arrow mt-2" href="${d.link}"${d.link.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>Explore <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>` : '');
      if (typeof gsap !== 'undefined') gsap.fromTo(copy.children, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .07, ease: 'expo.out' });
    };
    const cycle = () => { timer = setInterval(() => show((idx + 1) % buttons.length), 6000); };
    const reset = () => { clearInterval(timer); cycle(); };

    buttons.forEach((b, i) => b.addEventListener('click', () => { show(i); reset(); }));
    show(0); cycle();
    biz.addEventListener('mouseenter', () => clearInterval(timer));
    biz.addEventListener('mouseleave', cycle);
  }

  /* ---------- Smooth scroll ---------- */
  function initSmoothScroll() {
    if (typeof Lenis === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
    window.lenis = lenis;
    lenis.on('scroll', e => { if (window.__aeonHeaderScroll) window.__aeonHeaderScroll(e.scroll); });
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
    document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -90 }); }
    }));
  }

  /* ---------- Scroll reveals ---------- */
  function initReveals() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      document.documentElement.classList.add('no-js');
      return;
    }
    const map = {
      left: { x: -110, opacity: 0 },
      right: { x: 110, opacity: 0 },
      up: { y: 64, opacity: 0 },
      down: { y: -64, opacity: 0 },
      scale: { scale: .9, opacity: 0 },
      fade: { opacity: 0 },
      flip: { rotateX: -26, y: 40, opacity: 0, transformPerspective: 900 }
    };
    document.querySelectorAll('[data-reveal]').forEach(el => {
      const from = map[el.dataset.reveal] || map.up;
      gsap.fromTo(el, { ...from }, {
        x: 0, y: 0, opacity: 1, scale: 1, rotateX: 0,
        duration: 1.25, delay: parseFloat(el.dataset.delay || 0), ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' }
      });
    });
    document.querySelectorAll('[data-stagger]').forEach(group => {
      const from = map[group.dataset.stagger] || map.up;
      gsap.fromTo(group.children, { ...from }, {
        x: 0, y: 0, opacity: 1, scale: 1, rotateX: 0,
        duration: 1.1, ease: 'expo.out', stagger: .11,
        scrollTrigger: { trigger: group, start: 'top 86%', toggleActions: 'play none none reverse' }
      });
    });
    document.querySelectorAll('.frame[data-clip]').forEach(fr => {
      const clips = { left: 'inset(0 100% 0 0)', right: 'inset(0 0 0 100%)', up: 'inset(100% 0 0 0)', down: 'inset(0 0 100% 0)' };
      gsap.fromTo(fr, { clipPath: clips[fr.dataset.clip] || clips.left }, {
        clipPath: 'inset(0 0% 0 0)', duration: 1.4, ease: 'expo.inOut',
        scrollTrigger: { trigger: fr, start: 'top 86%' }
      });
      const img = fr.querySelector('img');
      if (img) gsap.fromTo(img, { scale: 1.28 }, { scale: 1.01, duration: 1.7, ease: 'expo.out', scrollTrigger: { trigger: fr, start: 'top 86%' } });
    });
    document.querySelectorAll('[data-split]').forEach(h => {
      const words = h.textContent.trim().split(/\s+/);
      h.setAttribute('aria-label', words.join(' '));
      h.innerHTML = words.map(w => `<span class="w" style="display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.1em"><span style="display:inline-block">${w}</span></span>`).join(' ');
      gsap.fromTo(h.querySelectorAll('.w > span'), { y: '110%' }, {
        y: 0, duration: 1.1, ease: 'expo.out', stagger: .045,
        scrollTrigger: { trigger: h, start: 'top 88%' }
      });
    });
    document.querySelectorAll('.rule').forEach(r => {
      gsap.fromTo(r, { scaleX: 0, transformOrigin: 'left' }, { scaleX: 1, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: r, start: 'top 92%' } });
    });
    ScrollTrigger.refresh();
  }

  /* ---------- Hero intro ---------- */
  function initHeroIntro() {
    const h1 = document.querySelector('.hero h1');
    if (!h1 || typeof gsap === 'undefined') return;
    const words = h1.textContent.trim().split(/\s+/);
    h1.setAttribute('aria-label', words.join(' '));
    h1.innerHTML = words.map(w => `<span class="word"><span>${w}</span></span>`).join(' ');
    gsap.timeline({ delay: .15 })
      .to('.hero h1 .word span', { y: 0, duration: 1.3, ease: 'expo.out', stagger: .075 })
      .to('.hero__rule', { width: 108, duration: 1, ease: 'expo.out' }, '-=.75')
      .to('.hero .lead', { opacity: 1, y: 0, duration: .95, ease: 'expo.out' }, '-=.8')
      .fromTo('.hero__actions', { y: 18 }, { opacity: 1, y: 0, duration: .95, ease: 'expo.out' }, '-=.75');
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.to('.hero__content', { y: -90, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero__media', { scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    }
  }

  /* ---------- Parallax ---------- */
  function initParallax() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    document.querySelectorAll('.page-hero__img').forEach(img => {
      gsap.to(img, { yPercent: 14, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top top', end: 'bottom top', scrub: true } });
    });
    document.querySelectorAll('.page-hero .container').forEach(c => {
      gsap.to(c, { y: -60, opacity: 0, ease: 'none', scrollTrigger: { trigger: c.parentElement, start: '45% top', end: 'bottom top', scrub: true } });
    });
    document.querySelectorAll('[data-parallax]').forEach(el => {
      const amt = parseFloat(el.dataset.parallax) || 50;
      gsap.fromTo(el, { y: amt }, { y: -amt, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    document.querySelectorAll('.frame:not([data-clip]) img').forEach(img => {
      gsap.fromTo(img, { yPercent: -6, scale: 1.14 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }

  /* ---------- Editorial chronicle (history) ---------- */
  function initTimeline() {
    const story = document.querySelector('.chronicle');
    if (!story) return;

    const chapters = [...story.querySelectorAll('.chronicle__chapter')];
    const currentYear = story.querySelector('.chronicle__meter-year');
    const fill = story.querySelector('.chronicle__meter-fill');
    const setActive = chapter => {
      chapters.forEach(item => item.classList.toggle('is-active', item === chapter));
      if (currentYear) currentYear.textContent = chapter.dataset.year || '';
    };

    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (fill) fill.style.transform = 'scaleY(1)';
      return;
    }

    if (fill) {
      gsap.fromTo(fill, { scaleY: 0 }, {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: story, start: 'top 45%', end: 'bottom 60%', scrub: .55 }
      });
    }

    chapters.forEach((chapter, i) => {
      const visual = chapter.querySelector('.chronicle__visual');
      const image = chapter.querySelector('.chronicle__visual img');
      const year = chapter.querySelector('.chronicle__stamp time');
      const copy = chapter.querySelectorAll('.chronicle__copy > *');
      const even = i % 2 === 1;

      ScrollTrigger.create({
        trigger: chapter,
        start: 'top 56%',
        end: 'bottom 44%',
        onEnter: () => setActive(chapter),
        onEnterBack: () => setActive(chapter)
      });

      const sequence = gsap.timeline({
        scrollTrigger: { trigger: chapter, start: 'top 80%', once: true }
      });
      if (year) sequence.fromTo(year, { yPercent: 24, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, ease: 'power3.out' });
      if (visual) sequence.fromTo(visual,
        { y: 44, scale: .975, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out' }, '-=.72');
      if (image) sequence.fromTo(image,
        { scale: 1.12, xPercent: even ? 1.5 : -1.5 },
        { scale: 1.04, xPercent: 0, duration: 1.65, ease: 'power2.out' }, '-=1.08');
      if (copy.length) sequence.fromTo(copy,
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: .9, ease: 'power3.out', stagger: .08 }, '-=.82');

      if (image) gsap.fromTo(image, { yPercent: -3 }, {
        yPercent: 3, ease: 'none',
        scrollTrigger: { trigger: chapter, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
    ScrollTrigger.refresh();
  }

  /* ---------- Statement: words brighten as they scroll past ---------- */
  function initStatements() {
    const blocks = document.querySelectorAll('[data-highlight]');
    if (!blocks.length) return;
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') { blocks.forEach(b => b.classList.add('no-js')); return; }
    blocks.forEach(p => {
      const words = p.textContent.trim().split(/\s+/);
      p.setAttribute('aria-label', words.join(' '));
      p.innerHTML = words.map(w => `<span class="hw">${w}</span>`).join(' ');
      gsap.to(p.querySelectorAll('.hw'), {
        opacity: 1, ease: 'none', stagger: .1,
        scrollTrigger: { trigger: p, start: 'top 82%', end: 'bottom 48%', scrub: .5 }
      });
    });
  }

  /* ---------- Flow: process line draws and steps light up ---------- */
  function initFlow() {
    document.querySelectorAll('[data-flow]').forEach(flow => {
      const steps = [...flow.querySelectorAll('.flow__step')];
      flow.style.setProperty('--steps', steps.length);
      const line = flow.querySelector('.flow__line i');
      if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') { steps.forEach(s => s.classList.add('is-on')); return; }
      const vertical = () => window.matchMedia('(max-width: 768px)').matches;
      ScrollTrigger.create({
        trigger: flow, start: 'top 75%', end: 'bottom 55%', scrub: .4,
        onUpdate: self => {
          const p = self.progress;
          if (line) line.style.transform = vertical() ? `scaleY(${p})` : `scaleX(${p})`;
          steps.forEach((s, i) => s.classList.toggle('is-on', p >= (steps.length === 1 ? 0 : i / (steps.length - 1)) - .02));
        }
      });
      gsap.fromTo(steps, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: .1,
        scrollTrigger: { trigger: flow, start: 'top 85%', toggleActions: 'play none none reverse' }
      });
    });
  }

  /* ---------- Horizontal pinned gallery (desktop), swipe row (touch) ---------- */
  function initHScroll() {
    document.querySelectorAll('[data-hscroll]').forEach(sec => {
      const track = sec.querySelector('.hscroll__track');
      const bar = sec.querySelector('.hscroll__progress i');
      const desktop = window.matchMedia('(min-width: 1025px)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!track || !desktop || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') { sec.classList.add('is-native'); return; }
      const dist = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
      gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: sec, start: () => 'top ' + (document.getElementById('header').offsetHeight || 0) + 'px', end: () => '+=' + dist(), pin: true, scrub: .8, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: self => { if (bar) bar.style.transform = `scaleX(${self.progress})`; }
        }
      });
      gsap.fromTo(track.children, { x: 120, opacity: 0 }, {
        x: 0, opacity: 1, duration: 1.2, ease: 'expo.out', stagger: .08,
        scrollTrigger: { trigger: sec, start: 'top 75%' }
      });
    });
  }

  /* ---------- Story: sticky image follows the step in view ---------- */
  function initStory() {
    document.querySelectorAll('[data-story]').forEach(story => {
      const steps = [...story.querySelectorAll('.story__step')];
      const imgs = [...story.querySelectorAll('.story__media img')];
      const count = story.querySelector('.story__count span');
      const bar = story.querySelector('.story__bar i');
      const set = i => {
        steps.forEach((s, k) => s.classList.toggle('is-active', k === i));
        imgs.forEach((m, k) => m.classList.toggle('is-active', k === i));
        if (count) count.textContent = String(i + 1).padStart(2, '0');
        if (bar) bar.style.transform = `scaleX(${(i + 1) / steps.length})`;
      };
      set(0);
      if (typeof ScrollTrigger === 'undefined') return;
      steps.forEach((s, i) => ScrollTrigger.create({
        trigger: s, start: 'top 60%', end: 'bottom 60%',
        onToggle: self => { if (self.isActive) set(i); }
      }));
    });
  }

  /* ---------- Product research tabs ---------- */
  function initProductTabs() {
    document.querySelectorAll('[data-ptabs]').forEach(box => {
      const btns = [...box.querySelectorAll('.ptabs__list button')];
      const panels = [...box.querySelectorAll('.ptab')];
      const show = (i, animate) => {
        btns.forEach((b, k) => { b.classList.toggle('is-active', k === i); b.setAttribute('aria-selected', k === i); });
        panels.forEach((p, k) => { p.hidden = k !== i; });
        const p = panels[i];
        if (animate && typeof gsap !== 'undefined') {
          gsap.fromTo(p.querySelector('.ptab__img img'), { scale: 1.18, opacity: .3 }, { scale: 1, opacity: 1, duration: 1.1, ease: 'expo.out' });
          gsap.fromTo(p.querySelectorAll('.ptab__body > *'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: 'expo.out', stagger: .05 });
        }
        if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
      };
      btns.forEach((b, i) => b.addEventListener('click', () => show(i, true)));
      show(0, false);
    });
  }

  /* ---------- 3D tilt on hover ---------- */
  function initTilt() {
    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches || typeof gsap === 'undefined') return;
    document.querySelectorAll('[data-tilt] > *').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        gsap.to(card, { rotateY: x * 8, rotateX: -y * 8, transformPerspective: 900, duration: .5, ease: 'power2.out' });
      });
      card.addEventListener('mouseleave', () => gsap.to(card, { rotateY: 0, rotateX: 0, duration: .8, ease: 'expo.out' }));
    });
  }

  /* ---------- Counters ---------- */
  function initCounters() {
    document.querySelectorAll('[data-count]').forEach(el => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const dec = (el.dataset.count.split('.')[1] || '').length;
      const run = () => {
        if (typeof gsap === 'undefined') { el.textContent = target + suffix; return; }
        const obj = { v: 0 };
        gsap.to(obj, { v: target, duration: 2, ease: 'expo.out', onUpdate: () => el.textContent = obj.v.toFixed(dec) + suffix });
      };
      if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: run });
      else run();
    });
  }

  /* ---------- Cursor ---------- */
  function initCursor() {
    const c = document.getElementById('cursor');
    if (!c || !window.matchMedia('(hover:hover)').matches) return;
    let x = 0, y = 0, rx = 0, ry = 0;
    const dot = c.querySelector('.cursor__dot'), ring = c.querySelector('.cursor__ring');
    window.addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; dot.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; });
    const loop = () => { rx += (x - rx) * .16; ry += (y - ry) * .16; ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`; requestAnimationFrame(loop); };
    loop();
    document.addEventListener('mouseover', e => c.classList.toggle('is-hover', !!e.target.closest('a,button,input')));
  }

  /* ---------- Accordion ---------- */
  function initAccordion() {
    document.querySelectorAll('.acc').forEach(acc => {
      const head = acc.querySelector('.acc__head'), body = acc.querySelector('.acc__body');
      head.addEventListener('click', () => {
        const open = acc.classList.toggle('is-open');
        body.style.maxHeight = open ? body.scrollHeight + 'px' : '0px';
        if (typeof ScrollTrigger !== 'undefined') setTimeout(() => ScrollTrigger.refresh(), 750);
      });
    });
    const first = document.querySelector('.acc');
    if (first) { first.classList.add('is-open'); first.querySelector('.acc__body').style.maxHeight = first.querySelector('.acc__body').scrollHeight + 'px'; }
  }

  /* ---------- Modal ---------- */
  function initModal() {
    const m = document.getElementById('modal');
    const close = () => { m.classList.remove('is-open'); if (window.lenis) window.lenis.start(); };
    document.getElementById('modalClose').addEventListener('click', close);
    m.addEventListener('click', e => { if (e.target === m) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    window.openModal = html => { document.getElementById('modalContent').innerHTML = html; m.classList.add('is-open'); if (window.lenis) window.lenis.stop(); };
  }

  /* ---------- Voice: speak the page + mic commands ---------- */
  function initVoice() {
    const dock = document.getElementById('voiceDock');
    const btnSpeak = document.getElementById('btnSpeak');
    const btnMic = document.getElementById('btnMic');
    const label = document.getElementById('voiceLabel');
    const tip = document.getElementById('voiceTip');
    const synth = window.speechSynthesis;
    let speaking = false, utter = null, tipTimer;

    const showTip = (msg, ms = 3200) => { tip.textContent = msg; tip.classList.add('is-visible'); clearTimeout(tipTimer); tipTimer = setTimeout(() => tip.classList.remove('is-visible'), ms); };

    function pageText() {
      const main = document.querySelector('main') || document.body;
      const parts = [];
      if (main.dataset.speech) parts.push(main.dataset.speech);
      main.querySelectorAll('[data-speak], h1, h2, .lead, .split__body p, .leader__body p, .card p, .director__body p, .chronicle__copy p, .news-item p, .acc__inner p, .quote p, .fin-step > p').forEach(el => {
        if (el.closest('.no-speak')) return;
        const t = el.textContent.replace(/\s+/g, ' ').trim();
        if (t && !parts.includes(t)) parts.push(t);
      });
      return parts.join('. ');
    }
    function pickVoice() {
      const vs = synth.getVoices();
      return vs.find(v => /en-IN/i.test(v.lang)) || vs.find(v => /en-GB/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || vs[0];
    }
    function stopSpeak() {
      synth && synth.cancel();
      speaking = false; btnSpeak.classList.remove('is-active'); dock.classList.remove('is-talking'); label.textContent = '';
    }
    function speak(text) {
      if (!synth) { showTip('Speech is not supported in this browser.'); return; }
      stopSpeak();
      utter = new SpeechSynthesisUtterance(text);
      const v = pickVoice(); if (v) utter.voice = v;
      utter.rate = .98; utter.lang = (v && v.lang) || 'en-IN';
      utter.onend = stopSpeak; utter.onerror = stopSpeak;
      speaking = true; btnSpeak.classList.add('is-active'); dock.classList.add('is-talking'); label.textContent = 'Reading this page';
      synth.speak(utter);
    }
    btnSpeak.addEventListener('click', () => speaking ? stopSpeak() : speak(pageText()));
    if (synth && synth.onvoiceschanged !== undefined) synth.onvoiceschanged = pickVoice;
    window.addEventListener('beforeunload', () => synth && synth.cancel());
    window.aeonSpeak = speak;

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    let rec = null, listening = false;
    const routes = [
      [/home|start|main page/, 'index.html'], [/foundation|impact|csr|social/, 'aeon-research-foundation.html'], [/innovat/, 'innovation.html'],
      [/research|technology|r and d|r&d|laborator|lab/, 'aeon-research-technology-development.html'], [/history/, 'history.html'], [/founder/, 'founder.html'],
      [/managing director|chairman/, 'chairman.html'], [/committee/, 'committees.html'], [/board|director/, 'board.html'],
      [/career|job|hiring|vacanc/, 'careers.html'], [/distribut|dealer|partner/, 'distributor.html'], [/financ|report|otp|investor/, 'financials.html'], [/office|address|contact|location/, 'offices.html'], [/news|media|press/, 'news.html'],
      [/product|catalog|business|fmcg|4k/, 'products.html']
    ];
    function handleCommand(txt) {
      const t = txt.toLowerCase();
      showTip('Heard: "' + txt + '"');
      if (/stop|quiet|silence/.test(t)) { stopSpeak(); return; }
      if (/read|speak|listen|tell me/.test(t) && !/go|open|show|take/.test(t)) { speak(pageText()); return; }
      if (/shop|store|buy/.test(t)) { window.open(SHOP, '_blank'); return; }
      for (const p of PRODUCTS) { if (t.includes(p.name.toLowerCase().split(' ')[0]) && /open|go|show|buy/.test(t)) { window.open(SHOP + '?category=' + p.slug, '_blank'); return; } }
      for (const [re, href] of routes) { if (re.test(t)) { if (page !== href) { showTip('Opening ' + href.replace('.html', '')); setTimeout(() => location.href = href, 500); } return; } }
      if (/scroll down|next/.test(t)) { window.scrollBy({ top: window.innerHeight * .8, behavior: 'smooth' }); return; }
      if (/scroll up|top/.test(t)) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      showTip('Try: "open products", "go to history", "read this page", "stop".', 4500);
    }
    function stopMic() { listening = false; btnMic.classList.remove('is-active'); dock.classList.remove('is-listening'); label.textContent = ''; try { rec && rec.stop(); } catch (e) {} }
    btnMic.addEventListener('click', () => {
      if (!SR) { showTip('Voice commands need Chrome or Edge. Use the speaker button to listen instead.', 4500); return; }
      if (listening) { stopMic(); return; }
      stopSpeak();
      rec = new SR(); rec.lang = 'en-IN'; rec.interimResults = false; rec.maxAlternatives = 1;
      rec.onresult = e => handleCommand(e.results[0][0].transcript);
      rec.onerror = e => { showTip(e.error === 'not-allowed' ? 'Microphone permission was blocked.' : 'Could not hear you. Please try again.'); stopMic(); };
      rec.onend = stopMic;
      listening = true; btnMic.classList.add('is-active'); dock.classList.add('is-listening'); label.textContent = 'Listening';
      showTip('Say: "open products", "go to financials", "read this page", or "stop".', 5000);
      try { rec.start(); } catch (e) { stopMic(); }
    });
  }
})();
