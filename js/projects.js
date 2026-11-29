/* ============================================================
    projects.js — project data & card rendering
    ============================================================
    To add a project: append an object to the `projects` array.
    Images are stored at: public/assets/<folder>/
    Optional fields per project: github: 'https://...', demo: 'https://...'
    ============================================================ */

const projects = [
  {
    id: 'project-01',
    title: 'MR Environment for Olfactive and Thermal Device',
    category: 'Mixed Reality development',
    year: 'May 2026 - Aug 2026',
    // github: 'https://github.com/kishan-afk/...',
    shortDescription: 'A Mixed Reality experience for Meta Quest 3 that bridges virtual object interaction with real-world olfactory and thermal feedback.',
    description: 'A Mixed Reality experience developed in Unity 6 for Meta Quest 3, designed as the interactive environment for an olfactive and thermal feedback device. The application allows users to interact naturally with virtual objects through hand tracking and poke interactions, with the environment designed to trigger corresponding physical sensations such as smells and temperature changes. The project features a dynamic object selection and spawning system, world-space UI, distance-based interaction, adaptive UI positioning, multilingual support using Unity Localization, and XR interaction systems built with the Meta XR SDK and OpenXR. The software architecture was designed to communicate with external sensory hardware, creating a bridge between virtual sensory feedback and the real world.',
    technologies: ['Unity', 'C#', 'Meta Building Blocks', 'Quest 3'],
    contribution: 'Developed the Unity-based MR environment with interactive object spawning, hand/poke interactions, adaptive UI, and multilingual support. Designed the application architecture to support integration with the olfactive and thermal feedback device for immersive multisensory experiences.',
    images: [
      { src: 'public/assets/project 01/first test.png', alt: 'First Test of the mixed reality environment' },
      { src: 'public/assets/project 01/result.jpg', alt: 'Final Result of the MR environment' },
      { src: 'public/assets/project 01/testing.jpeg', alt: 'Testing the MR environment' },
      { src: 'public/assets/project 01/project video.mp4', alt: 'Project video' }
    ]
  },
  {
    id: 'project-02',
    title: 'War Horn – 3D Modelling & Texturing',
    category: '3D Art / Blender',
    year: 'Oct 2026',
    shortDescription: 'A 3D modelling project creating a medieval‑inspired war horn with intricate textures and rendering.',
    description: 'A 3D modelling project created as part of a half‑day workshop conducted at my university. The project involved designing and creating a medieval‑inspired war horn using Blender, from initial 3D modelling to final texturing and rendering. Focused on building the horn’s shape, experimenting with materials, textures, and decorative elements to give a distinctive battle‑worn appearance. The final design features intricate golden lion motifs, ornamental patterns, and a galaxy‑inspired texture.',
    technologies: ['Blender', '3D Modelling', 'Texturing', 'Material Design', 'Rendering'],
    images: [
      { src: 'public/assets/war horn/image1.jpg', alt: 'War Horn model view' },
      { src: 'public/assets/war horn/image2.jpg', alt: 'War Horn texture close‑up' },
      { src: 'public/assets/war horn/video.mp4', alt: 'War Horn presentation video' }
    ]
  },
  {
    id: 'project-03',
    title: 'University Campus – 3D Map Modelling',
    category: '3D Art / Blender',
    year: 'Nov 2025',
    shortDescription: 'A detailed 3D recreation of the university campus for an international conference, enabling visitors to explore landmarks and navigate the grounds.',
    description: 'A 3D recreation of my university campus, developed in November 2025 for an international conference to help visiting guests navigate and familiarize themselves with the premises. Using a simplified campus map as reference, I independently modeled buildings, pathways, green spaces, sports facilities, and surrounding landscapes in Blender, focusing on spatial accuracy, visual clarity, and recognizable landmarks.',
    technologies: ['Blender', '3D Modelling', 'Environment Design', 'Architectural Visualization', 'Lighting & Rendering'],
    images: [
      { src: 'public/assets/university campus/image1.jpg', alt: 'Campus overview' },
      { src: 'public/assets/university campus/image2.jpg', alt: 'Campus buildings detail' },
      { src: 'public/assets/university campus/image3.jpg', alt: 'Campus landscape' }
    ]
  }
];

/* Scroll arrows only appear when a gallery has at least this many items */
const GALLERY_ARROWS_MIN_ITEMS = 4;

/* ============================================================
   Helpers
   ============================================================ */

if (typeof window.escHtml !== 'function') {
  window.escHtml = function (str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };
}

if (typeof window.makeLink !== 'function') {
  window.makeLink = function (href, label, primary) {
    const a = document.createElement('a');
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = 'project-link' + (primary ? ' project-link-primary' : '');
    a.textContent = label;
    return a;
  };
}

const isVideoSrc = src => /\.(mp4|webm|ogg|mov)$/i.test(src);

/* Builds a list of likely URLs for a file so a wrong extension, a
   different folder spelling ("war horn" vs "warhorn") or different
   casing doesn't leave the gallery empty. The first entry is always
   the exact path you wrote. */
function buildCandidates(raw) {
  const slash = raw.lastIndexOf('/');
  const dir = raw.slice(0, slash);
  const file = raw.slice(slash + 1);
  const dot = file.lastIndexOf('.');
  const base = dot > -1 ? file.slice(0, dot) : file;
  const ext = dot > -1 ? file.slice(dot + 1) : '';

  const uniq = arr => Array.from(new Set(arr));
  const exts = uniq(
    isVideoSrc(raw)
      ? [ext, ext.toLowerCase(), 'mp4', 'webm', 'mov']
      : [ext, ext.toLowerCase(), ext.toUpperCase(), 'jpg', 'jpeg', 'png', 'webp']
  ).filter(Boolean);

  const parts = dir.split('/');
  const last = parts.pop();
  const prefix = parts.join('/');
  const folders = uniq([
    last,
    last.replace(/ /g, ''),
    last.replace(/ /g, '-'),
    last.replace(/ /g, '_'),
    last.toLowerCase(),
    last.toLowerCase().replace(/ /g, ''),
    last.toLowerCase().replace(/ /g, '-'),
    last.toLowerCase().replace(/ /g, '_')
  ]);

  const out = [];
  folders.forEach(f => exts.forEach(e => out.push(encodeURI(`${prefix}/${f}/${base}.${e}`))));
  return uniq(out);
}

/* Sets el.src, cycling through candidate URLs until one loads */
function loadWithFallback(el, raw, onFail) {
  const list = buildCandidates(raw);
  const video = el.tagName === 'VIDEO';
  let i = 0;
  el.addEventListener('error', () => {
    i++;
    if (i < list.length) {
      el.src = list[i];
    } else {
      console.warn('[projects.js] could not load any variant of:', raw);
      if (onFail) onFail();
    }
  });
  el.addEventListener(video ? 'loadeddata' : 'load', () => {
    if (i > 0) console.info(`[projects.js] "${raw}" actually lives at "${decodeURI(list[i])}" — update the path in the projects array.`);
  }, { once: true });
  el.src = list[0];
}

/* ============================================================
   Detail modal: media on the left, full description on the right
   ============================================================ */

function injectModalStyles() {
  if (document.getElementById('pm-styles')) return;
  const css = `
  .pm-overlay{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.88);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:24px;opacity:0;transition:opacity .25s ease}
  .pm-overlay.pm-open{opacity:1}
  .pm-dialog{position:relative;display:grid;grid-template-columns:minmax(0,1.5fr) minmax(320px,1fr);width:min(1280px,100%);height:min(780px,100%);background:#0f0f0f;border:1px solid rgba(255,255,255,.12);overflow:hidden;transform:translateY(16px) scale(.98);transition:transform .3s ease}
  .pm-overlay.pm-open .pm-dialog{transform:none}
  .pm-media{position:relative;display:flex;align-items:center;justify-content:center;background:#050505;min-height:0;min-width:0}
  .pm-stage{width:100%;height:100%;display:flex;align-items:center;justify-content:center;padding:16px}
  .pm-stage img,.pm-stage video{max-width:100%;max-height:100%;object-fit:contain;display:block}
  .pm-missing{color:#777;font-family:monospace;font-size:13px;text-align:center;padding:24px}
  .pm-nav{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;background:rgba(15,15,15,.85);color:#fff;border:1px solid rgba(255,255,255,.2);cursor:pointer;font-size:20px;line-height:1}
  .pm-nav:hover{border-color:var(--accent,#ff4d00);color:var(--accent,#ff4d00)}
  .pm-prev{left:12px}.pm-next{right:12px}
  .pm-counter{position:absolute;bottom:12px;left:50%;transform:translateX(-50%);font-family:monospace;font-size:12px;letter-spacing:.1em;color:#aaa;background:rgba(0,0,0,.6);padding:4px 10px}
  .pm-info{padding:36px 32px 32px;overflow-y:auto;border-left:1px solid rgba(255,255,255,.1);color:#d8d8d8}
  .pm-meta{display:flex;gap:12px;flex-wrap:wrap;font-family:monospace;font-size:12px;letter-spacing:.08em;margin-bottom:12px}
  .pm-cat{color:var(--accent,#ff4d00);text-transform:uppercase}
  .pm-year{color:#777}
  .pm-title{font-size:26px;line-height:1.2;color:#fff;margin:0 0 20px}
  .pm-info h4{font-family:monospace;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--accent,#ff4d00);margin:24px 0 8px;font-weight:400}
  .pm-info p{font-size:15px;line-height:1.7;margin:0;color:#bdbdbd}
  .pm-caption{font-size:13px;color:#888;margin-bottom:16px;font-style:italic}
  .pm-tags{display:flex;flex-wrap:wrap;gap:8px}
  .pm-tags span{border:1px solid var(--accent,#ff4d00);color:var(--accent,#ff4d00);font-family:monospace;font-size:12px;padding:4px 10px}
  .pm-links{display:flex;gap:10px;margin-top:24px;flex-wrap:wrap}
  .pm-links a{border:1px solid rgba(255,255,255,.25);color:#fff;font-family:monospace;font-size:12px;letter-spacing:.1em;padding:8px 14px;text-decoration:none}
  .pm-links a:hover{border-color:var(--accent,#ff4d00);color:var(--accent,#ff4d00)}
  .pm-close{position:absolute;top:10px;right:10px;z-index:3;width:38px;height:38px;background:rgba(15,15,15,.9);color:#fff;border:1px solid rgba(255,255,255,.2);cursor:pointer;font-size:18px}
  .pm-close:hover{border-color:var(--accent,#ff4d00);color:var(--accent,#ff4d00)}
  .pm-info-anim{animation:pmSlide .35s ease both}
  @keyframes pmSlide{from{opacity:0;transform:translateX(18px)}to{opacity:1;transform:none}}
  @media (max-width:860px){
    .pm-overlay{padding:0}
    .pm-dialog{grid-template-columns:1fr;grid-template-rows:minmax(0,45%) minmax(0,55%);height:100%}
    .pm-info{border-left:0;border-top:1px solid rgba(255,255,255,.1);padding:24px 20px}
  }`;
  const style = document.createElement('style');
  style.id = 'pm-styles';
  style.textContent = css;
  document.head.appendChild(style);
}

function openProjectModal(project, startIdx) {
  injectModalStyles();
  let idx = startIdx;
  const total = project.images.length;
  const prevFocus = document.activeElement;

  const overlay = document.createElement('div');
  overlay.className = 'pm-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', project.title);

  const links = [];
  if (project.github) links.push(`<a href="${escHtml(project.github)}" target="_blank" rel="noopener noreferrer">GITHUB ↗</a>`);
  if (project.demo) links.push(`<a href="${escHtml(project.demo)}" target="_blank" rel="noopener noreferrer">DEMO ↗</a>`);

  overlay.innerHTML = `
    <div class="pm-dialog">
      <button class="pm-close" aria-label="Close">✕</button>
      <div class="pm-media">
        <div class="pm-stage"></div>
        ${total > 1 ? `<button class="pm-nav pm-prev" aria-label="Previous">&#8592;</button>
        <button class="pm-nav pm-next" aria-label="Next">&#8594;</button>` : ''}
        <div class="pm-counter"></div>
      </div>
      <div class="pm-info">
        <div class="pm-info-anim">
          <div class="pm-meta">
            <span class="pm-cat">${escHtml(project.category)}</span>
            <span class="pm-year">${escHtml(project.year)}</span>
          </div>
          <h3 class="pm-title">${escHtml(project.title)}</h3>
          <div class="pm-caption"></div>
          <h4>Overview</h4>
          <p>${escHtml(project.description || project.shortDescription)}</p>
          ${project.contribution ? `<h4>My contribution</h4><p>${escHtml(project.contribution)}</p>` : ''}
          <h4>Technologies</h4>
          <div class="pm-tags">${(project.technologies || []).map(t => `<span>${escHtml(t)}</span>`).join('')}</div>
          ${links.length ? `<div class="pm-links">${links.join('')}</div>` : ''}
        </div>
      </div>
    </div>`;

  const stage = overlay.querySelector('.pm-stage');
  const counter = overlay.querySelector('.pm-counter');
  const caption = overlay.querySelector('.pm-caption');

  function show() {
    const item = project.images[idx];
    stage.innerHTML = '';
    let el;
    if (isVideoSrc(item.src)) {
      el = document.createElement('video');
      el.controls = true;
      el.autoplay = true;
      el.loop = true;
      el.muted = true;
      el.playsInline = true;
    } else {
      el = document.createElement('img');
      el.alt = item.alt;
    }
    stage.appendChild(el);
    loadWithFallback(el, item.src, () => {
      stage.innerHTML = `<div class="pm-missing">${escHtml(item.alt)}<br>(file not found)</div>`;
    });
    counter.textContent = `${idx + 1} / ${total}`;
    caption.textContent = item.alt;
  }

  const step = d => { idx = (idx + d + total) % total; show(); };
  const close = () => {
    document.removeEventListener('keydown', onKey);
    document.body.style.overflow = '';
    overlay.classList.remove('pm-open');
    setTimeout(() => overlay.remove(), 250);
    if (prevFocus && prevFocus.focus) prevFocus.focus();
  };
  function onKey(e) {
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight' && total > 1) step(1);
    else if (e.key === 'ArrowLeft' && total > 1) step(-1);
  }

  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  overlay.querySelector('.pm-close').addEventListener('click', close);
  const p = overlay.querySelector('.pm-prev'), n = overlay.querySelector('.pm-next');
  if (p) p.addEventListener('click', () => step(-1));
  if (n) n.addEventListener('click', () => step(1));

  document.addEventListener('keydown', onKey);
  document.body.style.overflow = 'hidden';
  document.body.appendChild(overlay);
  show();
  requestAnimationFrame(() => overlay.classList.add('pm-open'));
  overlay.querySelector('.pm-close').focus();
}

/* ============================================================
   Render cards
   ============================================================ */

function renderProjects() {
  const list = document.getElementById('projects-list');
  if (!list) {
    console.error('[projects.js] #projects-list not found in the HTML');
    return;
  }
  list.innerHTML = '';

  projects.forEach(project => {
    try {
      list.appendChild(createCard(project));
    } catch (err) {
      console.error('[projects.js] failed to render', project.id, err);
    }
  });

  list.querySelectorAll('.project-card').forEach(card => {
    card.classList.add('visible', 'is-visible', 'revealed', 'in-view');
    card.style.opacity = '1';
    card.style.transform = 'none';
  });
}

function createCard(project) {
  const article = document.createElement('article');
  article.className = 'project-card';
  article.setAttribute('role', 'listitem');
  article.id = project.id;

  const top = document.createElement('div');
  top.className = 'project-card-top';

  const info = document.createElement('div');
  info.innerHTML = `
    <div class="project-meta">
      <span class="project-cat mono">${escHtml(project.category)}</span>
      <span class="project-year mono">${escHtml(project.year)}</span>
    </div>
    <h3 class="project-title">${escHtml(project.title)}</h3>
  `;

  const actions = document.createElement('div');
  actions.className = 'project-actions';
  if (project.github) actions.appendChild(makeLink(project.github, 'GITHUB ↗', false));
  if (project.demo) actions.appendChild(makeLink(project.demo, 'DEMO ↗', true));

  top.appendChild(info);
  top.appendChild(actions);

  const desc = document.createElement('p');
  desc.className = 'project-desc';
  desc.textContent = project.shortDescription;

  const gallerySection = createGallery(project);

  const foot = document.createElement('div');
  foot.className = 'project-card-foot';
  (project.technologies || []).forEach(t => {
    const tag = document.createElement('span');
    tag.className = 'tech-tag';
    tag.textContent = t;
    foot.appendChild(tag);
  });

  article.appendChild(top);
  article.appendChild(desc);
  article.appendChild(gallerySection);
  article.appendChild(foot);
  return article;
}

function createGallery(project) {
  const wrap = document.createElement('div');
  wrap.className = 'gallery-wrap';

  const outer = document.createElement('div');
  outer.className = 'gallery-track-outer';
  outer.setAttribute('aria-label', `Image gallery for ${project.title}`);

  const track = document.createElement('div');
  track.className = 'gallery-track';

  project.images.forEach((img, idx) => {
    const imgWrap = document.createElement('div');
    imgWrap.className = 'gallery-img-wrap';
    imgWrap.setAttribute('role', 'button');
    imgWrap.setAttribute('tabindex', '0');
    imgWrap.setAttribute('aria-label', `Open details with image ${idx + 1}: ${img.alt}`);

    let el;
    if (isVideoSrc(img.src)) {
      el = document.createElement('video');
      el.muted = true;
      el.loop = true;
      el.autoplay = true;
      el.playsInline = true;
    } else {
      el = document.createElement('img');
      el.alt = img.alt;
      el.loading = 'lazy';
    }
    imgWrap.appendChild(el);
    loadWithFallback(el, img.src, () => {
      imgWrap.innerHTML = `<div class="gallery-img-placeholder">${escHtml(img.alt)}</div>`;
    });

    imgWrap.addEventListener('click', () => {
      if (wasDragged) return; // ignore clicks that ended a drag
      openProjectModal(project, idx);
    });
    imgWrap.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProjectModal(project, idx); }
    });
    track.appendChild(imgWrap);
  });

  outer.appendChild(track);
  setupDrag(outer, track);
  setupTouchScroll(outer, track);
  wrap.appendChild(outer);

  // Arrows only when there are 4 or more items
  if (project.images.length >= GALLERY_ARROWS_MIN_ITEMS) {
    const btnPrev = document.createElement('button');
    btnPrev.className = 'gallery-btn gallery-btn-prev';
    btnPrev.setAttribute('aria-label', 'Scroll gallery left');
    btnPrev.innerHTML = '&#8592;';

    const btnNext = document.createElement('button');
    btnNext.className = 'gallery-btn gallery-btn-next';
    btnNext.setAttribute('aria-label', 'Scroll gallery right');
    btnNext.innerHTML = '&#8594;';

    const imgW = () => (track.children[0] ? track.children[0].offsetWidth + 16 : 300);
    btnPrev.addEventListener('click', () => { outer.scrollLeft -= imgW(); });
    btnNext.addEventListener('click', () => { outer.scrollLeft += imgW(); });

    wrap.appendChild(btnPrev);
    wrap.appendChild(btnNext);
  }
  return wrap;
}

/* Mouse-drag scroll (a real drag no longer triggers the click that opens the modal) */
let wasDragged = false;
function setupDrag(outer, _track) {
  let isDown = false, startX = 0, scrollLeft = 0, moved = 0;
  outer.addEventListener('mousedown', e => {
    isDown = true;
    moved = 0;
    wasDragged = false;
    outer.style.cursor = 'grabbing';
    startX = e.pageX - outer.offsetLeft;
    scrollLeft = outer.scrollLeft;
  });
  const stop = () => {
    isDown = false;
    outer.style.cursor = 'grab';
    if (moved > 5) { wasDragged = true; setTimeout(() => { wasDragged = false; }, 0); }
  };
  outer.addEventListener('mouseleave', stop);
  outer.addEventListener('mouseup', stop);
  outer.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - outer.offsetLeft;
    moved = Math.max(moved, Math.abs(x - startX));
    outer.scrollLeft = scrollLeft - (x - startX);
  });
}

function setupTouchScroll(outer, _track) {
  outer.style.overflowX = 'auto';
  outer.style.scrollSnapType = 'x mandatory';
  outer.style.scrollBehavior = 'smooth';
  outer.style.webkitOverflowScrolling = 'touch';
  if (outer.firstChild && outer.firstChild.children) {
    Array.from(outer.firstChild.children).forEach(c => { c.style.scrollSnapAlign = 'start'; });
  }
}

/* ── Kick everything off ── */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderProjects);
} else {
  renderProjects();
}
