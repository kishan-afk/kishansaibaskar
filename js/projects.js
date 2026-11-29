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

/* ============================================================
   Helpers (only defined if another script hasn't already
   provided them, so this won't clash with your main.js)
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

/* Minimal lightbox fallback — used only if your site has no openModal() */
if (typeof window.openModal !== 'function') {
  window.openModal = function (project, startIdx) {
    let idx = startIdx;
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.92);display:flex;align-items:center;justify-content:center;padding:24px;';
    const stage = document.createElement('div');
    stage.style.cssText = 'max-width:90vw;max-height:85vh;display:flex;align-items:center;justify-content:center;';
    overlay.appendChild(stage);

    const show = () => {
      const item = project.images[idx];
      stage.innerHTML = /\.(mp4|webm|ogg)$/i.test(item.src)
        ? `<video src="${encodeURI(item.src)}" controls autoplay style="max-width:90vw;max-height:85vh"></video>`
        : `<img src="${encodeURI(item.src)}" alt="${escHtml(item.alt)}" style="max-width:90vw;max-height:85vh">`;
    };
    const close = () => { overlay.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = e => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') { idx = (idx + 1) % project.images.length; show(); }
      if (e.key === 'ArrowLeft') { idx = (idx - 1 + project.images.length) % project.images.length; show(); }
    };
    overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
    document.addEventListener('keydown', onKey);
    show();
    document.body.appendChild(overlay);
  };
}

/* ── Render all cards ── */
function renderProjects() {
  const list = document.getElementById('projects-list');
  if (!list) {
    console.error('[projects.js] #projects-list not found in the HTML');
    return;
  }
  list.innerHTML = ''; // prevents duplicates if called twice

  projects.forEach(project => {
    try {
      list.appendChild(createCard(project));
    } catch (err) {
      // one broken project no longer blanks the whole section
      console.error('[projects.js] failed to render', project.id, err);
    }
  });

  // If your CSS hides cards until a scroll-reveal observer shows them,
  // cards added after page load never get observed. Make them visible.
  list.querySelectorAll('.project-card').forEach(card => {
    card.classList.add('visible', 'is-visible', 'revealed', 'in-view');
    card.style.opacity = '1';
    card.style.transform = 'none';
  });
}

/* ── Build one card ── */
function createCard(project) {
  const article = document.createElement('article');
  article.className = 'project-card';
  article.setAttribute('role', 'listitem');
  article.id = project.id;

  // Top bar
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

  // Short description
  const desc = document.createElement('p');
  desc.className = 'project-desc';
  desc.textContent = project.shortDescription;

  // Gallery
  const gallerySection = createGallery(project);

  // Tech tags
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

/* ── Gallery with drag + touch scrolling ── */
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
    imgWrap.setAttribute('aria-label', `Open image ${idx + 1}: ${img.alt}`);

    const isVideo = /\.(mp4|webm|ogg)$/i.test(img.src);
    const safeSrc = encodeURI(img.src); // handles folder/file names with spaces
    let el;
    if (isVideo) {
      el = document.createElement('video');
      el.src = safeSrc;
      el.muted = true;
      el.loop = true;
      el.autoplay = true;
      el.playsInline = true;
      el.onerror = function () {
        if (this.parentNode) this.parentNode.innerHTML = `<div class="gallery-img-placeholder">${escHtml(img.alt)}</div>`;
      };
    } else {
      el = document.createElement('img');
      el.src = safeSrc;
      el.alt = img.alt;
      el.loading = 'lazy';
      el.onerror = function () {
        if (this.parentNode) this.parentNode.innerHTML = `<div class="gallery-img-placeholder">${escHtml(img.alt)}</div>`;
      };
    }

    imgWrap.appendChild(el);
    imgWrap.addEventListener('click', () => openModal(project, idx));
    imgWrap.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(project, idx); } });
    track.appendChild(imgWrap);
  });

  outer.appendChild(track);
  setupDrag(outer, track);
  setupTouchScroll(outer, track);

  // Prev / Next buttons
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

  wrap.appendChild(outer);
  wrap.appendChild(btnPrev);
  wrap.appendChild(btnNext);
  return wrap;
}

/* Mouse‑drag scroll */
function setupDrag(outer, _track) {
  let isDown = false, startX = 0, scrollLeft = 0;
  outer.addEventListener('mousedown', e => {
    isDown = true;
    outer.style.cursor = 'grabbing';
    startX = e.pageX - outer.offsetLeft;
    scrollLeft = outer.scrollLeft;
  });
  outer.addEventListener('mouseleave', () => { isDown = false; outer.style.cursor = 'grab'; });
  outer.addEventListener('mouseup', () => { isDown = false; outer.style.cursor = 'grab'; });
  outer.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - outer.offsetLeft;
    outer.scrollLeft = scrollLeft - (x - startX);
  });
}

/* Touch scroll (native, just enable smooth) */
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
