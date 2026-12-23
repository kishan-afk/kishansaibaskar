/* ============================================================
    projects.js — project data & card rendering
    ============================================================
    To add a project: append an object to the `projects` array.
    Images are stored at: public/assets/<folder>/
    Optional fields per project: github: 'https://...', demo: 'https://...'
    ============================================================ */

const projects = [

  {
    id: 'project-06',
    title: 'DELIVER: RETURN TO BASE',
    category: 'Game Development · Fourth-Year B.Tech Project',
    year: 'Aug 2026 – Dec 2026',
    shortDescription: 'A science-fiction space survival game built in Unity where you balance fuel and ammunition under a strict weight limit to survive a 100,000 km one-way mission back to the mothership.',
    description: `DELIVER: RETURN TO BASE is a science-fiction space survival game centred around a challenging one-way mission to retrieve a scientific sample from an alien world and safely return it to a mothership approximately 100,000 kilometres away.

The core concept revolves around resource management and survival. Before departure, players must carefully balance fuel and ammunition within a strict spacecraft weight limit. During the journey, they navigate an unfamiliar alien environment, encounter hostile spacecraft, manage their resources and overcome environmental hazards to reach their destination.

Developed using Unity and C#, the project combines spaceship mechanics, enemy AI, combat systems, resource management, low-poly environment design and cinematic storytelling. Particular attention was given to creating a cohesive visual identity through stylised alien landscapes, futuristic interfaces and an immersive mission briefing sequence.

One of the biggest challenges was integrating multiple gameplay systems while maintaining consistent behaviour and performance. Learning and implementing unfamiliar Unity systems, debugging C# scripts, managing physics-based movement and connecting separate gameplay scenes required considerable experimentation.

AI served as my primary development assistant throughout the project, supporting programming, debugging, technical research, visual ideation and cinematic prompt development. This project helped me explore an AI-assisted development workflow while strengthening my understanding of game design, interactive systems and real-time 3D development.`,
    technologies: ['Game Development', 'Unity', 'C#', '3D Environment Design', 'AI-Assisted Development'],
    contribution: 'Designed and developed the gameplay systems in Unity and C#, including spaceship mechanics, enemy AI, combat systems, resource management, low-poly alien environment design, futuristic UI, and mission briefing sequence using an AI-assisted development workflow.',
    images: [
      { src: 'public/assets/deliver-return-to-base/mission-loadout.jpg', alt: 'DELIVER: RETURN TO BASE — Mission loadout and weight management screen' },
      { src: 'public/assets/deliver-return-to-base/gameplay-combat.jpg', alt: 'DELIVER: RETURN TO BASE — Combat encounter with hostile spacecraft and asteroids' },
      { src: 'public/assets/deliver-return-to-base/gameplay-flight.jpg', alt: 'DELIVER: RETURN TO BASE — Flight across alien terrain with HUD and radar' },
      { src: 'public/assets/deliver-return-to-base/launch-countdown.jpg', alt: 'DELIVER: RETURN TO BASE — Launch pad countdown sequence' },
      { src: 'public/assets/deliver-return-to-base/unity-editor.jpg', alt: 'DELIVER: RETURN TO BASE — Unity 6 Editor scene setup' },
      { src: 'public/assets/deliver-return-to-base/gameplay-video.mp4', alt: 'DELIVER: RETURN TO BASE — Gameplay recording' }
    ]
  },

  {
    id: 'project-05',
    title: 'OTUKA — Animated Short Film',
    category: '3D Animation / Blender',
    year: 'Sep 2026 – Dec 2026',
    demo: 'https://mahindraecolecentrale-my.sharepoint.com/:v:/g/personal/sc23ucom002_mahindrauniversity_edu_in/IQBlp4zA033KRK2Ddl6hk9UWAWXaZvfYeskt1VHKZDqh6oQ?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&e=3YKGjc',
    demoLabel: 'WATCH MOVIE ↗',
    watchLinkLabel: 'Otuka.mp4',
    shortDescription: '“A puppet with no soul, but with a true purpose.” An animated short film developed in Blender from an original story into a completed movie over four months.',
    description: `“A puppet with no soul, but with a true purpose.”

Otuka is an animated short film that I developed from an original story into a completed movie over four months. The project began with pre-production, where I developed the storyline, screenplay, character concepts and environments. I also prepared a pitch deck presenting the narrative, visual direction, genre, estimated runtime and production references, which I presented to my mentors for approval.

Following the pitch, I assembled a small team, with Aarushi and Parineetha (two of my trusted juniors) assisting with pre-production and modelling. Production involved extensive work in Blender, including environment modelling, particle systems, character rigging, weight painting, animation, lighting and rendering. I used Mixamo for character rigging and animation. One of the major challenges was optimising character models and vegetation while maintaining visual quality. I also experimented with camera compositions and render settings to improve efficiency.

For post-production, I used Adobe Premiere Pro to assemble the rendered scenes and ElevenLabs for AI-generated dialogue due to limitations with the dubbing facilities. Time and resource constraints meant that facial animation, sound effects, background music and colour correction remained unfinished.

Despite these challenges, Otuka became a complete learning experience in storytelling, filmmaking, 3D production and collaborative creative development.`,
    technologies: ['Blender', 'Mixamo', 'Adobe Premiere Pro', 'ElevenLabs', '3D Animation', 'Character Rigging', 'Environment Modelling'],
    contribution: 'Storyline, screenplay, pitch deck, character concepts, environment modelling, particle systems, character rigging, weight painting, animation, lighting, rendering, editing in Adobe Premiere Pro, and AI-generated dialogue using ElevenLabs. Assisted with pre-production and modelling by Aarushi and Parineetha.',
    images: [
      { src: 'public/assets/otuka/mountain-house-scene.jpg', alt: 'OTUKA — Stylized mountain cabin environment' },
      { src: 'public/assets/otuka/sunflower-bench-scene.jpg', alt: 'OTUKA — Characters seated on the bench in the sunflower field' },
      { src: 'public/assets/otuka/sunflower-overhead-shot.jpg', alt: 'OTUKA — Overhead shot of the sunflower field scene' },
      { src: 'public/assets/otuka/grass-field-scene.jpg', alt: 'OTUKA — Character seated beside the tombstone in the grass field' },
      { src: 'public/assets/otuka/forest-road-walk.jpg', alt: 'OTUKA — Characters walking along the forest road in Blender' },
      { src: 'public/assets/otuka/blender-forest-scene.jpg', alt: 'OTUKA — Blender viewport, camera timeline, and leaf shader setup' },
      { src: 'public/assets/otuka/character-rigging.jpg', alt: 'OTUKA — Character rigging and armature setup in Blender' }
    ]
  },

  {
    id: 'project-01',
    title: 'MR Environment for Olfactive and Thermal Device',
    category: 'Mixed Reality development',
    year: 'May 2026 - Aug 2026',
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
      { src: 'public/assets/war-horn/image1.jpg', alt: 'War Horn model view' },
      { src: 'public/assets/war-horn/image2.jpg', alt: 'War Horn texture close‑up' },
      { src: 'public/assets/war-horn/video.mp4', alt: 'War Horn presentation video' }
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
  },
  {
    id: 'project-04',
    title: 'Fallen Grace – Animated Short Film',
    category: '3D Art / Blender, Animated short film, student project',
    year: 'Sept 2024 - Nov 2024',
    shortDescription: 'A detailed 3D recreation of the university campus for an international conference, enabling visitors to explore landmarks and navigate the grounds.',
    description: 'Fallen Grace is a fully animated short film created in collaboration with Manas between September and November 2024. This was my first major animation project, where we explored the complete process of bringing a story to life through 3D animation. My contributions included developing the main storyline and script, character modelling, animation, and environment setup using Blender. I used Mixamo to source character animations, combining and stitching multiple animation sequences in Blender to create continuous character performances and bring the story together into a complete film. Throughout the project, I gained hands-on experience in character animation, scene composition, environment creation, lighting techniques, and 3D filmmaking. It was an important learning experience that strengthened my understanding of the animation production pipeline, from storytelling and scene setup to the final film.',
    tools: ['Blender', 'Mixamo', 'Premiere Pro'],
    contribution: 'Story Development, Scriptwriting, Character Modelling, 3D Animation, Environment Setup, Scene Composition, Lighting.',
  }
];


/* ── Sort projects by date, newest first ──
   Uses the LAST "Mon YYYY" found in the `year` text, so
   'May 2026 - Aug 2026' counts as Aug 2026. */
function projectSortKey(p) {
  const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  const all = [...String(p.year).matchAll(/([A-Za-z]{3})[a-z]*\.?\s+(\d{4})/g)];
  if (!all.length) {
    const y = String(p.year).match(/\d{4}/);
    return y ? Number(y[0]) * 12 : 0;
  }
  const [, mon, yr] = all[all.length - 1];
  return Number(yr) * 12 + Math.max(0, months.indexOf(mon.toLowerCase()));
}
projects.sort((a, b) => projectSortKey(b) - projectSortKey(a));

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
    a.className = 'project-link-btn' + (primary ? ' primary' : '');
    a.textContent = label;
    return a;
  };
}

function setDescriptionContent(el, text, project) {
  const paragraphs = String(text || '')
    .split(/\n\s*\n/)
    .map(p => p.trim())
    .filter(Boolean);

  let html = paragraphs.map(p => escHtml(p)).join('<br><br>');
  if (project && project.demo && project.watchLinkLabel) {
    const watchHtml = `Watch the movie here. <a href="${escHtml(project.demo)}" target="_blank" rel="noopener noreferrer" class="accent" style="text-decoration: underline;">${escHtml(project.watchLinkLabel)}</a>`;
    html = html ? `${html}<br><br>${watchHtml}` : watchHtml;
  }
  el.innerHTML = html;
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
   Detail modal — fills the #modal markup that already exists in
   index.html (image/video left, description right)
   ============================================================ */

const modalState = { project: null, idx: 0, wired: false };

function modalEls() {
  const $ = id => document.getElementById(id);
  return {
    modal: $('modal'), img: $('modal-img'), vid: $('modal-vid'),
    prev: $('modal-prev'), next: $('modal-next'),
    eyebrow: $('modal-eyebrow'), title: $('modal-title'), desc: $('modal-desc'),
    tags: $('modal-tags'), techWrap: $('modal-tech-wrap'),
    contrib: $('modal-contrib'), contribWrap: $('modal-contrib-wrap'),
    links: $('modal-links')
  };
}

function showModalMedia() {
  const m = modalEls();
  const { project, idx } = modalState;
  const item = project.images[idx];

  m.vid.pause();
  m.vid.removeAttribute('src');
  m.vid.style.display = 'none';
  m.img.style.display = 'none';

  const fail = () => {
    m.img.style.display = 'none';
    m.vid.style.display = 'none';
    console.warn('[projects.js] modal could not load', item.src);
  };

  if (isVideoSrc(item.src)) {
    m.vid.style.display = 'block';
    m.vid.muted = true;
    m.vid.autoplay = true;
    m.vid.loop = true;
    attachSource(m.vid, item.src, fail);
  } else {
    m.img.style.display = 'block';
    m.img.alt = item.alt;
    m.img.loading = 'eager';
    attachSource(m.img, item.src, fail);
  }

  const multi = project.images.length > 1;
  m.prev.style.display = multi ? '' : 'none';
  m.next.style.display = multi ? '' : 'none';
}

/* Like loadWithFallback, but reusable on a single long-lived element */
function attachSource(el, raw, onFail) {
  const list = buildCandidates(raw);
  let i = 0;
  el.onerror = () => {
    i++;
    if (i < list.length) el.src = list[i];
    else { el.onerror = null; onFail && onFail(); }
  };
  el.src = list[0];
}

function stepModal(d) {
  const n = modalState.project.images.length;
  modalState.idx = (modalState.idx + d + n) % n;
  showModalMedia();
}

function closeModal() {
  const m = modalEls();
  if (!m.modal) return;
  m.modal.classList.remove('is-open');
  m.modal.setAttribute('aria-hidden', 'true');
  m.vid.pause();
  document.body.style.overflow = '';
}

function openModal(project, idx) {
  const m = modalEls();
  if (!m.modal) {
    console.error('[projects.js] #modal not found in index.html');
    return;
  }
  modalState.project = project;
  modalState.idx = idx;

  // one-time wiring
  if (!modalState.wired) {
    m.prev.addEventListener('click', () => stepModal(-1));
    m.next.addEventListener('click', () => stepModal(1));
    document.getElementById('modal-close')?.addEventListener('click', closeModal);
    document.getElementById('modal-bg')?.addEventListener('click', closeModal);
    document.addEventListener('keydown', e => {
      if (!m.modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowRight') stepModal(1);
      else if (e.key === 'ArrowLeft') stepModal(-1);
    });
    modalState.wired = true;
  }

  // right-hand information panel
  m.eyebrow.textContent = `${project.category}  ·  ${project.year}`;
  m.title.textContent = project.title;
  setDescriptionContent(m.desc, project.description || project.shortDescription || '', project);

  m.tags.innerHTML = '';
  (project.technologies || []).forEach(t => {
    const tag = document.createElement('span');
    tag.className = 'tech-tag';
    tag.textContent = t;
    m.tags.appendChild(tag);
  });
  m.techWrap.style.display = (project.technologies || []).length ? '' : 'none';

  m.contrib.textContent = project.contribution || '';
  m.contribWrap.style.display = project.contribution ? '' : 'none';

  m.links.innerHTML = '';
  [['github', project.githubLabel || 'GITHUB ↗', false], ['demo', project.demoLabel || 'DEMO ↗', true]].forEach(([key, label, primary]) => {
    if (!project[key]) return;
    const a = document.createElement('a');
    a.href = project[key];
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = 'modal-link' + (primary ? ' primary' : '');
    a.textContent = label;
    m.links.appendChild(a);
  });

  showModalMedia();
  m.modal.classList.add('is-open');
  m.modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  const info = m.modal.querySelector('.modal-info-side');
  if (info) info.scrollTop = 0;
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
  if (project.github) actions.appendChild(makeLink(project.github, project.githubLabel || 'GITHUB ↗', false));
  if (project.demo) actions.appendChild(makeLink(project.demo, project.demoLabel || 'DEMO ↗', true));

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
      openModal(project, idx);
    });
    imgWrap.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(project, idx); }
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
