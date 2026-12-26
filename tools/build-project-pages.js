const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const projects = JSON.parse(fs.readFileSync(path.join(root, 'projects.json'), 'utf8'));
const caseStudies = JSON.parse(fs.readFileSync(path.join(root, 'case-studies.json'), 'utf8'));

const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);

function renderCaseSection(section, index) {
  const headingId = `case-section-${index + 1}`;
  const heading = escapeHtml(section.heading);
  const intro = section.intro ? `<p class="case-study-intro">${escapeHtml(section.intro)}</p>` : '';

  if (section.type === 'flow') {
    const items = section.items.map((item, itemIndex) => `
          <li><span class="case-flow-index">${String(itemIndex + 1).padStart(2, '0')}</span><div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.body)}</p></div></li>`).join('');
    return `<section class="case-study-section" aria-labelledby="${headingId}"><h2 id="${headingId}">${heading}</h2>${intro}<ol class="case-flow">${items}
        </ol></section>`;
  }

  if (section.type === 'decisions') {
    const items = section.items.map(item => `
          <li><strong>${escapeHtml(item.title)}</strong><p>${escapeHtml(item.body)}</p></li>`).join('');
    return `<section class="case-study-section" aria-labelledby="${headingId}"><h2 id="${headingId}">${heading}</h2>${intro}<ul class="case-decision-list">${items}
        </ul></section>`;
  }

  if (section.type === 'note') {
    return `<aside class="case-study-callout" aria-labelledby="${headingId}"><h2 id="${headingId}">${heading}</h2><p>${escapeHtml(section.body)}</p></aside>`;
  }

  return `<section class="case-study-section" aria-labelledby="${headingId}"><h2 id="${headingId}">${heading}</h2>${intro}<p>${escapeHtml(section.body)}</p></section>`;
}

function renderProjectImage(project) {
  if (!project.image) {
    return `<div class="project-title-art" role="img" aria-label="${escapeHtml(project.title)} project title panel"><span class="eyebrow">${escapeHtml(project.category)}</span><strong>${escapeHtml(project.title)}</strong></div>`;
  }

  const optimizedSource = project.optimizedImage
    ? `<source srcset="../../assets/${escapeHtml(project.optimizedImage)}" type="image/webp">`
    : '';
  return `<figure class="project-detail-figure"><button class="project-image-trigger" type="button" data-image-viewer data-caption="${escapeHtml(project.title)} project image" aria-label="Open ${escapeHtml(project.title)} project image in viewer"><picture>${optimizedSource}<img class="project-detail-image" src="../../assets/${escapeHtml(project.image)}" width="${project.width}" height="${project.height}" alt="${escapeHtml(project.alt)}" fetchpriority="high" decoding="async"></picture></button><figcaption class="project-detail-caption">Select the image to view it at full size.</figcaption></figure>`;
}

function renderSecondaryImage(project) {
  const image = project.secondaryImage;
  if (!image) return '';

  const optimizedSource = image.optimizedImage
    ? `<source srcset="../../assets/${escapeHtml(image.optimizedImage)}" type="image/webp">`
    : '';
  const title = escapeHtml(image.title);
  return `<section class="project-secondary-view" aria-labelledby="secondary-view-title"><div class="project-secondary-copy"><p class="eyebrow">Responsive interface</p><h2 id="secondary-view-title">${title}</h2><p>${escapeHtml(image.note)}</p></div><figure class="project-secondary-figure"><button class="project-secondary-trigger" type="button" data-image-viewer data-caption="${escapeHtml(project.title)} ${title.toLowerCase()}" aria-label="Open ${escapeHtml(project.title)} ${title.toLowerCase()} image in viewer"><picture>${optimizedSource}<img src="../../assets/${escapeHtml(image.image)}" width="${image.width}" height="${image.height}" alt="${escapeHtml(image.alt)}" loading="lazy" decoding="async"></picture></button><figcaption class="project-secondary-caption">Select to view the full mobile screen.</figcaption></figure></section>`;
}

for (const [index, project] of projects.entries()) {
  const caseStudy = caseStudies[project.slug];
  if (!caseStudy || !Array.isArray(caseStudy.sections)) {
    throw new Error(`Missing case-study sections for ${project.slug}`);
  }

  const title = `${project.title} | Yashvardhan Mishra`;
  const description = `${project.role}. ${project.summary}`;
  const features = project.features.map(item => `<li>${escapeHtml(item)}</li>`).join('');
  const stack = project.stack.length
    ? `<ul class="tag-list" aria-label="Technology stack">${project.stack.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
    : `<p class="no-stack">Not documented in the supplied project materials.</p>`;
  const links = project.links.map(link => {
    const emphasis = link.emphasis === 'primary' ? 'button-dark' : 'button-light';
    return `<a class="button ${emphasis}" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)} <span aria-hidden="true">↗</span></a>`;
  }).join('');
  const sections = caseStudy.sections.map(renderCaseSection).join('\n');
  const previous = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const pageNumber = String(index + 1).padStart(2, '0');
  const pageTotal = String(projects.length).padStart(2, '0');

  const html = `<!doctype html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f5f3ee" id="theme-color">
  <meta name="description" content="${escapeHtml(description)}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:image" content="../../assets/portfolio-preview.svg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="../../assets/portfolio-preview.svg">
  <title>${escapeHtml(title)}</title>
  <link rel="icon" href="../../assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="../../styles.css">
  <script>
    try { const savedTheme = localStorage.getItem('ym-theme'); if (savedTheme === 'dark' || savedTheme === 'light') document.documentElement.dataset.theme = savedTheme; } catch (_) {}
  </script>
  <script src="../../script.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="header-inner">
      <a class="brand" href="../../#top" aria-label="Yashvardhan Mishra, home"><span class="brand-mark" aria-hidden="true">YM</span><span>Yashvardhan Mishra</span></a>
      <button class="menu-toggle" id="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Open navigation"><span></span><span></span></button>
      <nav class="primary-nav" id="primary-nav" aria-label="Primary navigation"><a href="../../#work">Projects</a><a href="../../#skills">Capabilities</a><a href="../../#experience">Experience</a><a href="../../#about">About</a><a href="../../#contact">Contact</a></nav>
      <div class="header-actions"><a class="header-contact" href="mailto:yash.knp22@gmail.com">Let’s talk <span aria-hidden="true">↗</span></a><button class="theme-toggle" id="theme-toggle" type="button" aria-label="Switch to dark theme" aria-pressed="false"><span class="theme-icon" aria-hidden="true">◐</span><span class="theme-label">Dark</span></button></div>
    </div>
  </header>
  <main class="project-page section-shell" id="main">
    <header class="project-page-header">
      <div class="project-page-top"><a class="back-link" href="../../#work">← Back to Projects</a><p class="project-page-meta"><span class="project-page-index">Case study ${pageNumber} / ${pageTotal}</span><span class="project-page-category">${escapeHtml(project.category)}</span></p></div>
      <h1>${escapeHtml(project.title)}</h1>
      <p class="project-page-role"><span class="project-page-role-label">Role</span><span>${escapeHtml(project.role)}</span></p>
      <p class="project-page-lede">${escapeHtml(project.summary)}</p>
    </header>
      <div class="project-case-layout">
        <div class="project-case-intro">
        <section class="project-detail-copy" aria-labelledby="overview-title"><h2 id="overview-title">Project context</h2><p>${escapeHtml(project.overview)}</p></section>
        <section class="project-detail-copy" aria-labelledby="contribution-title"><h2 id="contribution-title">My contribution</h2><p>${escapeHtml(project.contribution)}</p></section>
        </div>
        <div class="project-case-visual">
          ${renderProjectImage(project)}
          ${renderSecondaryImage(project)}
        </div>
        <aside class="project-detail-aside" aria-labelledby="stack-title"><span class="eyebrow">Project details</span><h2 id="stack-title">Technology</h2>${stack}${project.note ? `<div class="project-detail-note-group"><h3>Preview note</h3><p class="project-detail-note">${escapeHtml(project.note)}</p></div>` : ''}<nav class="project-detail-links" aria-label="Project links">${links}</nav></aside>
        <div class="project-case-content">
        ${sections}
        <section class="project-detail-copy" aria-labelledby="features-title"><h2 id="features-title">Selected project areas</h2><ul class="detail-feature-list">${features}</ul></section>
      </div>
    </div>
    <nav class="project-next" aria-label="Other case studies"><a href="../${previous.slug}/">← ${escapeHtml(previous.title)}</a><a href="../${next.slug}/">${escapeHtml(next.title)} →</a></nav>
  </main>
  <footer class="site-footer section-shell"><a class="brand" href="../../#top"><span class="brand-mark" aria-hidden="true">YM</span><span>Yashvardhan Mishra</span></a><span class="footer-descriptor">Full-Stack Software Engineer · Applied AI · Kanpur, India</span><nav class="footer-links" aria-label="Footer links"><a href="mailto:yash.knp22@gmail.com">Email</a><a href="https://www.linkedin.com/in/yashvardhanmishra/" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="https://github.com/Yashv-22/" target="_blank" rel="noopener noreferrer">GitHub</a><a href="../../#top">Back to top ↑</a></nav><span class="footer-copyright">© <span id="copyright-year">2026</span> Yashvardhan Mishra</span></footer>
  <dialog class="image-dialog" id="image-dialog" aria-label="Project image viewer"><div class="dialog-bar"><p id="dialog-caption">Project image</p><button class="dialog-close" id="dialog-close" type="button" aria-label="Close image viewer">Close <span aria-hidden="true">×</span></button></div><img id="dialog-image" alt=""></dialog>
</body>
</html>
`;

  const directory = path.join(root, 'projects', project.slug);
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, 'index.html'), html, 'utf8');
}

console.log(`Generated ${projects.length} project case studies.`);
