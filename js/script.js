/* =====================================================
   script.js: application logic
   Page renderers, the appointment calendar, form
   handling, the router, and general UI wiring.
   Depends on data.js (loaded first).
   ===================================================== */

/* ============ PAGE RENDERERS ============ */
/* Graphics helpers: photos pair with text; art is decorative (alt="")
   because the heading and copy beside it carry the meaning. */
function serviceArt(id){
  const src = (typeof SERVICE_ART!=='undefined' && SERVICE_ART[id]) ? SERVICE_ART[id] : '';
  if(src) return `<div class="card-art"><img src="${src}" alt="" loading="lazy"></div>`;
  return `<div class="card-art card-art-svg">${scene('emergency')}</div>`;
}
function pageMedia(src){
  if(!src) return '';
  return `<figure class="page-media" aria-hidden="true"><img src="${src}" alt="" loading="lazy"></figure>`;
}
function pageHome(){
  return `
  <section class="hero-cinema" role="region" aria-label="Clinic life in pictures" id="hero-slides">
    <div class="cinema-slides" aria-hidden="true">
      <video class="cinema-video" autoplay muted loop playsinline preload="auto" poster="assets/ahu-osose-intro-poster.jpg" disablepictureinpicture aria-hidden="true" tabindex="-1">
        <source src="assets/ahu-osose-intro.mp4" type="video/mp4">
      </video>
      ${HERO_SLIDES.map((s,i)=>`
        <div class="cinema-slide${i===0?' active':''}">
          <img src="${s.src}" alt="" ${i===0?'fetchpriority="high"':'loading="lazy"'} aria-hidden="true">
        </div>`).join('')}
    </div>
    <div class="cinema-shade" aria-hidden="true"></div>
    <div class="cinema-content container">
      <span class="cinema-badge">${icon('clock','icon-sm')} ${t('hero.badge')}</span>
      <h1>${t('hero.title')}</h1>
      <p class="cinema-locale">Auta-Balefi, Karu LGA, Nasarawa State · Open 24/7</p>
      <p class="cinema-lead">${t('hero.lead')}</p>
      <p class="cinema-caption" id="cinema-caption" aria-live="polite">${t(HERO_SLIDES[0].capKey)}</p>
      <div class="hero-ctas cinema-ctas">
        <a class="btn btn-primary" href="#/appointments">${t('hero.book')}</a>
        <a class="btn btn-emergency" href="tel:+2347062019538">${icon('phone','icon-sm')} Call now</a>
        <a class="btn btn-outline btn-cinema-ghost" href="#/first-aid">${icon('alert','icon-sm')} ${t('hero.firstaid')}</a>
      </div>
    </div>
  </section>
  <section class="trust-band">
    <div class="container trust-strip trust-strip-cinema">
      <div class="trust-item">${icon('users')}${t('hero.trust1')}</div>
      <div class="trust-item">${icon('shieldCheck')}${t('hero.trust2')}</div>
      <div class="trust-item">${icon('stetho')}${t('hero.trust3')}</div>
      <div class="trust-item">${icon('heart')}${t('hero.trust4')}</div>
      <div class="trust-item">${icon('clipboard')}${t('hero.trust5')}</div>
    </div>
  </section>

  <section class="band">
    <div class="container">
      <div class="section-head">
        <div class="kicker">OUR SERVICES</div>
        <h2>Complete care, under one roof.</h2>
      </div>
      <div class="grid grid-4">
        ${locServices().map(s=>`
          <a class="service-card" href="#/services/${s.id}">
            ${serviceArt(s.id)}
            <div class="card-body">
              <div class="service-icon">${icon(s.icon,'icon-lg')}</div>
              <h3>${s.name}</h3>
              <p>${s.short}</p>
              <div class="go">${t('home.serv.learn')} ${icon('arrow','icon-sm')}</div>
            </div>
          </a>`).join('')}
      </div>
    </div>
  </section>

  <section class="band band-alt">
    <div class="container">
      <div class="section-head">
        <div class="kicker">${t('hub.kicker')}</div>
        <h2>${t('hub.title')}</h2>
      </div>
      <div class="grid grid-2">
        <a class="service-card" href="#/maternity">
          <div class="card-art"><img src="assets/hero-maternity.jpg" alt="" loading="lazy"></div>
          <div class="card-body">
            <div class="service-icon">${icon('baby','icon-lg')}</div>
            <h3>${t('home.hub.m1t')}</h3>
            <p>${t('home.hub.m1d')}</p>
            <div class="go">${t('home.hub.m1go')} ${icon('arrow','icon-sm')}</div>
          </div>
        </a>
        <a class="service-card" href="#/child-health">
          <div class="card-art"><img src="assets/hero-immunization.jpg" alt="" loading="lazy"></div>
          <div class="card-body">
            <div class="service-icon">${icon('syringe','icon-lg')}</div>
            <h3>${t('home.hub.c1t')}</h3>
            <p>${t('home.hub.c1d')}</p>
            <div class="go">${t('home.hub.c1go')} ${icon('arrow','icon-sm')}</div>
          </div>
        </a>
      </div>
    </div>
  </section>

  <section class="band band-alt band-gallery" aria-label="Care in pictures">
    <div class="container">
      <div class="section-head">
        <div class="kicker">${t('home.gal.kicker')}</div>
        <h2>${t('home.gal.title')}</h2>
      </div>
      <div class="gallery">
        <a class="gallery-item" href="#/maternity"><img src="assets/hero-maternity.jpg" alt="" loading="lazy"><span>${t('home.hub.m1t')}</span></a>
        <a class="gallery-item" href="#/child-health"><img src="assets/hero-immunization.jpg" alt="" loading="lazy"><span>${t('home.hub.c1t')}</span></a>
        <a class="gallery-item" href="#/outreach"><img src="assets/hero-outreach.jpg" alt="" loading="lazy"><span>${t('nav.outreach')}</span></a>
        <a class="gallery-item" href="#/services/consultation"><img src="assets/photo-consult.jpg" alt="" loading="lazy"><span>${t('nav.services')}</span></a>
        <a class="gallery-item" href="#/services/laboratory"><img src="assets/photo-lab.jpg" alt="" loading="lazy"><span>${t('nav.services')}</span></a>
      </div>
    </div>
  </section>

  <section class="band">
    <div class="container two-col">
      <div>
        <div class="kicker">${t('home.fa.kicker')}</div>
        <h2>${t('home.fa.title')}</h2>
        <p>${t('home.fa.desc')}</p>
        <a class="btn btn-emergency" href="#/first-aid">${icon('alert','icon-sm')} ${t('home.fa.open')}</a>
      </div>
      <div class="card">
        <div class="callout callout-red">
          ${icon('alert')}
          <div><strong>${t('home.fa.disclaimer')}</strong><p>${t('home.fa.disclaimer2')}</p></div>
        </div>
        <div style="margin-top:16px; display:flex; flex-direction:column; gap:10px;">
          ${locFirstAidMeta().slice(0,4).map(f=>`<a class="fa-card" href="#/first-aid/${f.id}" style="padding:14px 16px;"><div class="fa-icon" style="width:36px;height:36px;">${icon(f.icon,'icon-sm')}</div><div><h3 style="font-size:.95rem;">${f.title}</h3></div></a>`).join('')}
        </div>
      </div>
    </div>
  </section>

  <section class="band">
    <div class="container">
      <div class="two-col">
        <div>
          <div class="kicker">${t('home.visit.kicker')}</div>
          <h2>${t('home.visit.title')}</h2>
          <p>${t('home.visit.desc')}</p>
          <div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:8px;">
            <a class="btn btn-primary" href="https://wa.me/${WA_NUM}" target="_blank" rel="noopener">${icon('whatsapp','icon-sm')} ${t('home.visit.wa')}</a>
            <a class="btn btn-outline" href="tel:+2347062019538">${icon('phone','icon-sm')} Call 0706 201 9538</a>
          </div>
        </div>
        <div class="card">
          <h3 style="margin-bottom:14px;">${t('home.visit.why')}</h3>
          <div class="stack" style="gap:14px;">
            <div class="callout callout-green">${icon('check')}<div><strong>${t('home.visit.w1t')}</strong><p>${t('home.visit.w1d')}</p></div></div>
            <div class="callout callout-green">${icon('check')}<div><strong>${t('home.visit.w2t')}</strong><p>${t('home.visit.w2d')}</p></div></div>
            <div class="callout callout-green">${icon('check')}<div><strong>${t('home.visit.w3t')}</strong><p>${t('home.visit.w3d')}</p></div></div>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function pageAbout(){
  return `
  <section class="page-hero container">
    <div class="breadcrumb"><a href="#/">${t('crumb.home')}</a> / About</div>
    <h1>${t('about.title')}</h1>
    <p class="lead">${t('about.lead')}</p>
    ${pageMedia(PAGE_ART.about)}
  </section>
  <section class="band">
    <div class="container two-col">
      <div>
        <h2>${t('about.mission')}</h2>
        <p>${t('about.mission.t')}</p>
        <h2>${t('about.values')}</h2>
        <ul style="color:var(--text-soft);">
          <li>${t('about.v1')}</li>
          <li>${t('about.v2')}</li>
          <li>${t('about.v3')}</li>
          <li>${t('about.v4')}</li>
        </ul>
        <h2>${t('about.protect')}</h2>
        <ul style="color:var(--text-soft); font-size:.95rem;">
          <li>${t('about.p1')}</li>
          <li>${t('about.p2')}</li>
          <li>${t('about.p3')}</li>
        </ul>
      </div>
      <div>
        <div class="card">
          <h3>${t('about.reg')}</h3>
          <p class="small muted">${CLINIC.licenseStatus}</p>
          <div class="stack" style="gap:10px; margin-top:12px;">
            ${LICENSES.map(l=>`
              <div class="license-row">
                <div><strong>${l.body}</strong><div class="small muted">${l.value}</div></div>
                <span class="pill ${l.status==='pending'?'pill-pending':''}">${l.status==='pending'?t('about.pending'):t('about.verified')}</span>
              </div>`).join('')}
          </div>
          <p class="small muted" style="margin-top:12px;">${t('about.cert')} <a href="#/privacy" style="text-decoration:underline;">${t('priv.title')}</a>.</p>
        </div>
        <div class="card" style="margin-top:16px;">
          <h3>${t('about.feesbox.t')}</h3>
          <p class="small">${t('about.feesbox.d')}</p>
          <a class="btn btn-outline btn-block" href="#/fees">${t('about.feesbox.b')}</a>
        </div>
      </div>
    </div>
  </section>`;
}

function pageFees(){
  return `
  <section class="page-hero container">
    <div class="breadcrumb"><a href="#/">${t('crumb.home')}</a> / ${t('nav.fees')}</div>
    <h1>${t('fees.title')}</h1>
    <p class="lead">${t('fees.lead')}</p>
    ${pageMedia(PAGE_ART.fees)}
    <div class="callout callout-green" style="max-width:760px; margin-top:28px;">${icon('check')}<div><strong>${t('fees.emg.t')}</strong><p>${t('fees.emg.d')}</p></div></div>
  </section>
  <section class="band" style="padding-top:24px;">
    <div class="container two-col">
      <div>
        ${locFees().map((g,gi)=>`
          <h2 style="font-size:1.25rem; margin-top:${gi===0?'0':'28px'};">${g.group}</h2>
          <div class="fee-table">
            ${g.items.map(it=>`<div class="fee-row"><span>${it.name}</span><strong>${it.price}</strong></div>`).join('')}
          </div>`).join('')}
        <p class="small muted" style="margin-top:16px;">${t('fees.note')} <a href="${waLink(WA_NUM,'Hello Ahu-Osose Clinic, please send me the current price list.')}" target="_blank" rel="noopener" style="text-decoration:underline;">WhatsApp</a> ${t('fees.or')}</p>
      </div>
      <div>
        <div class="card">
          <h3>${t('fees.ins')}</h3>
          <p class="small">${INSURANCE.nhia}</p>
          <div style="display:flex; flex-wrap:wrap; gap:8px; margin:12px 0;">
            ${INSURANCE.hmos.map(h=>`<span class="pill">${h}</span>`).join('')}
          </div>
          <p class="small muted">${t('fees.selfpay')}</p>
          <div class="stack" style="gap:10px; margin-top:12px;">
            <a class="btn btn-primary btn-block" href="${waLink(WA_NUM,'Hello Ahu-Osose Clinic, I want to confirm insurance cover. My HMO is: ___, Enrollee ID: ___')}" target="_blank" rel="noopener">${icon('whatsapp','icon-sm')} ${t('fees.confirm')}</a>
            <a class="btn btn-outline btn-block" href="#/appointments">${t('fees.book')}</a>
          </div>
        </div>
        <div class="card" style="margin-top:16px;">
          <h3>${t('fees.bill')}</h3>
          <p class="small">Email <a href="mailto:${CLINIC.email}" style="text-decoration:underline;">${CLINIC.email}</a><br><span class="muted">${CLINIC.emailNote}</span></p>
        </div>
        <div class="card" style="margin-top:16px;">
          <h3>${t('pay.t')}</h3>
          <p class="small">${t('pay.d')}</p>
          <p class="small muted">${(typeof BACKEND!=='undefined' && BACKEND.bankDetails) ? BACKEND.bankDetails : ''}</p>
          <div class="stack" style="gap:10px; margin-top:10px;">
            ${(typeof BACKEND!=='undefined' && BACKEND.paystackLink) ? `<a class="btn btn-primary btn-block" href="${BACKEND.paystackLink}" target="_blank" rel="noopener">${t('pay.online')} (Paystack)</a>` : ''}
            ${(typeof BACKEND!=='undefined' && BACKEND.flutterwaveLink) ? `<a class="btn btn-primary btn-block" href="${BACKEND.flutterwaveLink}" target="_blank" rel="noopener">${t('pay.online')} (Flutterwave)</a>` : ''}
            <a class="btn btn-outline btn-block" href="${waLink(WA_NUM,'Hello Ahu-Osose Clinic, please send me the payment link/account for: ___')}" target="_blank" rel="noopener">${t('pay.ask')}</a>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function pageServicesList(){
  return `
  <section class="page-hero container">
    <div class="breadcrumb"><a href="#/">${t('crumb.home')}</a> / ${t('nav.services')}</div>
    <h1>${t('servlist.title')}</h1>
    <p class="lead">${t('servlist.lead')}</p>
    ${pageMedia(PAGE_ART.services)}
  </section>
  <section class="band" style="padding-top:24px;">
    <div class="container grid grid-4">
      ${locServices().map(s=>`
        <a class="service-card" href="#/services/${s.id}">
          ${serviceArt(s.id)}
          <div class="card-body">
            <div class="service-icon">${icon(s.icon,'icon-lg')}</div>
            <h3>${s.name}</h3>
            <p>${s.short}</p>
            <div class="go">${t('home.serv.learn')} ${icon('arrow','icon-sm')}</div>
          </div>
        </a>`).join('')}
    </div>
  </section>`;
}

function pageServiceDetail(id){
  const s = locServices().find(x=>x.id===id);
  if(!s) return page404();
  return `
  <section class="page-hero container">
    <div class="breadcrumb"><a href="#/">${t('crumb.home')}</a> / <a href="#/services">${t('nav.services')}</a> / ${s.name}</div>
    <div style="display:flex; align-items:center; gap:16px; margin-bottom:6px;">
      <div class="service-icon" style="margin-bottom:0;">${icon(s.icon,'icon-lg')}</div>
      <h1 style="margin-bottom:0;">${s.name}</h1>
    </div>
    <p class="lead">${s.short}</p>
    ${(typeof SERVICE_ART!=='undefined' && SERVICE_ART[s.id]) ? pageMedia(SERVICE_ART[s.id]) : `<figure class="page-media page-media-svg" aria-hidden="true">${scene('emergency')}</figure>`}
  </section>
  <section class="band" style="padding-top:20px;">
    <div class="container two-col">
      <div>
        <h2>${t('svc.who')}</h2>
        <p>${s.who}</p>
        <h2>${t('svc.expect')}</h2>
        <p>${s.expect}</p>
        <div class="callout callout-green">${icon('check')}<div><strong>${t('svc.know')}</strong><p>${s.note}</p></div></div>
        ${s.id==='antenatal' ? `<div class="callout callout-green" style="margin-top:12px;">${icon('baby')}<div><strong>${t('svc.plan')}</strong><p>${t('svc.plan.d')} <a href="#/maternity" style="text-decoration:underline;">${t('svc.plan.b')}</a>.</p></div></div>` : ''}
        ${(s.id==='immunization'||s.id==='vaccination') ? `<div class="callout callout-green" style="margin-top:12px;">${icon('syringe')}<div><strong>${t('svc.vax')}</strong><p>${t('svc.vax.d')} <a href="#/child-health" style="text-decoration:underline;">${t('svc.vax.b')}</a>.</p></div></div>` : ''}
      </div>
      <div class="card">
        <h3>${t('svc.ready')}</h3>
        <p class="small">${t('svc.ready.d')}</p>
        <div class="stack" style="gap:10px;">
          <a class="btn btn-primary btn-block" href="#/appointments">${t('svc.book')}</a>
          <a class="btn btn-outline btn-block" href="${waLink(WA_NUM,'Hello Ahu-Osose Clinic, I would like to ask about '+s.name+'.')}" target="_blank" rel="noopener">${t('svc.ask')}</a>
        </div>
      </div>
    </div>
  </section>
  <section class="container band-end">
    <h3 style="margin-bottom:16px;">${t('svc.other')}</h3>
    <div class="grid grid-4">
      ${locServices().filter(x=>x.id!==id).slice(0,4).map(o=>`
        <a class="service-card" href="#/services/${o.id}">${serviceArt(o.id)}<div class="card-body"><div class="service-icon">${icon(o.icon)}</div><h3 style="font-size:1rem;">${o.name}</h3></div></a>`).join('')}
    </div>
  </section>`;
}

function teamPhotoAlt(tm){
  if(tm.name && tm.name!=='To be confirmed') return `Portrait of ${tm.name}, ${tm.role}`;
  return `Photo of our ${tm.role}`;
}
function pageTeam(){
  return `
  <section class="page-hero container">
    <div class="breadcrumb"><a href="#/">${t('crumb.home')}</a> / ${t('nav.team')}</div>
    <h1>${t('team.title')}</h1>
    <p class="lead">${t('team.lead')}</p>
  </section>
  <section class="band" style="padding-top:20px;">
    <div class="container grid grid-3">
      ${locTeam().map(tm=>`
        <div class="team-card">
          <div class="team-photo">${tm.photo ? `<img src="${tm.photo}" alt="${esc(teamPhotoAlt(tm))}" loading="lazy">` : `<span class="team-initials">${esc(tm.role.split(' ').map(w=>w[0]).slice(0,2).join(''))}</span>`}</div>
          <div class="team-body">
            <div class="role">${tm.dept}</div>
            <h3>${tm.role}</h3>
            <p class="small" style="margin:6px 0 2px;"><strong>${tm.name}</strong></p>
            ${(tm.qual||tm.reg) ? `<p class="small muted" style="margin:0;">${tm.qual||''}${(tm.qual&&tm.reg)?'<br>':''}${tm.reg||''}</p>` : ''}
            ${tm.bio ? `<p class="small" style="margin-top:8px;">${tm.bio}</p>` : ''}
          </div>
        </div>`).join('')}
    </div>
    <div class="container" style="margin-top:24px;">
      <div class="callout callout-green">${icon('shieldCheck')}<div><strong>${t('team.safety.t')}</strong><p>${t('team.safety.d')} <a href="mailto:${CLINIC.email}" style="text-decoration:underline;">${CLINIC.email}</a>.</p></div></div>
    </div>
  </section>`;
}

function firstAidTopicList(list){
  return (list || locFirstAidMeta()).map(f=>`
    <a class="fa-card" href="#/first-aid/${f.id}">
      <div class="fa-icon">${icon(f.icon)}</div>
      <div><h3>${f.title}</h3><p>${f.summary}</p></div>
    </a>`).join('');
}

/* ---- First-aid browse: search + category chips + numbered pages ---- */
var faState = { q:'', cat:'all', page:1 };
var FA_PER_PAGE = 9;
function faFiltered(){
  const q = (faState.q||'').trim().toLowerCase();
  return locFirstAidMeta().filter(f=>{
    if(faState.cat!=='all' && f.cat!==faState.cat) return false;
    if(!q) return true;
    return (f.title+' '+f.summary).toLowerCase().includes(q);
  });
}
function paintFirstAid(){
  const grid = document.getElementById('fa-grid');
  if(!grid) return;
  const all = faFiltered();
  const pages = Math.max(1, Math.ceil(all.length / FA_PER_PAGE));
  if(faState.page > pages) faState.page = pages;
  const start = (faState.page-1) * FA_PER_PAGE;
  const items = all.slice(start, start + FA_PER_PAGE);
  grid.innerHTML = items.length ? firstAidTopicList(items)
    : `<div class="card" style="grid-column:1/-1;"><p style="margin:0 0 12px;">${t('fa.noresult')}</p><button type="button" class="btn btn-outline btn-sm" id="fa-reset">${t('fa.allguides')}</button></div>`;
  const reset = document.getElementById('fa-reset');
  if(reset) reset.addEventListener('click', ()=>{
    faState.q=''; faState.cat='all'; faState.page=1;
    const s = document.getElementById('fa-search'); if(s) s.value='';
    document.querySelectorAll('#fa-cats .chip').forEach(c=>c.setAttribute('aria-pressed', c.dataset.cat==='all'?'true':'false'));
    paintFirstAid();
  });
  const count = document.getElementById('fa-count');
  if(count){
    const from = all.length ? start+1 : 0;
    const to = Math.min(start + FA_PER_PAGE, all.length);
    count.textContent = `${from}–${to} ${t('fa.of')} ${all.length} ${t('fa.guides')} · ${t('fa.page')} ${faState.page} ${t('fa.of')} ${pages}`;
  }
  const nav = document.getElementById('fa-pages');
  if(nav){
    let nums = '';
    for(let p=1; p<=pages; p++){
      nums += `<button type="button" class="page-num${p===faState.page?' current':''}" data-page="${p}" aria-label="${t('fa.page')} ${p}"${p===faState.page?' aria-current="page"':''}>${p}</button>`;
    }
    nav.innerHTML = pages>1
      ? `<button type="button" class="page-nav" id="fa-prev" ${faState.page<=1?'disabled':''} aria-label="${t('fa.prev')}">‹ ${t('fa.prev')}</button>${nums}<button type="button" class="page-nav" id="fa-next" ${faState.page>=pages?'disabled':''} aria-label="${t('fa.next')}">${t('fa.next')} ›</button>`
      : '';
    const go = (p)=>{
      faState.page = p;
      paintFirstAid();
      grid.scrollIntoView({behavior:'smooth', block:'start'});
    };
    const prev = document.getElementById('fa-prev');
    const next = document.getElementById('fa-next');
    if(prev) prev.addEventListener('click', ()=>go(faState.page-1));
    if(next) next.addEventListener('click', ()=>go(faState.page+1));
    nav.querySelectorAll('.page-num').forEach(b=>b.addEventListener('click', ()=>go(Number(b.dataset.page))));
  }
}
function initFirstAidList(){
  const search = document.getElementById('fa-search');
  if(search) search.addEventListener('input', ()=>{
    faState.q = search.value; faState.page = 1; paintFirstAid();
  });
  document.querySelectorAll('#fa-cats .chip').forEach(chip=>{
    chip.addEventListener('click', ()=>{
      faState.cat = chip.dataset.cat; faState.page = 1;
      document.querySelectorAll('#fa-cats .chip').forEach(c=>c.setAttribute('aria-pressed', c===chip?'true':'false'));
      paintFirstAid();
    });
  });
  paintFirstAid();
}

function pageFirstAidList(){
  return `
  <section class="page-hero container">
    <div class="breadcrumb"><a href="#/">${t('crumb.home')}</a> / ${t('nav.firstaid')}</div>
    <h1>${t('fa.title')}</h1>
    <p class="lead">${t('fa.lead')}</p>
    ${pageMedia(PAGE_ART.firstAid)}
    <div class="callout callout-red" style="max-width:760px; margin-top:28px;">
      ${icon('alert')}
      <div><strong>${t('fa.always')}</strong><p>${t('fa.always.d')}</p></div>
    </div>
  </section>
  <section class="band" style="padding-top:24px;">
    <div class="container">
      <div class="fa-tools">
        <div class="field" style="margin-bottom:12px;">
          <label for="fa-search">${t('fa.search')}</label>
          <input type="text" id="fa-search" placeholder="${t('fa.searchph')}" autocomplete="off" value="${String(faState.q||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}">
        </div>
        <div class="chips" id="fa-cats" role="group" aria-label="${t('fa.search')}">
          ${FA_CATS.map(c=>`<button type="button" class="chip${faState.cat===c?' active':''}" data-cat="${c}" aria-pressed="${faState.cat===c?'true':'false'}">${t('fa.cat.'+c)}</button>`).join('')}
        </div>
        <p class="small muted" id="fa-count" role="status" aria-live="polite" style="margin:12px 0 0;"></p>
      </div>
      <div class="grid grid-3" id="fa-grid" style="margin-top:16px;"></div>
      <nav class="pager" id="fa-pages" aria-label="${t('fa.page')}" style="margin-top:20px;"></nav>
    </div>
  </section>`;
}

function pageFirstAidDetail(id){
  const f = locFirstAidMeta().find(x=>x.id===id);
  if(!f) return page404();
  const steps = locFirstAidSteps(id);
  return `
  <section class="page-hero container">
    <div class="breadcrumb"><a href="#/">${t('crumb.home')}</a> / <a href="#/first-aid">${t('nav.firstaid')}</a> / ${f.title}</div>
    <div style="display:flex; align-items:center; gap:16px;">
      <div class="fa-icon" style="width:56px;height:56px;">${icon(f.icon,'icon-lg')}</div>
      <h1 style="margin-bottom:0;">${f.title}</h1>
    </div>
    <p class="lead">${f.summary}</p>
    <div class="callout callout-red" style="max-width:760px;">${icon('alert')}<div><strong>${t('fa.when')}</strong><p>${f.redflag}</p></div></div>
  </section>
  <section class="band" style="padding-top:24px;">
    <div class="container two-col">
      <div>
        <h2>${t('fa.signs')}</h2>
        <ul class="signs-list">
          ${locFirstAidSigns(id).map(s=>`<li>${s}</li>`).join('')}
        </ul>
        <h2 style="margin-top:28px;">${t('fa.steps')}</h2>
        <ol style="color:var(--text-soft); display:flex; flex-direction:column; gap:14px; padding-left:22px;">
          ${steps.map(st=>`<li style="padding-left:4px;">${st}</li>`).join('')}
        </ol>
      </div>
      <div class="card" style="position:sticky; top:100px;">
        <h3>${t('fa.need')}</h3>
        <p class="small">${t('fa.need.d')}</p>
        <div class="stack" style="gap:10px;">
          <a class="btn btn-emergency btn-block" href="tel:+2347062019538">${icon('phone','icon-sm')} Call 0706 201 9538</a>
          <a class="btn btn-primary btn-block" href="${waLink(WA_NUM,'Emergency: I need help with '+f.title)}" target="_blank" rel="noopener">${icon('whatsapp','icon-sm')} ${t('fa.whats')}</a>
          <a class="btn btn-outline btn-block" href="#/first-aid">${t('fa.back')}</a>
        </div>
      </div>
    </div>
  </section>`;
}

/* ---- Appointments (calendar) ---- */
let apptState = { viewYear:null, viewMonth:null, selectedDate:null, selectedSlot:null };
function pageAppointments(){
  const today = new Date();
  if(apptState.viewYear===null){ apptState.viewYear=today.getFullYear(); apptState.viewMonth=today.getMonth(); }
  return `
  <section class="page-hero container">
    <div class="breadcrumb"><a href="#/">${t('crumb.home')}</a> / ${t('nav.appts')}</div>
    <h1>${t('appt.title')}</h1>
    <p class="lead">${t('appt.lead')}</p>
    ${pageMedia(PAGE_ART.appointments)}
    <div class="callout callout-red" style="max-width:760px; margin-top:28px;">${icon('alert')}<div><strong>${t('emg.title')}</strong><p>${t('misc.emg.skip')} <a href="tel:+2347062019538" style="text-decoration:underline;">${t('misc.callnow')}</a> ${t('misc.or.open')} <a href="#/first-aid" style="text-decoration:underline;">${t('nav.firstaid')}</a>.</p></div></div>
  </section>
  <section class="band" style="padding-top:24px;">
    <div class="container two-col">
      <div>
        <h2 style="font-size:1.2rem;">${t('appt.step1')}</h2>
        <div class="cal" id="cal-root"></div>
        <div id="slots-wrap" style="margin-top:20px;"></div>
      </div>
      <div>
        <h2 style="font-size:1.2rem;">${t('appt.step2')}</h2>
        <form id="appt-form" novalidate>
          <div id="appt-alert" class="form-alert form-alert-error" role="alert" hidden></div>
          <div class="field">
            <label for="a-service">${t('appt.svc')}</label>
            <select id="a-service" required aria-describedby="a-service-err">
              <option value="">${t('appt.sel')}</option>
              ${locServices().map(s=>`<option value="${s.name}">${s.name}</option>`).join('')}
            </select>
            <div class="error-text" id="a-service-err">${t('appt.svc')}</div>
          </div>
          <div class="form-row">
            <div class="field">
              <label for="a-name">${t('appt.name')}</label>
              <input type="text" id="a-name" required minlength="2" autocomplete="name" aria-describedby="a-name-err">
              <div class="error-text" id="a-name-err">${t('appt.name')}</div>
            </div>
            <div class="field">
              <label for="a-phone">${t('appt.phone')}</label>
              <input type="tel" id="a-phone" required minlength="7" placeholder="0803 000 0000" autocomplete="tel" aria-describedby="a-phone-err">
              <div class="error-text" id="a-phone-err">${t('appt.phone')}</div>
            </div>
          </div>
          <div class="field">
            <label for="a-notes">${t('appt.notes')}</label>
            <textarea id="a-notes" rows="3" placeholder="${t('appt.notes.ph')}"></textarea>
          </div>
          <button type="submit" class="btn btn-primary btn-block" id="appt-submit">${t('appt.confirm')}</button>
          <p class="small muted" style="margin-top:10px;">${t('appt.subnote')}</p>
        </form>
        <div id="appt-confirm"></div>
      </div>
    </div>
  </section>`;
}
function renderCalendar(){
  const root = document.getElementById('cal-root');
  if(!root) return;
  const {viewYear, viewMonth} = apptState;
  const first = new Date(viewYear, viewMonth, 1);
  const startDow = first.getDay();
  const daysInMonth = new Date(viewYear, viewMonth+1, 0).getDate();
  const today = new Date(); today.setHours(0,0,0,0);
  const monthName = (()=>{ const loc = (typeof getLang==='function' && getLang()==='ha')?'ha':'en'; try{ return first.toLocaleString(loc, {month:'long', year:'numeric'}); }catch(e){ return first.toLocaleString('en', {month:'long', year:'numeric'}); } })();
  let cells = '';
  for(let i=0;i<startDow;i++) cells += `<span class="cal-day empty" aria-hidden="true"></span>`;
  for(let d=1; d<=daysInMonth; d++){
    const dateObj = new Date(viewYear, viewMonth, d); dateObj.setHours(0,0,0,0);
    const disabled = dateObj < today;
    const isToday = dateObj.getTime() === today.getTime();
    const iso = viewYear + '-' + String(viewMonth+1).padStart(2,'0') + '-' + String(d).padStart(2,'0');
    const isSel = apptState.selectedDate === iso;
    let full = iso;
    try{ full = dateObj.toLocaleDateString(getLang()==='ha'?'ha-NG':'en-GB',{weekday:'long', day:'numeric', month:'long', year:'numeric'}); }catch(e){}
    cells += `<button type="button" class="cal-day ${disabled?'disabled':''} ${isSel?'selected':''} ${isToday?'today':''}" ${disabled?'disabled':''} data-date="${iso}" aria-pressed="${isSel?'true':'false'}"${isToday?' aria-current="date"':''} aria-label="${full}${disabled?' (past)':''}">${d}</button>`;
  }
  root.innerHTML = `
    <div class="cal-head">
      <button type="button" id="cal-prev" aria-label="Previous month">${icon('chevron','icon-sm')}</button>
      <strong>${monthName}</strong>
      <button type="button" id="cal-next" aria-label="Next month" style="transform:rotate(180deg);">${icon('chevron','icon-sm')}</button>
    </div>
    <div class="cal-grid">
      ${['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=>`<div class="dow">${d}</div>`).join('')}
      ${cells}
    </div>`;
  document.getElementById('cal-prev').onclick = ()=>{ apptState.viewMonth--; if(apptState.viewMonth<0){apptState.viewMonth=11; apptState.viewYear--;} renderCalendar(); };
  document.getElementById('cal-next').onclick = ()=>{ apptState.viewMonth++; if(apptState.viewMonth>11){apptState.viewMonth=0; apptState.viewYear++;} renderCalendar(); };
  root.querySelectorAll('.cal-day[data-date]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      apptState.selectedDate = btn.dataset.date;
      apptState.selectedSlot = null;
      renderCalendar();
      renderSlots();
    });
  });
}
function slotGroups(){
  const groups = [
    {key:'morning', label:{en:'Morning · 8:00 – 11:30', ha:'Safe · 8:00 – 11:30', pcm:'Morning · 8:00 – 11:30'}, from:8, to:11},
    {key:'afternoon', label:{en:'Afternoon · 12:00 – 4:30', ha:'Rana · 12:00 – 4:30', pcm:'Afternoon · 12:00 – 4:30'}, from:12, to:16},
    {key:'evening', label:{en:'Evening · 5:00 – 7:30', ha:'Yamma · 5:00 – 7:30', pcm:'Evening · 5:00 – 7:30'}, from:17, to:19}
  ];
  const lang = (typeof getLang==='function') ? getLang() : 'en';
  return groups.map(g=>{
    const times = [];
    for(let h=g.from; h<=g.to; h++){ times.push(String(h).padStart(2,'0')+':00'); times.push(String(h).padStart(2,'0')+':30'); }
    const label = (g.label[lang] || g.label.en);
    return {key:g.key, label, times};
  });
}
function renderSlots(){
  const wrap = document.getElementById('slots-wrap');
  if(!wrap) return;
  if(!apptState.selectedDate){ wrap.innerHTML=''; return; }
  wrap.innerHTML = `<h3 style="font-size:1rem; margin-bottom:4px;" id="slots-heading">${t('appt.time')}</h3>`
    + slotGroups().map(g=>`<fieldset class="slot-group"><legend>${g.label}</legend><div class="slots" role="group" aria-label="${g.label}">${g.times.map(tm=>`<button type="button" class="slot ${apptState.selectedSlot===tm?'selected':''}" data-slot="${tm}" aria-pressed="${apptState.selectedSlot===tm?'true':'false'}">${tm}</button>`).join('')}</div></fieldset>`).join('')
    + `<p class="small muted" style="margin-top:8px;">${t('appt.emg.note')}</p>`;
  wrap.querySelectorAll('.slot').forEach(btn=>{
    btn.addEventListener('click', ()=>{ apptState.selectedSlot = btn.dataset.slot; renderSlots(); });
  });
}
function initAppointmentsPage(){
  renderCalendar();
  renderSlots();
  const form = document.getElementById('appt-form');
  const alertBox = document.getElementById('appt-alert');
  const paintField = (el, ok)=>{
    el.closest('.field').classList.toggle('has-error', !ok);
    el.setAttribute('aria-invalid', ok ? 'false' : 'true');
    return ok;
  };
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const service = document.getElementById('a-service');
    const name = document.getElementById('a-name');
    const phone = document.getElementById('a-phone');
    const problems = [];
    let valid = true;
    valid = paintField(service, service.value.trim().length>0) && valid;
    if(!service.value.trim()) problems.push(t('appt.svc'));
    valid = paintField(name, name.value.trim().length>=2) && valid;
    if(name.value.trim().length<2) problems.push(t('appt.name'));
    valid = paintField(phone, phone.value.trim().replace(/\D/g,'').length>=7) && valid;
    if(phone.value.trim().replace(/\D/g,'').length<7) problems.push(t('appt.phone'));
    if(!apptState.selectedDate){ valid=false; problems.push(t('appt.alert.date')); }
    if(alertBox){
      if(!valid){
        alertBox.hidden = false;
        alertBox.innerHTML = `<strong>${t('appt.alert.date') === problems[problems.length-1] ? t('appt.alert.date') : 'Please check the highlighted fields:'}</strong><ul>${problems.map(p=>`<li>${p}</li>`).join('')}</ul>`;
        alertBox.focus && alertBox.setAttribute('tabindex','-1');
        alertBox.focus && alertBox.focus({preventScroll:false});
      } else { alertBox.hidden = true; alertBox.innerHTML=''; }
    }
    if(!valid) return;
    const notes = document.getElementById('a-notes').value.trim();
    const msg = `Appointment request: Ahu-Osose Clinic%0A`+
      `Service: ${service.value}%0A`+
      `Name: ${name.value}%0A`+
      `Phone: ${phone.value}%0A`+
      `Date: ${apptState.selectedDate}%0A`+
      `Time: ${apptState.selectedSlot||'Any time'}%0A`+
      (notes?`Notes: ${notes}%0A`:'');
    const link = `https://wa.me/${WA_NUM}?text=${msg}`;
    const smsBody = `Appointment request: Ahu-Osose Clinic. Service: ${service.value}. Name: ${name.value}. Phone: ${phone.value}. Date: ${apptState.selectedDate}. Time: ${apptState.selectedSlot||'Any time'}.` + (notes?` Notes: ${notes}`:'');
    const saved = storeAdd('booking', `${service.value}, ${apptState.selectedDate} ${apptState.selectedSlot||''}`, `${name.value} / ${phone.value}${notes?' / '+notes:''}`);
    const payload = {ref:saved.ref, kind:'appointment', service:service.value, name:name.value, phone:phone.value, date:apptState.selectedDate, time:apptState.selectedSlot||'Any time', notes};
    postBackend(payload).then(r=>{ if(r.ok) markSynced(saved.ref); const st=document.getElementById('appt-sync'); if(st) st.textContent = r.ok?t('admin.synced'):t('admin.savefail'); });
    document.getElementById('appt-confirm').innerHTML = `
      <div class="confirm-box">
        <strong>${icon('check','icon-sm')} ${t('appt.done')}: ${saved.ref}</strong>
        <p class="small" style="margin-top:8px;">${t('appt.done.d')} <span id="appt-sync">${t('admin.saved')}</span>. ${t('admin.ref')}: <strong>${saved.ref}</strong></p>
        <a class="btn btn-primary btn-block" style="margin-top:6px;" href="${link}" target="_blank" rel="noopener">${icon('whatsapp','icon-sm')} ${t('appt.wa')}</a>
        <a class="btn btn-outline btn-block" style="margin-top:8px;" href="${smsLink(SMS_NUM, smsBody)}">${t('appt.sms')}</a>
        <button type="button" class="btn btn-outline btn-block" style="margin-top:8px;" id="appt-ics">Add to calendar (.ics)</button>
      </div>`;
    document.getElementById('appt-confirm').scrollIntoView({behavior:'smooth', block:'nearest'});
    document.getElementById('appt-ics').addEventListener('click', ()=>downloadICS({title:'Ahu-Osose: '+service.value, date:apptState.selectedDate, time:apptState.selectedSlot}));
  });
}

/* ---- Contact ---- */
function pageContact(){
  return `
  <section class="page-hero container">
    <div class="breadcrumb"><a href="#/">${t('crumb.home')}</a> / ${t('nav.contact')}</div>
    <h1>${t('contact.title')}</h1>
    <p class="lead">${t('contact.lead')}</p>
    ${pageMedia(PAGE_ART.contact)}
  </section>
  <section class="band" style="padding-top:20px;">
    <div class="container two-col">
      <div>
        <div class="grid grid-2" style="margin-bottom:30px;">
          <a class="card" style="text-decoration:none; color:inherit;" href="tel:+2347062019538">
            <div class="service-icon">${icon('phone')}</div><h3>${t('contact.call')}</h3><p class="small">0706 201 9538<br>0901 397 0902</p>
          </a>
          <a class="card" style="text-decoration:none; color:inherit;" href="https://wa.me/${WA_NUM}" target="_blank" rel="noopener">
            <div class="service-icon">${icon('whatsapp')}</div><h3>${t('contact.wa')}</h3><p class="small">${t('contact.wa.d')}</p>
          </a>
          <a class="card" style="text-decoration:none; color:inherit;" href="mailto:care@ahuososeclinic.ng">
            <div class="service-icon">${icon('clipboard')}</div><h3>${t('contact.email')}</h3><p class="small">care@ahuososeclinic.ng<br><span class="muted">${t('contact.email.d')}</span></p>
          </a>
          <div class="card">
            <div class="service-icon">${icon('telegram')}</div><h3>${t('contact.telegram')}</h3><p class="small muted">${t('contact.soon')}</p>
          </div>
          <a class="card" style="text-decoration:none; color:inherit;" href="https://www.google.com/maps/search/?api=1&query=Mission+City+Auta-Balefi+Karu+LGA+Nasarawa+State" target="_blank" rel="noopener">
            <div class="service-icon">${icon('pin')}</div><h3>${t('contact.visit')}</h3><p class="small">Mission City, Auta-Balefi, Karu LGA, Nasarawa State</p>
          </a>
        </div>
        <h2 style="font-size:1.2rem;">${t('contact.form.t')}</h2>
        <form id="contact-form" novalidate>
          <div id="contact-alert" class="form-alert form-alert-error" role="alert" hidden></div>
          <div class="field">
            <label for="c-subject">${t('contact.subj')}</label>
            <select id="c-subject" required aria-describedby="c-subject-err">
              <option value="">${t('contact.opt')}</option>
              <option>${t('contact.opt1')}</option>
              <option>${t('contact.opt2')}</option>
              <option>${t('contact.opt3')}</option>
              <option>${t('contact.opt4')}</option>
            </select>
            <div class="error-text" id="c-subject-err">${t('contact.subj')}</div>
          </div>
          <div class="form-row">
            <div class="field"><label for="c-name">${t('contact.name')}</label><input type="text" id="c-name" required minlength="2" autocomplete="name" aria-describedby="c-name-err"><div class="error-text" id="c-name-err">${t('contact.name')}</div></div>
            <div class="field"><label for="c-phone">${t('contact.phone')}</label><input type="tel" id="c-phone" required minlength="7" autocomplete="tel" aria-describedby="c-phone-err"><div class="error-text" id="c-phone-err">${t('contact.phone')}</div></div>
          </div>
          <div class="field"><label for="c-msg">${t('contact.msg')}</label><textarea id="c-msg" rows="4" required minlength="5" aria-describedby="c-msg-err"></textarea><div class="error-text" id="c-msg-err">${t('contact.msg')}</div></div>
          <div class="field">
            <label>${t('contact.priv.t')} (optional)</label>
            <div id="rating" style="display:flex; gap:8px;" role="radiogroup" aria-label="Rate">
              ${[1,2,3,4,5].map(n=>`<button type="button" class="btn btn-outline btn-sm rate-btn" data-val="${n}" aria-pressed="false">${n}</button>`).join('')}
            </div>
          </div>
          <button type="submit" class="btn btn-primary btn-block">${t('contact.send')}</button>
        </form>
        <div id="contact-confirm"></div>
      </div>
      <div class="card">
        <h3>${t('contact.hours.t')}</h3>
        <p class="small">${t('contact.hours.d')}</p>
        <h3 style="margin-top:20px;">${t('contact.before.t')}</h3>
        <p class="small">${t('contact.before.d')}</p>
        <div class="callout callout-green" style="margin-top:16px;">${icon('check')}<div><strong>${t('contact.priv.t')}</strong><p>${t('contact.priv.d')} <a href="#/privacy" style="text-decoration:underline;">${t('priv.title')}</a>.</p></div></div>
      </div>
    </div>
  </section>`;
}
function initContactPage(){
  let rating = 0;
  document.querySelectorAll('.rate-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      rating = Number(btn.dataset.val);
      document.querySelectorAll('.rate-btn').forEach(b=>{
        const active = Number(b.dataset.val) <= rating;
        b.classList.toggle('btn-gold', active);
        b.classList.toggle('btn-outline', !active);
        b.setAttribute('aria-pressed', active?'true':'false');
      });
    });
  });
  const form = document.getElementById('contact-form');
  const alertBox = document.getElementById('contact-alert');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    let valid = true;
    const problems = [];
    const checks = [
      ['c-subject', t('contact.subj')], ['c-name', t('contact.name')],
      ['c-phone', t('contact.phone')], ['c-msg', t('contact.msg')]
    ];
    checks.forEach(([id,label])=>{
      const el = document.getElementById(id);
      const need = el.tagName==='SELECT'?1:(id==='c-phone'?7:(id==='c-msg'?5:2));
      const ok = el.value.trim().length >= need;
      el.closest('.field').classList.toggle('has-error', !ok);
      el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if(!ok){ valid = false; problems.push(label); }
    });
    if(alertBox){
      if(!valid){
        alertBox.hidden = false;
        alertBox.innerHTML = `<strong>Please check the highlighted fields:</strong><ul>${problems.map(p=>`<li>${p}</li>`).join('')}</ul>`;
        alertBox.setAttribute('tabindex','-1'); alertBox.focus({preventScroll:false});
      } else { alertBox.hidden = true; alertBox.innerHTML=''; }
    }
    if(!valid) return;
    const subject = document.getElementById('c-subject').value;
    const name = document.getElementById('c-name').value;
    const phone = document.getElementById('c-phone').value;
    const msg = document.getElementById('c-msg').value;
    const text = `Website message: ${subject}%0AName: ${name}%0APhone: ${phone}%0AMessage: ${msg}` + (rating?`%0ARating: ${rating}/5`:'');
    const link = `https://wa.me/${WA_NUM}?text=${text}`;
    const saved = storeAdd('message', `${subject}: ${name}`, `${phone} / ${msg}${rating?' / '+rating+'/5':''}`);
    postBackend({ref:saved.ref, kind:'message', subject, name, phone, msg, rating}).then(r=>{ if(r.ok) markSynced(saved.ref); const st=document.getElementById('contact-sync'); if(st) st.textContent = r.ok?t('admin.synced'):t('admin.savefail'); });
    document.getElementById('contact-confirm').innerHTML = `
      <div class="confirm-box">
        <strong>${icon('check','icon-sm')} ${t('contact.one')}: ${saved.ref}</strong>
        <p class="small" style="margin-top:8px;">${t('contact.one.d')} <span id="contact-sync">${t('admin.saved')}</span>.</p>
        <a class="btn btn-primary btn-block" href="${link}" target="_blank" rel="noopener">${icon('whatsapp','icon-sm')} ${t('appt.wa')}</a>
        <a class="btn btn-outline btn-block" style="margin-top:8px;" href="${smsLink(SMS_NUM, `Website message: ${subject}. Name: ${name}. Phone: ${phone}. Message: ${msg}`)}">${t('appt.sms')}</a>
      </div>`;
    document.getElementById('contact-confirm').scrollIntoView({behavior:'smooth', block:'nearest'});
  });
}

function pageFAQ(){
  return `
  <section class="page-hero container">
    <div class="breadcrumb"><a href="#/">${t('crumb.home')}</a> / ${t('nav.faq')}</div>
    <h1>${t('faq.title')}</h1>
  </section>
  <section class="band" style="padding-top:10px;">
    <div class="container" style="max-width:760px;">
      ${locFaqs().map((f,i)=>`
        <div class="faq-item" data-i="${i}">
          <button class="faq-q" type="button" aria-expanded="false" aria-controls="faq-a-${i}" id="faq-q-${i}">${f.q}<span class="chev" aria-hidden="true">${icon('chevron','icon-sm')}</span></button>
          <div class="faq-a" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}"><div><p>${f.a}</p></div></div>
        </div>`).join('')}
    </div>
  </section>`;
}
function initFAQPage(){
  document.querySelectorAll('.faq-item').forEach(item=>{
    const btn = item.querySelector('.faq-q');
    btn.addEventListener('click', ()=>{
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(o=>{
        o.classList.remove('open');
        const b = o.querySelector('.faq-q');
        if(b) b.setAttribute('aria-expanded','false');
      });
      if(!isOpen){ item.classList.add('open'); btn.setAttribute('aria-expanded','true'); }
      else { btn.setAttribute('aria-expanded','false'); }
    });
  });
}

function pagePrivacy(){
  return `
  <section class="page-hero container">
    <div class="breadcrumb"><a href="#/">${t('crumb.home')}</a> / ${t('priv.title')}</div>
    <h1>${t('priv.title')}</h1>
  </section>
  <section class="band" style="padding-top:10px;">
    <div class="container" style="max-width:760px;">
      <p>${t('priv.b1')}</p>
      <p>${t('priv.b2')}</p>
      <p>${t('priv.b3')}</p>
      <p>${t('priv.b4')}</p>
      <p><a href="#/contact" style="text-decoration:underline;">${t('nav.contact')}</a>.</p>
    </div>
  </section>`;
}
function pageTerms(){
  return `
  <section class="page-hero container">
    <div class="breadcrumb"><a href="#/">${t('crumb.home')}</a> / ${t('terms.title')}</div>
    <h1>${t('terms.title')}</h1>
  </section>
  <section class="band" style="padding-top:10px;">
    <div class="container" style="max-width:760px;">
      <p>${t('terms.b1')}</p>
      <p>${t('terms.b2')}</p>
      <p>${t('terms.b3')}</p>
    </div>
  </section>`;
}

function fmtDate(d){ const loc = (typeof getLang==='function' && getLang()==='ha')?'ha':'en-GB'; try{ return d.toLocaleDateString(loc,{day:'numeric',month:'short',year:'numeric'}); }catch(e){ return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}); } }

/* ---- Phase 4: local request store + optional backend POST ---- */
function storeGet(){ try{ return JSON.parse(localStorage.getItem('ahu-requests')||'[]'); }catch(e){ return []; } }
function storeSet(rows){ try{ localStorage.setItem('ahu-requests', JSON.stringify(rows)); }catch(e){} }
function storeAdd(type, summary, detail){
  const rows = storeGet();
  const ref = 'AHU-' + new Date().getFullYear() + '-' + String(rows.length+1).padStart(4,'0');
  const row = {ref, type, summary, detail, status:'pending', created:new Date().toISOString(), synced:false};
  rows.unshift(row); storeSet(rows); return row;
}
function storeUpdate(ref, status){ const rows = storeGet().map(r=>r.ref===ref?Object.assign({},r,{status}):r); storeSet(rows); }
function storeClear(){ storeSet([]); }
function postBackend(payload){
  try{
    const url = (typeof BACKEND!=='undefined' && BACKEND.formEndpoint) ? BACKEND.formEndpoint : '';
    if(!url) return Promise.resolve({ok:false, skipped:true});
    return fetch(url, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)}).then(r=>({ok:r.ok})).catch(()=>({ok:false}));
  }catch(e){ return Promise.resolve({ok:false}); }
}
function markSynced(ref){ const rows = storeGet().map(r=>r.ref===ref?Object.assign({},r,{synced:true}):r); storeSet(rows); }
function downloadICS({title, date, time}){
  try{
    const dt = (date||'').replace(/-/g,'') + 'T' + (time||'09:00').replace(':','') + '00';
    const ics = ['BEGIN:VCALENDAR','VERSION:2.0','BEGIN:VEVENT','UID:'+Date.now()+'@ahuosose','DTSTAMP:'+dt,'DTSTART:'+dt,'SUMMARY:'+title,'LOCATION:Ahu-Osose Clinic, Auta-Balefi','END:VEVENT','END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));
    a.download = 'ahuosose-appointment.ics'; a.click();
  }catch(e){}
}
function addDays(base,n){ const d=new Date(base); d.setDate(d.getDate()+n); return d; }

function pageMaternity(){
  return `
  <section class="page-hero container">
    <div class="breadcrumb"><a href="#/">${t('crumb.home')}</a> / ${t('nav.mothers')}</div>
    <h1>${t('mat.title')}</h1>
    <p class="lead">${t('mat.lead')}</p>
    <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:8px;">
      <a class="btn btn-primary" href="#/appointments">${t('mat.book')}</a>
      <a class="btn btn-outline" href="#/fees">${t('mat.fees')}</a>
    </div>
    ${pageMedia(PAGE_ART.maternity)}
  </section>
  <section class="band" style="padding-top:24px;">
    <div class="container two-col">
      <div>
        <h2 style="font-size:1.25rem;">${t('mat.edd')}</h2>
        <div class="card">
          <div class="field">
            <label for="lmp">${t('mat.lmp')}</label>
            <input type="date" id="lmp" max="${new Date().toISOString().slice(0,10)}">
            <div class="hint">${t('mat.hint')}</div>
          </div>
          <div id="edd-out" class="small muted">${t('mat.enter')}</div>
        </div>
        <h2 style="font-size:1.25rem; margin-top:28px;">${t('mat.anc')}</h2>
        <div class="fee-table">
          ${locAnc().map((a,i)=>`<div class="fee-row"><span><strong>${i+1}.</strong> ${a.when}<br><span class="small muted">${a.focus}</span></span></div>`).join('')}
        </div>
      </div>
      <div>
        <div class="card">
          <h3>${t('mat.plan.t')}</h3>
          <p class="small">${t('mat.plan.d')}</p>
          <ul class="small" style="color:var(--text-soft);">
            <li>${t('mat.plan.1')}</li>
            <li>${t('mat.plan.2')}</li>
            <li>${t('mat.plan.3')}</li>
          </ul>
          <div class="stack" style="gap:10px; margin-top:10px;">
            <a class="btn btn-primary btn-block" href="${waLink(WA_NUM,'Hello Ahu-Osose Clinic, I want a delivery-package quote. My due date is: ___')} " target="_blank" rel="noopener">${t('mat.quote')}</a>
            <a class="btn btn-outline btn-block" href="#/services/antenatal">${t('mat.aboutanc')}</a>
          </div>
        </div>
        <div class="callout callout-red" style="margin-top:16px;">${icon('alert')}<div><strong>${t('mat.danger.t')}</strong><p>${t('mat.danger.d')}</p></div></div>
      </div>
    </div>
  </section>`;
}
function initMaternityPage(){
  const lmp = document.getElementById('lmp');
  const out = document.getElementById('edd-out');
  if(!lmp || !out) return;
  lmp.addEventListener('change', ()=>{
    if(!lmp.value){ out.textContent=t('mat.enter'); return; }
    const base = new Date(lmp.value+'T00:00:00');
    if(isNaN(base)){ out.textContent=t('mat.enter'); return; }
    const edd = addDays(base,280);
    const today = new Date(); today.setHours(0,0,0,0);
    const gestDays = Math.floor((today-base)/86400000);
    const gestW = Math.floor(gestDays/7), gestD = gestDays%7;
    let msg;
    if(gestDays<0) msg=t('mat.msg.future');
    else if(gestDays>300) msg=t('mat.msg.over');
    else msg=`<strong>${t('mat.msg.due')}: ${fmtDate(edd)}</strong><br>${gestW}w ${gestD}d. ${t('mat.anc')}.`;
    out.innerHTML = msg + `<div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap;"><a class="btn btn-primary btn-sm" href="${waLink(WA_NUM,'Hello Ahu-Osose Clinic, my LMP was '+lmp.value+' and my due date is about '+edd.toISOString().slice(0,10)+'. I want to book antenatal.')}" target="_blank" rel="noopener">${t('mat.msg.send')}</a></div>`;
  });
}

function pageChildHealth(){
  return `
  <section class="page-hero container">
    <div class="breadcrumb"><a href="#/">${t('crumb.home')}</a> / ${t('nav.children')}</div>
    <h1>${t('child.title')}</h1>
    <p class="lead">${t('child.lead')}</p>
    <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:8px;">
      <a class="btn btn-primary" href="#/appointments">${t('child.book')}</a>
      <a class="btn btn-outline" href="#/services/immunization">${t('child.imm')}</a>
    </div>
    ${pageMedia(PAGE_ART.childHealth)}
  </section>
  <section class="band" style="padding-top:24px;">
    <div class="container two-col">
      <div>
        <h2 style="font-size:1.25rem;">${t('child.vax.t')}</h2>
        <div class="card">
          <div class="field">
            <label for="dob">${t('child.dob')}</label>
            <input type="date" id="dob" max="${new Date().toISOString().slice(0,10)}">
            <div class="hint">${t('child.hint')}</div>
          </div>
          <div id="epi-out"></div>
        </div>
        <p class="small muted" style="margin-top:10px;">${t('child.free')}</p>
      </div>
      <div>
        <div class="card">
          <h3>${t('child.danger.t')}</h3>
          <ul class="small" style="color:var(--text-soft); margin-bottom:0;">
            ${locNewborn().map(d=>`<li>${d}</li>`).join('')}
          </ul>
          <div class="stack" style="gap:10px; margin-top:12px;">
            <a class="btn btn-emergency btn-block" href="tel:+2347062019538">${icon('phone','icon-sm')} Call 0706 201 9538</a>
            <a class="btn btn-outline btn-block" href="#/first-aid/seizure">Fits / fever fits</a>
          </div>
        </div>
        <div class="card" style="margin-top:16px;">
          <h3>${t('child.growth.t')}</h3>
          <p class="small">${t('child.growth.d')}</p>
          <a class="btn btn-outline btn-block" href="${waLink(WA_NUM,'Hello Ahu-Osose Clinic, I want nutrition and growth advice for my child aged: ___')}" target="_blank" rel="noopener">${t('child.nut')}</a>
        </div>
      </div>
    </div>
  </section>`;
}
function initChildHealthPage(){
  const dob = document.getElementById('dob');
  const out = document.getElementById('epi-out');
  if(!dob || !out) return;
  const paint = ()=>{
    if(!dob.value){ out.innerHTML='<p class="small muted">'+t('child.enter')+'</p>'; return; }
    const base = new Date(dob.value+'T00:00:00');
    if(isNaN(base)){ out.innerHTML='<p class="small">'+t('child.enter')+'</p>'; return; }
    const today = new Date(); today.setHours(0,0,0,0);
    out.innerHTML = '<div class="fee-table">' + EPI_SCHEDULE.map(s=>{
      const due = addDays(base, s.dayOffset);
      const state = due > today ? fmtDate(due) : fmtDate(due);
      return `<div class="fee-row"><span><strong>${s.at}</strong><br><span class="small muted">${s.vaccines.join(' · ')}</span></span><strong>${state}</strong></div>`;
    }).join('') + '</div>' +
    `<div style="margin-top:10px;"><a class="btn btn-primary btn-sm" href="${waLink(WA_NUM,'Hello Ahu-Osose Clinic, my child was born on '+dob.value+'. Please confirm which vaccines are due.')}" target="_blank" rel="noopener">${t('child.confirm')}</a></div>`;
  };
  dob.addEventListener('change', paint);
  paint();
}

function pageOutreach(){
  return `
  <section class="page-hero container">
    <div class="breadcrumb"><a href="#/">${t('crumb.home')}</a> / ${t('nav.outreach')}</div>
    <h1>${t('out.title')}</h1>
    <p class="lead">${t('out.lead')}</p>
    ${pageMedia(PAGE_ART.outreach)}
    <div class="callout callout-green" style="max-width:760px;">${icon('check')}<div><strong>${t('out.nodata.t')}</strong><p>Save our line <a href="tel:${SMS_NUM}" style="text-decoration:underline;">${SMS_NUM}</a>. SMS <em>"HELP + your location within Karu LGA, Nasarawa"</em>.</p></div></div>
  </section>
  <section class="band" style="padding-top:24px;">
    <div class="container two-col">
      <div>
        <div class="fee-table">
          ${locOutreach().map(o=>`<div class="fee-row"><span><strong>${o.place}</strong><br><span class="small muted">${o.date}: ${o.detail}</span></span></div>`).join('')}
        </div>
        <p class="small muted" style="margin-top:10px;">${t('out.note')}</p>
      </div>
      <div>
        <div class="card">
          <h3>${t('out.rem.t')}</h3>
          <p class="small">${t('out.rem.d')}</p>
          <div class="stack" style="gap:10px;">
            <a class="btn btn-primary btn-block" href="${waLink(WA_NUM,'Hello Ahu-Osose Clinic, remind me about the next immunization day. My village is: ___')}" target="_blank" rel="noopener">${t('out.wa')}</a>
            <a class="btn btn-outline btn-block" href="${smsLink(SMS_NUM,'Hello Ahu-Osose Clinic, remind me about immunization day. My village is: ')}">${t('out.sms')}</a>
            <a class="btn btn-outline btn-block" href="${smsLink(SMS_NUM,'HELP. Village: . Need: ')}">${t('out.help')}</a>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function currentTheme(){
  try{
    const saved = localStorage.getItem('ahu-theme');
    if(saved==='dark'||saved==='light') return saved;
  }catch(e){}
  return 'auto';
}
function paintTheme(){
  const mode = currentTheme();
  const root = document.documentElement;
  if(mode==='dark') root.setAttribute('data-theme','dark');
  else if(mode==='light') root.setAttribute('data-theme','light');
  else root.removeAttribute('data-theme');
  const btn = document.getElementById('theme-toggle');
  if(btn){
    const label = mode==='dark' ? 'Dark mode: on' : mode==='light' ? 'Dark mode: off' : 'Dark mode: auto';
    btn.textContent = label;
    btn.setAttribute('aria-pressed', mode==='dark' ? 'true' : 'false');
  }
}
function applyPrefs(){
  try{
    const lang = getLang();
    document.documentElement.lang = lang==='ha'?'ha':lang==='pcm'?'pcm':'en';
    const sel = document.getElementById('lang-select');
    if(sel && sel.value!==lang) sel.value = lang;
    const navMap = {'/':'nav.home','/about':'nav.about','/services':'nav.services','/maternity':'nav.mothers','/child-health':'nav.children','/fees':'nav.fees','/first-aid':'nav.firstaid','/team':'nav.team','/appointments':'nav.appts','/contact':'nav.contact'};
    document.querySelectorAll('nav.primary-nav a').forEach(a=>{
      const k = navMap[a.getAttribute('data-route')];
      if(k) a.textContent = t(k);
    });
    document.querySelectorAll('nav.primary-nav .nav-parent').forEach(btn=>{
      const id = btn.getAttribute('aria-controls');
      if(id==='nav-sub-care') btn.childNodes[0].textContent = t('nav.mothers') + ' & ' + t('nav.children') + ' ';
      if(id==='nav-sub-about') btn.childNodes[0].textContent = t('nav.about') + ' & ' + t('nav.contact') + ' ';
    });
    const drawerMap = {'#/':'nav.home','#/about':'nav.about','#/services':'nav.services','#/maternity':'nav.mothers','#/child-health':'nav.children','#/fees':'nav.fees','#/first-aid':'nav.firstaid','#/team':'nav.team','#/appointments':'nav.appts','#/outreach':'nav.outreach','#/contact':'nav.contact','#/faq':'nav.faq'};
    document.querySelectorAll('#mobile-drawer .drawer-panel a:not(.btn)').forEach(a=>{
      const href = a.getAttribute('href');
      const k = drawerMap[href];
      if(k) a.textContent = t(k);
    });
    document.querySelectorAll('#utility-bar .util-label').forEach(el=>{ el.textContent = t('util.rural'); });
    document.querySelectorAll('#utility-bar .util-link').forEach(el=>{ el.textContent = t('util.outreach'); });
    document.querySelectorAll('#utility-bar [data-i18n="util.lang"]').forEach(el=>{ el.textContent = t('util.lang') + ' '; });
    if(localStorage.getItem('ahu-lowdata')==='1'){ document.body.classList.add('low-data'); }
    if(localStorage.getItem('ahu-bigtext')==='1'){ document.body.classList.add('large-text'); }
    const lowWord = {en:'Low-data mode', ha:'Yanayin adana data', pcm:'Low-data mode'}[(typeof getLang==='function')?getLang():'en'] || 'Low-data mode';
    const bigWord = {en:'Large text', ha:'Babban rubutu', pcm:'Big text'}[(typeof getLang==='function')?getLang():'en'] || 'Large text';
    const onWord = {en:'on', ha:'a kunne', pcm:'on'}[(typeof getLang==='function')?getLang():'en'] || 'on';
    const offWord = {en:'off', ha:'a kashe', pcm:'off'}[(typeof getLang==='function')?getLang():'en'] || 'off';
    const ld = document.getElementById('lowdata-toggle');
    if(ld){ const on = document.body.classList.contains('low-data'); ld.textContent = lowWord + ': ' + (on?onWord:offWord); ld.setAttribute('aria-pressed', on?'true':'false'); }
    const bt = document.getElementById('largetext-toggle');
    if(bt){ const on = document.body.classList.contains('large-text'); bt.textContent = bigWord + ': ' + (on?onWord:offWord); bt.setAttribute('aria-pressed', on?'true':'false'); }
    paintTheme();
  }catch(e){}
}

function pageAdmin(){
  return `
  <section class="page-hero container">
    <div class="breadcrumb"><a href="#/">${t('crumb.home')}</a> / Staff</div>
    <h1>${t('admin.title')}</h1>
    <p class="lead">${t('admin.lead')}</p>
    <div class="callout callout-blue" role="note" aria-label="Prototype storage notice" style="max-width:760px; margin-top:14px;">
      ${icon('shieldCheck')}
      <div><strong>Prototype notice: no real patient data here.</strong><p>Requests on this page are stored <strong>locally in this browser only</strong> unless <code>BACKEND.formEndpoint</code> is configured${(typeof BACKEND!=='undefined' && BACKEND.formEndpoint) ? ' (a backend endpoint IS configured; submissions are also posted there)' : ' (no backend endpoint is configured right now)'}. Do not enter sensitive health information (no PHI) into this demo queue.</p></div>
    </div>
  </section>
  <section class="band" style="padding-top:24px;">
    <div class="container" style="max-width:960px;">
      <div class="card" id="admin-gate">
        <h3>${t('admin.pin.t')}</h3>
        <div class="form-row" style="align-items:end;">
          <div class="field" style="margin:0;"><label for="admin-pin">${t('admin.pin.t')}</label><input type="password" id="admin-pin" placeholder="${t('admin.pin.ph')}" autocomplete="off"></div>
          <button type="button" class="btn btn-primary" id="admin-open">${t('admin.open')}</button>
        </div>
        <p class="small muted" id="admin-err" style="margin-top:8px;"></p>
      </div>
      <div id="admin-list" hidden>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;" role="group" aria-label="Filter">
          <button type="button" class="btn btn-outline btn-sm" data-f="all">${t('admin.all')}</button>
          <button type="button" class="btn btn-outline btn-sm" data-f="pending">${t('admin.pending')}</button>
          <button type="button" class="btn btn-outline btn-sm" data-f="confirmed">${t('admin.confirmed')}</button>
          <button type="button" class="btn btn-outline btn-sm" data-f="cancelled">${t('admin.cancelled')}</button>
          <span style="flex:1;"></span>
          <button type="button" class="btn btn-outline btn-sm" id="admin-export">${t('admin.export')}</button>
          <button type="button" class="btn btn-outline btn-sm" id="admin-clear">${t('admin.clear')}</button>
        </div>
        <div class="fee-table" id="admin-rows"></div>
        <p class="small muted" style="margin-top:10px;">${(typeof BACKEND!=='undefined' && BACKEND.endpointNote) ? BACKEND.endpointNote : ''}</p>
      </div>
    </div>
  </section>`;
}
let adminFilter = 'all';
function paintAdmin(){
  const rows = storeGet().filter(r=>adminFilter==='all'||r.status===adminFilter);
  const el = document.getElementById('admin-rows');
  if(!el) return;
  if(!rows.length){ el.innerHTML = `<div class="fee-row"><span>${t('admin.empty')}</span></div>`; return; }
  el.innerHTML = rows.map(r=>`
    <div class="fee-row" style="align-items:start;">
      <span><strong>${r.ref}</strong> · ${r.type==='booking'?t('admin.bookings'):t('admin.messages')} · ${r.status}${r.synced?' · ✓':''}<br>
      <span class="small muted">${r.created.slice(0,10)}: ${r.summary}<br>${r.detail}</span></span>
      <span style="display:flex; gap:6px; flex-wrap:wrap; justify-content:flex-end;">
        <button type="button" class="btn btn-outline btn-sm" data-act="confirmed" data-ref="${r.ref}">${t('admin.confirm')}</button>
        <button type="button" class="btn btn-outline btn-sm" data-act="cancelled" data-ref="${r.ref}">${t('admin.cancel')}</button>
        <button type="button" class="btn btn-outline btn-sm" data-act="pending" data-ref="${r.ref}">${t('admin.reopen')}</button>
      </span>
    </div>`).join('');
  el.querySelectorAll('button[data-act]').forEach(b=>b.addEventListener('click', ()=>{ storeUpdate(b.dataset.ref, b.dataset.act); paintAdmin(); }));
}
function initAdminPage(){
  const open = ()=>{
    const v = (document.getElementById('admin-pin')||{}).value||'';
    const pin = (typeof BACKEND!=='undefined' && BACKEND.adminPin) ? BACKEND.adminPin : '1234';
    if(v===pin){
      document.getElementById('admin-gate').hidden = true;
      document.getElementById('admin-list').hidden = false;
      paintAdmin();
    } else {
      document.getElementById('admin-err').textContent = t('admin.wrong');
    }
  };
  document.getElementById('admin-open').addEventListener('click', open);
  document.querySelectorAll('#admin-list [data-f]').forEach(b=>b.addEventListener('click', ()=>{ adminFilter=b.dataset.f; paintAdmin(); }));
  document.getElementById('admin-export').addEventListener('click', ()=>{
    const rows = storeGet();
    const csv = ['ref,type,status,created,summary,detail'].concat(rows.map(r=>[r.ref,r.type,r.status,r.created,'"'+String(r.summary).replace(/"/g,'""')+'"','"'+String(r.detail).replace(/"/g,'""')+'"'].join(','))).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
    a.download = 'ahuosose-requests.csv'; a.click();
  });
  document.getElementById('admin-clear').addEventListener('click', ()=>{ if(confirm('Clear all saved requests on this device?')){ storeClear(); paintAdmin(); } });
}

/* ---- Full-screen cinema intro: muted autoplay background video + looping stills ---- */
function enforceBackgroundVideo(el){
  if(!el || el.tagName!=='VIDEO') return;
  el.autoplay = true;
  el.muted = true;
  try{ el.defaultMuted = true; }catch(e){}
  el.loop = true;
  el.controls = false;
  el.removeAttribute('controls');
  el.setAttribute('autoplay','');
  el.setAttribute('muted','');
  el.setAttribute('loop','');
  el.setAttribute('playsinline','');
  el.setAttribute('disablepictureinpicture','');
  const p = el.play && el.play();
  if(p && p.catch) p.catch(()=>{});
}
/* Keep every background video muted, looping, inline, and control-free. */
function enforceAllBackgroundVideos(scope){
  const host = scope || document;
  host.querySelectorAll('video').forEach(enforceBackgroundVideo);
}
function initHomeSlideshow(){
  const root = document.getElementById('hero-slides');
  if(!root) { enforceAllBackgroundVideos(); return; }
  /* Defensive: no visible playback controls ever remain in the hero. */
  root.querySelectorAll('#slideshow-toggle, #cinema-prev, #cinema-next, .cinema-controls, .cinema-progress, .dot').forEach(el=>el.remove());
  enforceAllBackgroundVideos(root);
  const slides = Array.from(root.querySelectorAll('.cinema-slide, .slide'));
  const caption = document.getElementById('cinema-caption');
  if(!slides.length) return;
  /* If the MP4 is missing, the stills keep looping behind the video poster. */
  const video = root.querySelector('video.cinema-video');
  if(video){
    video.addEventListener('error', ()=>{ video.style.display='none'; }, true);
    const src = video.querySelector('source');
    if(src) src.addEventListener('error', ()=>{ video.style.display='none'; });
  }
  let index = 0;
  const DURATION = 5500;
  function show(n){
    index = (n + slides.length) % slides.length;
    slides.forEach((s,i)=>{
      const on = i===index;
      s.classList.toggle('active', on);
      if(on){ s.style.zIndex = '1'; void s.offsetWidth; }
      else { s.style.zIndex = '0'; }
    });
    if(caption && typeof HERO_SLIDES!=='undefined' && HERO_SLIDES[index]){
      const key = HERO_SLIDES[index].capKey || HERO_SLIDES[index].altKey;
      caption.textContent = t(key);
    }
  }
  show(0);
  setInterval(()=>show(index+1), DURATION);
}

function page404(){
  return `<section class="container page-404">
    <h1>Page not found</h1><p class="lead center">Let's get you back on track.</p>
    <a class="btn btn-primary" href="#/">Return home</a>
  </section>`;
}

/* ============ ROUTER ============ */
const routes = [
  {re:/^\/$/, render:()=>pageHome(), title:'Ahu-Osose Clinic & Maternity: Home', after:initHomeSlideshow},
  {re:/^\/about$/, render:()=>pageAbout(), title:'About Us: Ahu-Osose Clinic'},
  {re:/^\/services$/, render:()=>pageServicesList(), title:'Our Services: Ahu-Osose Clinic'},
  {re:/^\/services\/([\w-]+)$/, render:(m)=>pageServiceDetail(m[1]), title:'Service: Ahu-Osose Clinic'},
  {re:/^\/fees$/, render:()=>pageFees(), title:'Fees & Insurance: Ahu-Osose Clinic'},
  {re:/^\/maternity$/, render:()=>pageMaternity(), title:'Pregnancy & Delivery: Ahu-Osose Clinic', after:initMaternityPage},
  {re:/^\/child-health$/, render:()=>pageChildHealth(), title:'Child Health & Immunization: Ahu-Osose Clinic', after:initChildHealthPage},
  {re:/^\/outreach$/, render:()=>pageOutreach(), title:'Community Outreach: Ahu-Osose Clinic'},
  {re:/^\/admin$/, render:()=>pageAdmin(), title:'Staff Queue: Ahu-Osose Clinic', after:initAdminPage},
  {re:/^\/team$/, render:()=>pageTeam(), title:'Our Team: Ahu-Osose Clinic'},
  {re:/^\/first-aid$/, render:()=>pageFirstAidList(), title:'First Aid Guide: Ahu-Osose Clinic', after:initFirstAidList},
  {re:/^\/first-aid\/([\w-]+)$/, render:(m)=>pageFirstAidDetail(m[1]), title:'First Aid: Ahu-Osose Clinic'},
  {re:/^\/appointments$/, render:()=>pageAppointments(), title:'Book an Appointment: Ahu-Osose Clinic', after:initAppointmentsPage},
  {re:/^\/contact$/, render:()=>pageContact(), title:'Contact Us: Ahu-Osose Clinic', after:initContactPage},
  {re:/^\/faq$/, render:()=>pageFAQ(), title:'FAQs: Ahu-Osose Clinic', after:initFAQPage},
  {re:/^\/privacy$/, render:()=>pagePrivacy(), title:'Privacy Policy: Ahu-Osose Clinic'},
  {re:/^\/terms$/, render:()=>pageTerms(), title:'Terms of Use: Ahu-Osose Clinic'}
];

function render(){
  const hash = (location.hash || '#/').slice(1) || '/';
  const path = hash.split('?')[0];
  let matched = null, match = null;
  for(const r of routes){ const m = path.match(r.re); if(m){ matched=r; match=m; break; } }
  const main = document.getElementById('main-content');
  if(matched){
    main.innerHTML = matched.render(match);
    document.title = matched.title;
    if(matched.after) matched.after();
  } else {
    main.innerHTML = page404();
    document.title = 'Page not found: Ahu-Osose Clinic';
  }
  document.querySelectorAll('nav.primary-nav a').forEach(a=>{
    const route = a.getAttribute('data-route');
    const isActive = route===path || (route!=='/' && path.startsWith(route+'/')) || (route!=='/' && path===route);
    a.classList.toggle('active', isActive);
    if(isActive) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  document.querySelectorAll('nav.primary-nav .has-sub').forEach(li=>{
    const activeChild = li.querySelector('a.active');
    const btn = li.querySelector('.nav-parent');
    if(btn) btn.setAttribute('aria-current', activeChild ? 'true' : 'false');
    if(!activeChild && btn) btn.removeAttribute('aria-current');
  });
  main.focus({preventScroll:true});
  window.scrollTo({top:0, behavior:'auto'});
  closeDrawer();
  applyPrefs();
}
function initPrefsBar(){
  paintTheme();
  const sel = document.getElementById('lang-select');
  if(sel){
    try{ sel.value = getLang(); }catch(e){}
    sel.addEventListener('change', ()=>{
      try{ localStorage.setItem('ahu-lang', sel.value); }catch(e){}
      render();
    });
  }
  const th = document.getElementById('theme-toggle');
  if(th) th.addEventListener('click', ()=>{
    const cur = currentTheme();
    const next = cur==='auto' ? 'dark' : cur==='dark' ? 'light' : 'auto';
    try{ localStorage.setItem('ahu-theme', next); }catch(e){}
    paintTheme();
  });
  const ld = document.getElementById('lowdata-toggle');
  if(ld) ld.addEventListener('click', ()=>{
    const on = document.body.classList.toggle('low-data');
    try{ localStorage.setItem('ahu-lowdata', on?'1':'0'); }catch(e){}
    applyPrefs();
  });
  const bt = document.getElementById('largetext-toggle');
  if(bt) bt.addEventListener('click', ()=>{
    const on = document.body.classList.toggle('large-text');
    try{ localStorage.setItem('ahu-bigtext', on?'1':'0'); }catch(e){}
    applyPrefs();
  });
  applyPrefs();
}
window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', ()=>{ render(); initPrefsBar(); });

/* ---- General UI wiring (year, mobile menu, emergency FAB) ---- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ============ MOBILE DRAWER ============ */
const drawer = document.getElementById('mobile-drawer');
const menuToggle = document.getElementById('menu-toggle');
let lastFocusBeforeDrawer = null;
function openDrawer(){
  lastFocusBeforeDrawer = document.activeElement;
  drawer.classList.add('open'); menuToggle.setAttribute('aria-expanded','true');
  menuToggle.setAttribute('aria-label','Close menu');
  document.body.classList.add('drawer-open');
  const first = drawer.querySelector('.drawer-close');
  if(first) first.focus({preventScroll:true});
}
function closeDrawer(){
  if(!drawer.classList.contains('open')) return;
  drawer.classList.remove('open'); menuToggle.setAttribute('aria-expanded','false');
  menuToggle.setAttribute('aria-label','Open menu');
  document.body.classList.remove('drawer-open');
  if(lastFocusBeforeDrawer && document.contains(lastFocusBeforeDrawer)){ lastFocusBeforeDrawer.focus({preventScroll:true}); }
}
/* If the viewport grows back to desktop nav, never leave the drawer hanging open. */
window.addEventListener('resize', ()=>{
  if(window.innerWidth > 1120) closeDrawer();
});
if(menuToggle) menuToggle.addEventListener('click', ()=>{ drawer.classList.contains('open') ? closeDrawer() : openDrawer(); });
document.querySelectorAll('[data-close-drawer]').forEach(el=>el.addEventListener('click', closeDrawer));
if(drawer) drawer.querySelectorAll('a').forEach(a=>a.addEventListener('click', closeDrawer));
document.addEventListener('keydown', (e)=>{
  if(e.key==='Escape'){
    if(drawer && drawer.classList.contains('open')){ closeDrawer(); return; }
    const fm = document.getElementById('fab-menu');
    const ft = document.getElementById('fab-toggle');
    if(fm && !fm.hasAttribute('hidden')){ fm.setAttribute('hidden',''); if(ft) ft.setAttribute('aria-expanded','false'); }
    document.querySelectorAll('nav.primary-nav .has-sub.open').forEach(li=>{
      li.classList.remove('open');
      const b = li.querySelector('.nav-parent');
      if(b) b.setAttribute('aria-expanded','false');
    });
  }
});

/* ============ DESKTOP SUBMENUS ============ */
document.querySelectorAll('nav.primary-nav .has-sub').forEach(li=>{
  const btn = li.querySelector('.nav-parent');
  if(!btn) return;
  btn.addEventListener('click', ()=>{
    const willOpen = !li.classList.contains('open');
    document.querySelectorAll('nav.primary-nav .has-sub.open').forEach(o=>{
      o.classList.remove('open');
      const b = o.querySelector('.nav-parent');
      if(b) b.setAttribute('aria-expanded','false');
    });
    if(willOpen){ li.classList.add('open'); btn.setAttribute('aria-expanded','true'); }
  });
  li.addEventListener('focusout', (e)=>{
    if(!li.contains(e.relatedTarget)){
      li.classList.remove('open');
      btn.setAttribute('aria-expanded','false');
    }
  });
});

/* ============ FAB ============ */
const fabToggle = document.getElementById('fab-toggle');
const fabMenu = document.getElementById('fab-menu');
if(fabToggle && fabMenu) fabToggle.addEventListener('click', ()=>{
  const open = !fabMenu.hasAttribute('hidden');
  if(open){ fabMenu.setAttribute('hidden',''); fabToggle.setAttribute('aria-expanded','false'); }
  else {
    fabMenu.removeAttribute('hidden'); fabToggle.setAttribute('aria-expanded','true');
    const first = fabMenu.querySelector('a');
    if(first) first.focus({preventScroll:true});
  }
});
