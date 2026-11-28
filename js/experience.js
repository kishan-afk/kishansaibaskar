// experience.js – renders experience entries from data/experience.json

document.addEventListener('DOMContentLoaded', async () => {
  const container = document.getElementById('experience-list');
  if (!container) return;
  const resp = await fetch('data/experience.json');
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
        ${p.extra.overview ? `<h3>Overview</h3><p>${p.extra.overview}</p>` : ''}
        ${p.extra.objectives ? `<h3>Objectives</h3><p>${p.extra.objectives}</p>` : ''}
        ${p.extra.contribution ? `<h3>My contribution</h3><p>${p.extra.contribution}</p>` : ''}
        ${p.extra.implementation ? `<h3>Technical implementation</h3><p>${p.extra.implementation}</p>` : ''}
        ${p.extra.challenges ? `<h3>Challenges</h3><p>${p.extra.challenges}</p>` : ''}
        ${p.extra.solutions ? `<h3>Solutions</h3><p>${p.extra.solutions}</p>` : ''}
        ${p.extra.results ? `<h3>Results</h3><p>${p.extra.results}</p>` : ''}
        ${p.extra.links && p.extra.links.length ? `<h3>Links</h3>${p.extra.links.map(l => `<a href="${l}" target="_blank">${l}</a>`).join('')}` : ''}
      </div>
    `;
    container.appendChild(detail);

    // Populate gallery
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

    // Expand/collapse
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
    if (e.target.matches('.lightbox-trigger')) {
      const src = e.target.src;
      const overlay = document.createElement('div');
      overlay.className = 'lightbox-overlay';
      overlay.innerHTML = `<img src="${src}" class="lightbox-img"/>`;
      overlay.addEventListener('click', () => overlay.remove());
      document.body.appendChild(overlay);
    }
  });
});
