// personal-projects.js – renders personal project entries from data/personal.json

document.addEventListener('DOMContentLoaded', async () => {
  const container = document.getElementById('personal-list');
  if (!container) return;
  const resp = await fetch('data/personal.json');
  const projects = await resp.json();

  projects.forEach(p => {
    const detail = document.createElement('div');
    detail.className = 'project-detail';
    detail.innerHTML = `
      <div class="header">
        <div class="meta">${p.category} | ${p.date}</div>
        <h1>${p.title}</h1>
      </div>
      <div class="description"><p>${p.description}</p></div>
      <div class="gallery" data-media='${JSON.stringify(p.media)}'></div>
      <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
      <div class="expand">Show more ▼</div>
      <div class="extra-content">
        ${p.extra && p.extra.overview ? `<h3>Overview</h3><p>${p.extra.overview}</p>` : ''}
      </div>
    `;
    container.appendChild(detail);

    const galleryEl = detail.querySelector('.gallery');
    const mediaList = p.media;
    mediaList.forEach(m => {
      const ext = m.split('.').pop().toLowerCase();
      const src = `public/assets/${m}`;
      let el;
      if (['mp4','webm','ogg'].includes(ext)) {
        el = document.createElement('video');
        el.setAttribute('src', src);
        el.setAttribute('controls', '');
        el.setAttribute('preload', 'metadata');
      } else {
        el = document.createElement('img');
        el.src = src;
        el.alt = p.title;
        el.classList.add('lightbox-trigger');
      }
      galleryEl.appendChild(el);
    });

    const expandBtn = detail.querySelector('.expand');
    const extra = detail.querySelector('.extra-content');
    expandBtn.addEventListener('click', () => {
      const shown = extra.classList.toggle('show');
      expandBtn.textContent = shown ? 'Show less ▲' : 'Show more ▼';
    });
  });

  // Lightbox handling (delegated)
  document.body.addEventListener('click', e => {
    if (e.target.matches('.lightbox-trigger')) {
      const src = e.target.src;
      const overlay = document.createElement('div');
      overlay.className = 'lightbox-overlay show';
      overlay.innerHTML = `<img src="${src}" class="lightbox-img"/>`;
      overlay.addEventListener('click', () => overlay.remove());
      document.body.appendChild(overlay);
    }
  });
});
