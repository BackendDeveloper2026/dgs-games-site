const CONTENT_PATHS = {
  site: 'content/site.json',
  projects: 'content/projects.json',
  news: 'content/news.json',
  pages: 'content/pages.json'
};

const fallbackSite = {
  hero_eyebrow: 'INDEPENDENT GAME STUDIO · ITALY',
  hero_line_one: 'Games made',
  hero_line_two: 'to be played.',
  hero_description: 'Independent ideas. Original experiences. Built with passion.',
  hero_meta: 'Small beginnings. Open horizons.',
  studio_title_line1: 'A small studio',
  studio_title_line2: 'with room to grow.',
  studio_description: "DGS Games is an independent game studio founded and operated by Alessandro D'Agostino, based in the Province of Naples, Italy. Starting with accessible mobile games, the studio is free to explore new genres, platforms and ideas.",
  approach_title_line1: 'Made with intention.',
  approach_title_line2: 'Driven by curiosity.',
  projects_title: 'Projects.',
  projects_empty_title: 'Something is|in the making.',
  projects_empty_body: "Our first projects are taking shape. Check back soon to discover what we're creating.",
  founder_description: "DGS Games was founded by Alessandro D'Agostino, an independent creator based in the Province of Naples, Italy. The studio is currently a one-person operation, built step by step around a lasting passion for games and the craft behind them.",
  founder_name: "Alessandro D'Agostino",
  founder_role: 'Founder & Solo Game Developer',
  founder_location: 'Province of Naples, Italy'
};

async function loadJson(path, fallback) {
  try {
    const response = await fetch(path, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Could not load ${path} (${response.status})`);
    return await response.json();
  } catch (error) {
    console.warn(error.message);
    return fallback;
  }
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element && typeof value === 'string' && value.trim()) element.textContent = value;
}

function resolveAsset(path) {
  if (!path) return '';
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) return path;
  return new URL(path.replace(/^\//, ''), new URL('./', window.location.href)).href;
}

function safeExternalUrl(value = '') {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function paragraphs(value = '') {
  return String(value).trim().split(/\n\s*\n/).filter(Boolean)
    .map((part) => `<p>${escapeHtml(part).replace(/\n/g, '<br>')}</p>`).join('');
}

function formatDate(value) {
  if (!value) return '';
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return escapeHtml(value);
  return new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
}

function applySiteContent(site) {
  const content = { ...fallbackSite, ...(site || {}) };
  setText('hero-eyebrow', content.hero_eyebrow);
  setText('hero-description', content.hero_description);
  setText('hero-meta', content.hero_meta);
  setText('studio-description', content.studio_description);
  setText('founder-description', content.founder_description);
  setText('founder-name', content.founder_name);
  setText('founder-role', content.founder_role);
  setText('founder-location', content.founder_location);

  const heroTitle = document.getElementById('hero-title');
  if (heroTitle) {
    heroTitle.replaceChildren();
    const first = document.createTextNode(content.hero_line_one || fallbackSite.hero_line_one);
    const second = document.createElement('span');
    second.textContent = content.hero_line_two || fallbackSite.hero_line_two;
    heroTitle.append(first, document.createElement('br'), second);
  }

  const studioTitle = document.getElementById('studio-title');
  if (studioTitle) {
    studioTitle.replaceChildren(document.createTextNode(content.studio_title_line1 || fallbackSite.studio_title_line1));
    studioTitle.append(document.createElement('br'));
    const highlight = document.createElement('span');
    highlight.textContent = content.studio_title_line2 || fallbackSite.studio_title_line2;
    studioTitle.append(highlight);
  }

  const approachTitle = document.getElementById('approach-title');
  if (approachTitle) {
    approachTitle.replaceChildren(document.createTextNode(content.approach_title_line1 || fallbackSite.approach_title_line1));
    approachTitle.append(document.createElement('br'));
    const highlight = document.createElement('span');
    highlight.textContent = content.approach_title_line2 || fallbackSite.approach_title_line2;
    approachTitle.append(highlight);
  }

  const emptyTitle = document.querySelector('.empty-projects h3');
  if (emptyTitle) {
    const parts = (content.projects_empty_title || fallbackSite.projects_empty_title).split('|');
    emptyTitle.replaceChildren(document.createTextNode(parts[0].trim()));
    if (parts[1]) {
      emptyTitle.append(document.createElement('br'));
      const highlight = document.createElement('span');
      highlight.textContent = parts[1].trim();
      emptyTitle.append(highlight);
    }
  }
  const emptyBody = document.querySelector('.empty-projects > p:not(.empty-kicker)');
  if (emptyBody) emptyBody.textContent = content.projects_empty_body || fallbackSite.projects_empty_body;

  const projectsTitle = document.getElementById('projects-title');
  if (projectsTitle && content.projects_title) {
    projectsTitle.replaceChildren(document.createTextNode(content.projects_title.replace(/\.$/, '')));
    const dot = document.createElement('span');
    dot.className = 'red-period';
    dot.textContent = '.';
    projectsTitle.append(dot);
  }
  setText('current-year', String(new Date().getFullYear()));
}

function renderProjects(projects) {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  const visible = (Array.isArray(projects) ? projects : [])
    .filter((project) => project && project.published === true)
    .sort((a, b) => Number(a.order || 999) - Number(b.order || 999));

  if (!visible.length) return;

  grid.innerHTML = visible.map((project) => {
    const title = escapeHtml(project.title || 'Untitled project');
    const slug = encodeURIComponent(project.slug || '');
    const cover = project.cover ? `<img src="${escapeHtml(resolveAsset(project.cover))}" alt="${escapeHtml(project.cover_alt || title)}" loading="lazy">` : `<div class="project-cover-placeholder" aria-hidden="true">DGS</div>`;
    const status = escapeHtml((project.status || 'in-development').replaceAll('-', ' '));
    const platforms = Array.isArray(project.platforms) && project.platforms.length
      ? `<p class="project-platforms">${project.platforms.map(escapeHtml).join(' · ')}</p>` : '';
    const storeUrl = safeExternalUrl(project.store_url);
    const link = project.slug ? `<a class="project-link" href="?project=${slug}">Discover project <span aria-hidden="true">↗</span></a>` : '';
    const store = storeUrl ? `<a class="project-link" href="${escapeHtml(storeUrl)}" target="_blank" rel="noopener noreferrer">Visit store <span aria-hidden="true">↗</span></a>` : '';
    return `<article class="project-card">
      <div class="project-cover">${cover}</div>
      <div class="project-copy">
        <span class="project-status">${status}</span>
        <h3>${title}</h3>
        <p>${escapeHtml(project.summary || project.tagline || '')}</p>
        ${platforms}
        ${link}${store}
      </div>
    </article>`;
  }).join('');
}

function renderNews(news) {
  const visible = (Array.isArray(news) ? news : [])
    .filter((post) => post && post.published === true)
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')))
    .slice(0, 3);
  if (!visible.length) return;
  const section = document.getElementById('journal');
  const grid = document.getElementById('news-grid');
  if (!section || !grid) return;
  section.hidden = false;
  grid.innerHTML = visible.map((post) => `
    <article class="news-card">
      <span class="news-category">${escapeHtml(post.category || 'Studio update')}</span>
      <span class="news-date">${formatDate(post.date)}</span>
      <h3>${escapeHtml(post.title || 'Studio update')}</h3>
      <p>${escapeHtml(post.excerpt || '')}</p>
      ${post.slug ? `<a href="?post=${encodeURIComponent(post.slug)}">Read update <span aria-hidden="true">↗</span></a>` : ''}
    </article>`).join('');
}

function renderDynamicNavigation(pages) {
  const nav = document.getElementById('dynamic-nav');
  if (!nav) return;
  const visible = (Array.isArray(pages) ? pages : [])
    .filter((page) => page && page.published === true && page.show_in_navigation === true && page.slug)
    .sort((a, b) => Number(a.nav_order || 999) - Number(b.nav_order || 999));
  nav.innerHTML = visible.map((page) => `<a href="?page=${encodeURIComponent(page.slug)}">${escapeHtml(page.nav_label || page.title || 'Page')}</a>`).join('');
}

function renderProjectSections(sections = []) {
  if (!Array.isArray(sections)) return '';

  return sections.map((section) => {
    if (!section || typeof section !== 'object') return '';
    const heading = section.heading ? `<h2>${escapeHtml(section.heading)}</h2>` : '';

    if (section.type === 'text') {
      return `<section class="game-section game-text-section">${heading}<div class="dynamic-body">${paragraphs(section.body || '')}</div></section>`;
    }

    if (section.type === 'features') {
      const items = Array.isArray(section.items) ? section.items : [];
      if (!items.length) return '';
      return `<section class="game-section game-features-section">${heading}<div class="game-features-grid">${items.map((feature) => `
        <article class="game-feature"><h3>${escapeHtml(feature.title || '')}</h3><p>${escapeHtml(feature.description || '')}</p></article>
      `).join('')}</div></section>`;
    }

    if (section.type === 'gallery') {
      const images = Array.isArray(section.images) ? section.images.filter((entry) => entry && entry.image) : [];
      if (!images.length) return '';
      return `<section class="game-section game-gallery-section">${heading}<div class="game-gallery-grid">${images.map((entry) => {
        const src = escapeHtml(resolveAsset(entry.image));
        const alt = escapeHtml(entry.alt || 'Game screenshot');
        const caption = entry.caption ? `<figcaption>${escapeHtml(entry.caption)}</figcaption>` : '';
        return `<figure class="game-gallery-item"><img src="${src}" alt="${alt}" loading="lazy">${caption}</figure>`;
      }).join('')}</div></section>`;
    }

    if (section.type === 'trailer') {
      const embedUrl = getVideoEmbedUrl(section.video_url || '');
      if (!embedUrl) return '';
      return `<section class="game-section game-trailer-section">${heading}<div class="game-video-frame"><iframe src="${escapeHtml(embedUrl)}" title="${escapeHtml(section.heading || 'Game trailer')}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div></section>`;
    }

    if (section.type === 'cta') {
      const url = safeExternalUrl(section.button_url || '');
      const button = url && section.button_label ? `<a class="button button-primary" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(section.button_label)} <span aria-hidden="true">↗</span></a>` : '';
      return `<section class="game-section game-cta-section">${heading}${section.body ? `<p>${escapeHtml(section.body)}</p>` : ''}${button}</section>`;
    }

    return '';
  }).join('');
}

function getVideoEmbedUrl(value) {
  try {
    const url = new URL(value);
    if (!['https:', 'http:'].includes(url.protocol)) return '';
    const host = url.hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0];
      return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` : '';
    }
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      const id = url.searchParams.get('v') || url.pathname.match(/^\/(?:embed|shorts)\/([A-Za-z0-9_-]+)/)?.[1];
      return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` : '';
    }
    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const id = url.pathname.split('/').filter(Boolean).pop();
      return id && /^\d+$/.test(id) ? `https://player.vimeo.com/video/${id}` : '';
    }
  } catch {
    return '';
  }
  return '';
}

function renderDetail({ type, item }) {
  const main = document.querySelector('main');
  const dynamicPage = document.getElementById('dynamic-page');
  const header = document.querySelector('.site-header');
  const footer = document.querySelector('.site-footer');
  const nav = document.getElementById('primary-nav');
  const menuToggle = document.querySelector('.menu-toggle');
  if (!main || !dynamicPage) return;

  main.hidden = true;
  dynamicPage.hidden = false;
  if (nav) nav.hidden = true;
  if (menuToggle) menuToggle.hidden = true;
  const title = escapeHtml(item.title || 'Untitled');
  const meta = type === 'project'
    ? escapeHtml((item.status || 'Project').replaceAll('-', ' '))
    : type === 'post' ? `${escapeHtml(item.category || 'Studio update')} · ${formatDate(item.date)}` : 'DGS Games';
  const cover = item.cover ? `<img class="dynamic-cover" src="${escapeHtml(resolveAsset(item.cover))}" alt="${escapeHtml(item.cover_alt || title)}">` : '';
  const storeUrl = safeExternalUrl(item.store_url);
  const storeLink = storeUrl ? `<p><a class="project-link" href="${escapeHtml(storeUrl)}" target="_blank" rel="noopener noreferrer">Visit store <span aria-hidden="true">↗</span></a></p>` : '';
  const projectSections = type === 'project' ? renderProjectSections(item.sections) : '';
  const legacyBody = item.body || item.description || item.summary || item.excerpt || '';
  const body = projectSections || `<div class="dynamic-body">${paragraphs(legacyBody)}</div>`;
  dynamicPage.innerHTML = `<div class="container dynamic-page-inner ${type === 'project' ? 'game-page-inner' : ''}">
    <div class="breadcrumb"><a href="./">DGS Games</a><span>/</span><span>${type === 'post' ? 'News' : type === 'project' ? 'Projects' : 'Pages'}</span></div>
    <h1>${title}</h1>
    <p class="dynamic-meta">${meta}</p>
    ${cover}
    ${body}
    ${storeLink}
    <a class="dynamic-back" href="./"><span aria-hidden="true">←</span> Back to the studio</a>
  </div>`;
  if (header) header.querySelector('.brand')?.setAttribute('href', './');
  if (footer) footer.hidden = true;
  document.title = `${item.title || 'DGS Games'} — DGS Games`;
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function renderNotFound() {
  const main = document.querySelector('main');
  const dynamicPage = document.getElementById('dynamic-page');
  const footer = document.querySelector('.site-footer');
  const nav = document.getElementById('primary-nav');
  const menuToggle = document.querySelector('.menu-toggle');
  if (main) main.hidden = true;
  if (footer) footer.hidden = true;
  if (nav) nav.hidden = true;
  if (menuToggle) menuToggle.hidden = true;
  if (dynamicPage) {
    dynamicPage.hidden = false;
    dynamicPage.innerHTML = `<div class="container not-found"><div class="section-label"><span>404</span> NOT FOUND</div><h1>This page<br><span style="color:var(--red)">doesn't exist.</span></h1><a class="dynamic-back" href="./"><span aria-hidden="true">←</span> Back to DGS Games</a></div>`;
  }
  document.title = 'Page not found — DGS Games';
}

function setupMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-nav');
  if (!toggle || !nav) return;
  const close = () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
    nav.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  });
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) close();
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 680) close(); });
}

function setupReveal() {
  const targets = document.querySelectorAll('.section-label, .section-title, .principle-card, .founder-content, .empty-projects');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  targets.forEach((target) => {
    target.classList.add('reveal');
    observer.observe(target);
  });
}

async function init() {
  setupMenu();
  setupContactForm();
  const [site, projects, news, pages] = await Promise.all([
    loadJson(CONTENT_PATHS.site, fallbackSite),
    loadJson(CONTENT_PATHS.projects, []),
    loadJson(CONTENT_PATHS.news, []),
    loadJson(CONTENT_PATHS.pages, [])
  ]);

  applySiteContent(site);
  renderProjects(projects);
  renderNews(news);
  renderDynamicNavigation(pages);

  const params = new URLSearchParams(window.location.search);
  if (params.has('project')) {
    const item = (projects || []).find((entry) => entry.slug === params.get('project') && entry.published === true);
    item ? renderDetail({ type: 'project', item }) : renderNotFound();
  } else if (params.has('post')) {
    const item = (news || []).find((entry) => entry.slug === params.get('post') && entry.published === true);
    item ? renderDetail({ type: 'post', item }) : renderNotFound();
  } else if (params.has('page')) {
    const item = (pages || []).find((entry) => entry.slug === params.get('page') && entry.published === true);
    item ? renderDetail({ type: 'page', item }) : renderNotFound();
  }

  setupReveal();
}

document.addEventListener('DOMContentLoaded', init);


function setupContactForm() {
  const form=document.getElementById('contact-form');
  const status=document.getElementById('contact-status');
  const submit=form?.querySelector('button[type="submit"]');
  const label=form?.querySelector('.submit-label');
  if(!form||!status||!submit||!label) return;

  form.addEventListener('submit',async(event)=>{
    event.preventDefault();
    if(!form.reportValidity()) return;
    status.textContent='';
    status.className='form-status';
    submit.disabled=true;
    label.textContent='Sending...';
    try {
      const response=await fetch(form.action,{
        method:'POST',
        body:new FormData(form),
        headers:{Accept:'application/json'}
      });
      const result=await response.json().catch(()=>({}));
      if(!response.ok) {
        const detail=Array.isArray(result.errors)
          ? result.errors.map(error=>error.message).filter(Boolean).join(' ')
          : '';
        throw new Error(detail||'We could not send your message. Please try again or email us directly.');
      }
      form.reset();
      status.textContent='Thank you! Your message has been sent. We will get back to you soon.';
      status.classList.add('is-success');
    } catch(error) {
      status.textContent=error.message||'A network error occurred. Please try again or email studio@dgsgames.it.';
      status.classList.add('is-error');
    } finally {
      submit.disabled=false;
      label.textContent='Send message';
    }
  });
}
