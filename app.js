/* Page templates + interactions */
const T = {
  home: () => [C.HeroBanner(), '<div class="hero-m">' + C.Hero().replace(/<h1/g,'<h2').replace(/<\/h1>/g,'</h2>') + '</div>',
    C.Section(C.SH('خدمات الأعمال', 'خدمات الجهات الحكومية لمنشأتك', 'بدل التنقل بين المنصات والجهات الحكومية، اختر الخدمة التي تحتاجها، ودع فريق توضيح المعرفة يساعدك في معرفة متطلباتها وتجهيز إجراءاتها ومتابعة تنفيذها.') + C.GovGrid() + '<div style="text-align:center;margin-top:28px"><a class="btn btn--primary" href="services.html">استعرض جميع الخدمات</a></div>', 'hx-996'),
    C.Section(C.ConsultReal(), 'hx-605'),
    C.Section(C.SH('', 'لماذا تختار توضيح المعرفة لإدارة إجراءات منشأتك؟') + C.WhyReal(), 'sec--alt hx-395'),
    C.Section(C.SH('آلية العمل', 'أربع خطوات واضحة من طلب الخدمة حتى إتمامها', 'نعمل معك بخطوات منظمة تبدأ بفهم احتياج منشأتك، ثم مراجعة المتطلبات، ومتابعة تنفيذ الإجراء، وإبلاغك بالنتيجة.') + C.StepsReal(), 'hx-501'),
    C.Section('<div id="faq"></div>' + C.SH('الأسئلة الشائعة', 'إجابات تساعدك قبل طلب الخدمة') + C.FaqReal(), 'hx-991'),
    C.Section(C.SH('مركز المعرفة', 'معلومات تساعدك في إدارة أعمال منشأتك', 'تعرّف على إجراءات الخدمات الحكومية والتحديثات التنظيمية والموضوعات التي تهم أصحاب المنشآت ورواد الأعمال والمستثمرين في المملكة العربية السعودية.') + C.ArticlesReal(), 'sec--alt hx-544'),
    C.Section(C.CTAReal('#request'), 'sec--flush-top'),
    C.Section(C.RequestForm(), 'sec--alt')],
  directory: () => [C.PageHead(), C.Section(`<div class="filters" role="group" aria-label="تصنيفات">${rep(5, i => `<button class="chip" aria-pressed="${i === 0}" data-filter>تصنيف ${i + 1}</button>`)}</div>${C.EntityGrid(11)}`).replace('class="container"','class="container container--dir"'),
    C.Section(C.SectionHeading() + `<div class="grid grid--4">${rep(8, C.PlatformCard)}</div>`, 'sec--alt'), C.Section(C.FAQAccordion())],
  entity: () => [C.EntityHead(), C.Section(`<div class="detail"><div><div class="sh"><div class="ph-line ph-line--title"></div></div><div class="grid grid--svc">${rep(9, C.ServiceCard)}</div>${C.FAQAccordion(4).replace('class="faq"','class="faq" style="grid-template-columns:1fr;margin-top:40px"')}</div>${C.StickySidebar()}</div>`, '').replace('class="container"','class="container container--wide"'), C.Section(C.CTASection(), 'sec--flush-top')],
  detail: () => [C.EntityHead().replace('phead--entity','phead--svc'), C.Section(`<div class="detail"><div><div class="sh"><div class="ph-line ph-line--title"></div></div><div class="card" style="padding:24px;margin-bottom:16px">${lines(5)}</div><div class="list-stack">${rep(4, () => `<div class="card" style="padding:20px">${lines(2)}</div>`)}</div><div class="cost" style="margin:32px 0"><div class="card">${lines(4)}</div><div class="card">${lines(2)}</div></div>${C.FAQAccordion(4).replace('class="faq"','class="faq" style="grid-template-columns:1fr"')}</div>${C.StickySidebar()}</div>`).replace('class="container"','class="container container--wide"')],
  incorporate: () => T.detail(),
  consult: () => [C.PageHead('phead--consult'), C.Section(C.SectionHeading() + `<div class="grid grid--2" style="gap:18px">${rep(4, () => `<div class="card" style="height:198px;padding:24px">${C.IconPh()}<div class="ph-line ph-line--title"></div>${lines(2)}</div>`)}</div>`).replace('<section','<section style="min-height:711px"'),
    C.Section(C.SectionHeading() + C.FeaturesGrid().replace('height:198','height:193'), 'sec--alt').replace('<section','<section style="min-height:430px"'),
    C.Section(C.SectionHeading() + `<div class="grid grid--4">${rep(4, () => `<div class="card" style="height:180px">${lines(3)}</div>`)}</div>`).replace('<section','<section style="min-height:417px"'),
    C.Section(`<div class="split" style="align-items:start"><div style="display:grid;gap:12px">${rep(3, () => `<div class="card" style="height:86px">${lines(2)}</div>`)}</div><div class="ph" style="height:239px"></div></div>`).replace('<section','<section style="min-height:427px"'),
    C.Section(`<div class="split" style="align-items:start"><div class="ph" style="height:514px"></div>${C.FAQAccordion(4).replace('class="faq"','class="faq" style="grid-template-columns:1fr"')}</div>`, 'sec--alt'),
    C.Section(C.CTASection(), 'sec--flush-top')],
  packages: () => [C.PageHead(), C.Section(`<div style="text-align:center">${C.PricingSwitcher()}</div><div class="grid grid--3">${C.PackageCard()}${C.PackageCard(true)}${C.PackageCard()}</div>`),
    C.Section(C.SectionHeading() + C.ComparisonTable(), 'sec--alt'), C.Section(C.FAQAccordion())],
  about: () => [C.PageHead('phead--about'), C.Section(`<div class="split"><div>${lines(5)}</div><div class="ph" style="height:263px"></div></div>`), C.Section(C.SectionHeading() + C.FeaturesGrid(), 'sec--alt'), C.Section(`<div class="grid grid--2" style="gap:16px">${rep(2, () => `<div class="card" style="min-height:135px">${lines(3)}</div>`)}</div>`), C.Section(C.CTASection(), 'sec--flush-top')],
  blog: () => [C.PageHead(), C.Section(`<div class="filters"><input class="search" type="search" placeholder="بحث" aria-label="بحث">${rep(6, i => `<button class="chip" aria-pressed="${i === 0}" data-filter>تصنيف</button>`)}</div><div class="grid grid--3">${rep(9, C.ArticleCard)}</div>`).replace('class="container"','class="container container--dir"'), C.Section(C.CTASection(), 'sec--flush-top')],
  article: () => [C.PageHead('phead--article'), C.Section(`<div class="ph cover"></div>`, 'sec--flush-top').replace('class="container"','class="container" style="max-width:1200px"'), C.Section(`<div class="detail detail--article">${C.ArticleLayout()}${C.StickySidebar()}</div>`).replace('class="container"','class="container container--wide"'), C.Section(C.SectionHeading() + `<div class="grid grid--3">${rep(3, C.ArticleCard)}</div>`, 'sec--alt'), C.Section(C.CTASection(), 'sec--flush-top')],
  contact: () => [C.PageHead(), C.Section(`<div class="contact">${C.ContactForm()}<div class="contact__info">${rep(5, C.ContactCard)}</div></div>`)]
};

Object.assign(T, window.REAL_T || {});
function mount(name, active) {
  document.body.classList.toggle('has-mobile-cta', name === 'detail' || name === 'entity');
  document.body.insertAdjacentHTML('afterbegin', C.Header(active));
  document.body.insertAdjacentHTML('beforeend', `<main id="main">${T[name]().join('')}</main>` + C.Footer());
  bind(); window.REAL_BIND && window.REAL_BIND();
}

function bind() {
  const hdr = document.getElementById('site-header'), top = document.querySelector('.totop');
  addEventListener('scroll', () => { hdr.classList.toggle('is-scrolled', scrollY > 10); top.classList.toggle('is-visible', scrollY > 400); }, { passive: true });
  top.onclick = () => scrollTo({ top: 0 });
  const tg = document.querySelector('.menu-toggle'), nav = document.getElementById('nav'), scrim = document.querySelector('[data-scrim]');
  const close = nav.querySelector('[data-close]'), mobile = matchMedia('(max-width:1180px)');
  const disclosures = [...nav.querySelectorAll('.nav__item > button')];
  const isExpanded = b => b.getAttribute('aria-expanded') === 'true';
  const setDisclosure = (b, open) => {
    b.parentElement.classList.toggle('is-open', open);
    b.setAttribute('aria-expanded', String(open));
  };
  const closeDisclosures = () => disclosures.forEach(b => setDisclosure(b, false));
  const background = new Map();
  let previousOverflow = '';
  const setBackgroundInert = open => {
    if (open) {
      const elements = [...document.body.children].filter(el => el !== hdr && !['SCRIPT','STYLE','LINK'].includes(el.tagName))
        .concat([...nav.parentElement.children].filter(el => el !== nav && el !== scrim));
      elements.forEach(el => { background.set(el, el.inert); el.inert = true; });
    } else {
      background.forEach((wasInert, el) => { el.inert = wasInert; });
      background.clear();
    }
  };
  const setDrawer = (open, restoreFocus = true) => {
    open = open && mobile.matches;
    const wasOpen = nav.classList.contains('is-open');
    if (open && !wasOpen) {
      previousOverflow = document.body.style.overflow;
      closeDisclosures();
      nav.inert = false;
      nav.classList.add('is-open');
      scrim.classList.add('on');
      tg.setAttribute('aria-expanded', 'true');
      close.focus();
      setBackgroundInert(true);
      document.body.style.overflow = 'hidden';
    } else if (!open) {
      closeDisclosures();
      setBackgroundInert(false);
      tg.setAttribute('aria-expanded', 'false');
      if (wasOpen) document.body.style.overflow = previousOverflow;
      if (wasOpen && restoreFocus && mobile.matches) tg.focus();
      nav.classList.remove('is-open');
      scrim.classList.remove('on');
      nav.inert = mobile.matches;
    }
  };
  nav.inert = mobile.matches;
  tg.onclick = () => setDrawer(!nav.classList.contains('is-open'));
  scrim.onclick = close.onclick = () => setDrawer(false);
  disclosures.forEach(b => b.onclick = () => {
    const open = !isExpanded(b);
    closeDisclosures();
    setDisclosure(b, open);
  });
  document.addEventListener('focusin', e => {
    if (!mobile.matches) disclosures.forEach(b => {
      if (isExpanded(b) && !b.parentElement.contains(e.target)) setDisclosure(b, false);
    });
  });
  document.addEventListener('click', e => {
    if (!mobile.matches) disclosures.forEach(b => {
      if (isExpanded(b) && !b.parentElement.contains(e.target)) setDisclosure(b, false);
    });
  });
  document.addEventListener('keydown', e => {
    const drawerOpen = mobile.matches && nav.classList.contains('is-open');
    if (e.key === 'Escape') {
      const opened = disclosures.find(isExpanded);
      if (opened) { e.preventDefault(); setDisclosure(opened, false); opened.focus(); }
      else if (drawerOpen) { e.preventDefault(); setDrawer(false); }
    } else if (e.key === 'Tab' && drawerOpen) {
      const focusable = [...nav.querySelectorAll('a[href],button:not([disabled])')]
        .filter(el => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden');
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (!first) return;
      if (e.shiftKey && (document.activeElement === first || !nav.contains(document.activeElement))) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !nav.contains(document.activeElement))) {
        e.preventDefault(); first.focus();
      }
    }
  });
  mobile.addEventListener('change', () => {
    const active = document.activeElement, inNav = nav.contains(active);
    const opened = disclosures.find(isExpanded);
    setDrawer(false, false);
    if (mobile.matches && inNav) tg.focus();
    else if (!mobile.matches && (active === tg || active === close || nav.querySelector('.drawer-foot').contains(active) || opened && opened.parentElement.contains(active))) {
      (opened || nav.querySelector('a[href]')).focus();
    }
  });
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.grid--4 > *, .steps > *, .grid--3 > *, .cons').forEach((el, i) => { el.classList.add('reveal'); el.style.transitionDelay = (i % 4) * 60 + 'ms'; io.observe(el); });
  document.querySelectorAll('[data-filter]').forEach(b => b.onclick = () => { b.parentElement.querySelectorAll('[data-filter]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  document.querySelectorAll('.switcher button').forEach(b => b.onclick = () => b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)));
  document.querySelectorAll('[data-slider]').forEach(s => { const tr = s.querySelector('.slider__track'); let i = 0;
    const step = d => { const n = tr.children.length, vis = getComputedStyle(tr.children[0]).flexBasis.includes('100%') ? 1 : innerWidth <= 1024 ? 2 : 3; i = Math.max(0, Math.min(n - vis, i + d)); tr.style.transform = `translateX(${i * (tr.children[0].offsetWidth + 18)}px)`; };
    s.querySelector('[data-next]').onclick = () => step(1); s.querySelector('[data-prev]').onclick = () => step(-1); });
  document.querySelectorAll('form').forEach(f => {
    const status = f.hasAttribute('data-wa') ? f.querySelector('.form-ok') : null;
    const fallback = status && status.querySelector('[data-wa-fallback]');
    const clearDraft = () => { if (status) status.hidden = true; if (fallback) fallback.removeAttribute('href'); };
    const company = status && f.elements['co'], service = status && f.elements['svc'];
    const syncCompany = () => {
      if (!company || !service) return;
      company.required = service.value !== 'تأسيس منشأة';
      if (!company.required) company.closest('.field').classList.remove('has-error');
    };
    const resetDraft = () => { clearDraft(); syncCompany(); };
    if (status) { syncCompany(); f.addEventListener('input', resetDraft); f.addEventListener('change', resetDraft); }
    f.addEventListener('submit', e => { e.preventDefault(); resetDraft(); let ok = true;
    f.querySelectorAll('[required]').forEach(i => { let bad = !i.value.trim(); const er = i.closest('.field').querySelector('.err');
      if (!bad && i.type === 'tel') { const d = i.value.replace(/[\u0660-\u0669]/g, c => c.charCodeAt(0) - 1632).replace(/[\s\-]/g, ''); bad = !/^(05\d{8}|\+?9665\d{8}|009665\d{8})$/.test(d); if (er) er.textContent = bad ? 'أدخل رقم جوال سعودي صحيح، مثل 0535448100' : 'حقل مطلوب'; } else if (er && i.type === 'tel') er.textContent = 'حقل مطلوب';
      i.closest('.field').classList.toggle('has-error', bad); ok = ok && !bad; });
    if (ok && f.hasAttribute('data-wa')) { const v = n => (f.elements[n].value || '').trim(); const t = `طلب استشارة من الموقع\nالاسم: ${v('name')}\nالمنشأة: ${v('co') || (service && service.value === 'تأسيس منشأة' ? 'قيد التأسيس' : '')}\nالجوال: ${v('tel')}\nالجهة: ${v('gov')}\nالخدمة: ${v('svc')}\nالتفاصيل: ${v('msg')}`; const url = 'https://wa.me/966535448100?text=' + encodeURIComponent(t); if (fallback) fallback.href = url; if (status) status.hidden = false; try { window.open(url, '_blank', 'noopener'); } catch (_) { /* Keep the prepared draft link available. */ } } else if (ok) f.querySelector('button[type=submit]').textContent = '✓'; }); });
}
window.setDesc = d => { const m = document.querySelector('meta[name=description]'); if (m && d) { m.content = d; const o = document.querySelector('meta[property="og:description"]'); if (o) o.content = d; } };
/* تتبّع ضغطات واتساب: يرسل الحدث إلى GA4 / GTM / Plausible إن أضيفت لاحقًا، ولا يتطلب خادمًا */
document.addEventListener('click', e => {
  const l = e.target.closest && e.target.closest('a[href*="wa.me"]'); if (!l) return;
  const d = { event: 'whatsapp_click', page: location.pathname.split('/').pop() || 'index.html', label: (l.textContent || '').trim().slice(0, 60) };
  try { (window.dataLayer = window.dataLayer || []).push(d); if (window.gtag) window.gtag('event', 'whatsapp_click', d); if (window.plausible) window.plausible('whatsapp_click', { props: d }); } catch (_) {}
});
window.mount = mount;
