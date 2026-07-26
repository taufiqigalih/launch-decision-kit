/* Launch Decision Kit — docs site. No bundler, no CDN dependency.
   Fetches the repo's real markdown files at load time and renders them with a
   small hand-rolled parser scoped to exactly what this repo's markdown uses. */

const IS_LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname) || location.protocol === 'file:';
const REPO = 'taufiqigalih/launch-decision-kit';
const RAW_BASE = `https://raw.githubusercontent.com/${REPO}/main`;
const BLOB_BASE = `https://github.com/${REPO}/blob/main/`;
// Locally, a plain file server rooted at the repo serves sibling folders directly.
// Deployed via GitHub Pages from /docs, only docs/ is published, so content is
// fetched from the repo's raw content host instead — same files, same source of
// truth, no separate copy to fall out of sync.
const CONTENT_BASE = IS_LOCAL ? '..' : RAW_BASE;

function githubBlobUrl(path) { return BLOB_BASE + path; }

async function fetchMd(path) {
  // no-store: this site's whole premise is that it never drifts from the repo's
  // real files. A cached fetch would silently defeat that after any edit.
  const res = await fetch(`${CONTENT_BASE}/${path}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Couldn't load ${path} (${res.status})`);
  return res.text();
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function parseFrontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  const fields = {};
  if (m) {
    m[1].split('\n').forEach((line) => {
      const idx = line.indexOf(':');
      if (idx === -1) return;
      fields[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
    });
  }
  return fields;
}

function stripFrontmatter(md) {
  return md.replace(/^---\n[\s\S]*?\n---\n?/, '');
}

function stripHtmlComments(md) {
  return md.replace(/<!--[\s\S]*?-->\n?/g, '');
}

/* ---- minimal markdown renderer: headers, bold/italic, links, inline code,
   fenced code blocks, blockquotes, lists, tables, hr, paragraphs. Nothing else,
   because nothing else appears in this repo's markdown. ---- */

function inline(text) {
  let t = escapeHtml(text);
  t = t.replace(/`([^`]+)`/g, '<code>$1</code>');
  t = t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<em>$2</em>');
  t = t.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  return t;
}

function splitRow(line) {
  let l = line.trim();
  if (l.startsWith('|')) l = l.slice(1);
  if (l.endsWith('|')) l = l.slice(0, -1);
  return l.split('|').map((s) => s.trim());
}

function renderMarkdown(md) {
  md = stripHtmlComments(stripFrontmatter(md));
  const lines = md.split('\n');
  let html = '';
  let inCode = false;
  let codeBuf = [];
  let codeLang = '';
  let listBuf = [];
  let listType = null;
  let tableBuf = [];

  function flushList() {
    if (!listBuf.length) return;
    const tag = listType === 'ol' ? 'ol' : 'ul';
    html += `<${tag}>${listBuf.map((li) => `<li>${inline(li)}</li>`).join('')}</${tag}>`;
    listBuf = [];
    listType = null;
  }

  function flushTable() {
    if (!tableBuf.length) return;
    const [headerLine, , ...rows] = tableBuf; // skip separator row
    const headers = splitRow(headerLine);
    html += '<div class="table-wrap"><table><thead><tr>' +
      headers.map((h) => `<th>${inline(h)}</th>`).join('') + '</tr></thead><tbody>';
    rows.forEach((r) => {
      const cells = splitRow(r);
      html += '<tr>' + cells.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>';
    });
    html += '</tbody></table></div>';
    tableBuf = [];
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.trim().startsWith('```')) {
      if (!inCode) {
        flushList();
        flushTable();
        inCode = true;
        codeLang = line.trim().slice(3);
        codeBuf = [];
      } else {
        html += `<pre><code class="lang-${escapeHtml(codeLang)}">${escapeHtml(codeBuf.join('\n'))}</code></pre>`;
        inCode = false;
      }
      continue;
    }
    if (inCode) { codeBuf.push(line); continue; }

    if (/^\s*\|.*\|\s*$/.test(line)) { tableBuf.push(line); continue; }
    if (tableBuf.length) flushTable();

    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      flushList();
      const level = h[1].length;
      const text = h[2].trim();
      html += `<h${level} id="${slugify(text)}">${inline(text)}</h${level}>`;
      continue;
    }

    if (/^\s*>\s?/.test(line)) {
      flushList();
      html += `<blockquote>${inline(line.replace(/^\s*>\s?/, ''))}</blockquote>`;
      continue;
    }

    if (/^\s*---\s*$/.test(line)) { flushList(); html += '<hr>'; continue; }

    const ol = line.match(/^\s*\d+\.\s+(.*)$/);
    const ul = line.match(/^\s*[-*]\s+(.*)$/);
    if (ol) { if (listType !== 'ol') { flushList(); listType = 'ol'; } listBuf.push(ol[1]); continue; }
    if (ul) { if (listType !== 'ul') { flushList(); listType = 'ul'; } listBuf.push(ul[1]); continue; }
    if (listBuf.length) flushList();

    if (line.trim() === '') continue;

    html += `<p>${inline(line)}</p>`;
  }
  flushList();
  flushTable();
  return html;
}

/* Wraps evidence sub-lists (Known / Assumed / Unvalidated) with semantic
   styling — the one place this renderer knows about this repo's content, not
   just markdown in general. */
function enhanceEvidenceLists(container) {
  const classFor = { known: 'known', assumed: 'assumed', unvalidated: 'open' };
  container.querySelectorAll('p').forEach((p) => {
    if (p.children.length !== 1 || p.children[0].tagName !== 'STRONG') return;
    const key = p.textContent.trim().toLowerCase();
    if (!(key in classFor)) return;
    const cls = classFor[key];
    p.classList.add('chip-label', cls);
    const next = p.nextElementSibling;
    if (next && next.tagName === 'UL') next.classList.add('chip-list', cls);
  });
}

/* Resolves a relative href against the repo-root-relative folder the linking
   file actually lives in (e.g. examples/README.md links with "./foo.md", which
   only makes sense relative to examples/, not the repo root). */
function joinPath(base, rel) {
  const baseParts = base ? base.split('/').filter(Boolean) : [];
  for (const part of rel.split('/')) {
    if (part === '.' || part === '') continue;
    if (part === '..') { baseParts.pop(); continue; }
    baseParts.push(part);
  }
  return baseParts.join('/');
}

/* Maps a repo-root-relative path to an in-app hash route, or null if it isn't
   one of this repo's own content files. */
function resolveInternalLink(repoPath) {
  if (repoPath.startsWith('spec/')) return '#/spec';
  if (repoPath.startsWith('templates/')) return '#/templates';
  if (repoPath === 'examples' || repoPath === 'examples/README.md') return '#/examples';
  if (repoPath.startsWith('examples/')) {
    const slug = repoPath.replace('examples/', '').replace(/\.md$/, '');
    return slug === 'README' ? '#/examples' : `#/examples/${slug}`;
  }
  if (repoPath === 'practice' || repoPath === 'practice/README.md') return '#/practice';
  if (repoPath.startsWith('practice/')) {
    const m = repoPath.match(/^practice\/([^/]+)\//);
    return m ? `#/practice/${m[1]}` : '#/practice';
  }
  if (repoPath.startsWith('skills/')) return '#/skills';
  return null;
}

/* basePath is the repo-root-relative folder of the markdown file being
   rendered into `container` — required to resolve its relative links correctly. */
function postProcessLinks(container, basePath = '') {
  container.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href');
    if (href.startsWith('#')) return; // in-app route or in-page anchor, already correct
    if (/^(https?:)?\/\//.test(href) || href.startsWith('mailto:')) {
      a.target = '_blank';
      a.rel = 'noopener';
      return;
    }
    const repoPath = joinPath(basePath, href);
    const resolved = resolveInternalLink(repoPath);
    if (resolved) { a.setAttribute('href', resolved); return; }
    // Not one of this repo's rendered pages (CONTRIBUTING.md, LICENSE, etc.)
    // -> point at the real file on GitHub rather than a dead link.
    a.setAttribute('href', githubBlobUrl(repoPath));
    a.target = '_blank';
    a.rel = 'noopener';
  });
}

/* ---- page renderers ---- */

async function renderHome(main) {
  const md = await fetchMd('README.md');
  main.innerHTML = `<div class="doc-page">${renderMarkdown(md)}</div>`;
  enhanceEvidenceLists(main);
  postProcessLinks(main, '');
}

async function renderSpec(main) {
  const md = await fetchMd('spec/launch-decision-record.md');
  main.innerHTML = `<div class="toc-layout"><nav class="page-toc" id="page-toc"></nav>` +
    `<div class="doc-page" id="spec-content">${renderMarkdown(md)}</div></div>`;
  postProcessLinks(main, 'spec');
  buildToc(main.querySelector('#spec-content'), main.querySelector('#page-toc'));
}

function buildToc(content, tocEl) {
  const headings = content.querySelectorAll('h2, h3');
  if (!headings.length) { tocEl.remove(); return; }
  tocEl.innerHTML = Array.from(headings)
    .map((h) => `<a href="#${h.id}" class="toc-${h.tagName.toLowerCase()}">${h.textContent}</a>`)
    .join('');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      tocEl.querySelectorAll('a').forEach((a) => a.classList.remove('active'));
      const link = tocEl.querySelector(`a[href="#${e.target.id}"]`);
      if (link) link.classList.add('active');
    });
  }, { rootMargin: '-15% 0px -70% 0px' });
  headings.forEach((h) => obs.observe(h));
}

async function renderTemplates(main) {
  const files = [
    { path: 'templates/ldr-minimal.md', title: 'Minimal — under 10 minutes' },
    { path: 'templates/ldr-full.md', title: 'Full' },
    { path: 'templates/leadership-brief.md', title: 'Leadership brief' },
  ];
  const contents = await Promise.all(files.map((f) => fetchMd(f.path)));
  main.innerHTML = `<div class="doc-page"><h1>Templates</h1>` +
    `<p class="page-intro">Copy the raw markdown into your own notes, ticket, or repo.</p>` +
    files.map((f, i) => `
      <section class="template-block">
        <div class="template-head"><h2>${f.title}</h2><button class="copy-btn" data-idx="${i}">Copy markdown</button></div>
        ${renderMarkdown(contents[i])}
      </section>`).join('') + `</div>`;
  main.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.idx);
      navigator.clipboard.writeText(contents[i]).then(() => {
        const orig = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(() => { btn.textContent = orig; }, 1500);
      });
    });
  });
  postProcessLinks(main, 'templates');
}

async function renderExamplesIndex(main) {
  const md = await fetchMd('examples/README.md');
  main.innerHTML = `<div class="doc-page">${renderMarkdown(md)}</div>`;
  postProcessLinks(main, 'examples');
}

async function renderExampleDetail(main, slug) {
  const md = await fetchMd(`examples/${slug}.md`);
  main.innerHTML = `<div class="doc-page"><a href="#/examples" class="back-link">&larr; All examples</a>${renderMarkdown(md)}</div>`;
  enhanceEvidenceLists(main);
  postProcessLinks(main, 'examples');
}

async function renderPracticeIndex(main) {
  const md = await fetchMd('practice/README.md');
  main.innerHTML = `<div class="doc-page">${renderMarkdown(md)}</div>`;
  postProcessLinks(main, 'practice');
}

async function renderPracticeDetail(main, slug) {
  const promptMd = await fetchMd(`practice/${slug}/prompt.md`);
  main.innerHTML = `<div class="doc-page"><a href="#/practice" class="back-link">&larr; All scenarios</a>` +
    `${renderMarkdown(promptMd)}` +
    `<div class="reveal-wrap"><button class="reveal-btn" id="reveal-btn">Reveal the model answer</button>` +
    `<div class="reveal-content" id="reveal-content" hidden></div></div></div>`;
  postProcessLinks(main, `practice/${slug}`);
  const btn = main.querySelector('#reveal-btn');
  const box = main.querySelector('#reveal-content');
  btn.addEventListener('click', async () => {
    btn.disabled = true;
    btn.textContent = 'Loading…';
    try {
      const answerMd = await fetchMd(`practice/${slug}/model-answer.md`);
      box.innerHTML = renderMarkdown(answerMd);
      enhanceEvidenceLists(box);
      postProcessLinks(box, `practice/${slug}`);
      box.hidden = false;
      btn.remove();
    } catch (err) {
      btn.disabled = false;
      btn.textContent = 'Reveal the model answer';
    }
  });
}

async function renderSkills(main) {
  const skills = ['launch-decision-record', 'leadership-brief', 'incident-decision-log'];
  const raws = await Promise.all(skills.map((s) => fetchMd(`skills/${s}/SKILL.md`)));
  const items = raws.map((raw, i) => {
    const fm = parseFrontmatter(raw);
    return `<li><h3>${skills[i]}</h3><p>${escapeHtml(fm.description || '')}</p>` +
      `<a href="${githubBlobUrl('skills/' + skills[i] + '/SKILL.md')}" target="_blank" rel="noopener">View SKILL.md &#8599;</a></li>`;
  }).join('');
  main.innerHTML = `<div class="doc-page"><h1>Skills</h1>` +
    `<p class="page-intro">Three Claude Agent Skills. Copy the folder into your own <code>.claude/skills/</code>, or point your tool's skill loader at it directly.</p>` +
    `<ul class="skills-list">${items}</ul></div>`;
}

function renderNotFound(main) {
  main.innerHTML = `<div class="doc-page"><h1>Not found</h1><p><a href="#/">Back home</a>.</p></div>`;
}

/* ---- router ---- */

const ROUTES = {
  '/': renderHome,
  '/spec': renderSpec,
  '/templates': renderTemplates,
  '/examples': renderExamplesIndex,
  '/practice': renderPracticeIndex,
  '/skills': renderSkills,
};

function matchRoute(path) {
  if (ROUTES[path]) return { fn: ROUTES[path], param: null };
  let m = path.match(/^\/examples\/([^/]+)$/);
  if (m) return { fn: renderExampleDetail, param: m[1] };
  m = path.match(/^\/practice\/([^/]+)$/);
  if (m) return { fn: renderPracticeDetail, param: m[1] };
  return { fn: renderNotFound, param: null };
}

function updateActiveNav(path) {
  const segs = path.split('/').filter(Boolean);
  const top = segs.length ? '/' + segs[0] : '/';
  document.querySelectorAll('.navbar a[data-route]').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === top);
  });
}

async function route() {
  const hash = location.hash;
  if (hash && !hash.startsWith('#/')) return; // in-page anchor (TOC), not a route
  const path = hash.replace(/^#/, '') || '/';
  const { fn, param } = matchRoute(path);
  updateActiveNav(path);
  const main = document.getElementById('main');
  main.innerHTML = '<p class="loading">Loading&hellip;</p>';
  window.scrollTo(0, 0);
  try {
    await fn(main, param);
  } catch (err) {
    main.innerHTML = `<div class="doc-page error"><h1>Couldn't load this page</h1><p>${escapeHtml(String(err.message || err))}</p></div>`;
  }
}

window.addEventListener('hashchange', route);
window.addEventListener('DOMContentLoaded', route);

/* Delegated click handling for in-app route links, instead of relying only on
   the browser's native "clicking a # link updates the hash" behavior. Handles
   the common SPA edge case where a link points at the route already showing
   (no hashchange fires) by forcing a re-render, and is more robust inside
   embedded/preview contexts where native anchor semantics can be unreliable. */
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#/"]');
  if (!a) return;
  e.preventDefault();
  const href = a.getAttribute('href');
  if (href === location.hash) { route(); return; }
  location.hash = href;
});
