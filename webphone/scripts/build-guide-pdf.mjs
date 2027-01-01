// Builds the client guide PDFs from docs/GUIDE_UTILISATEUR*.md and their screenshots, in French,
// English and Spanish.
//   node scripts/build-guide-pdf.mjs          (all three)
//   node scripts/build-guide-pdf.mjs en       (one edition: fr, en or es)
// Headless Chrome prints a branded HTML rendering; no extra dependency. When poppler's pdftotext is
// installed, a second pass writes the page numbers into the cover's table of contents.
import { spawn, spawnSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { miseEnPage } from './mise-en-page.mjs';

const GUIDE_EDITION = 'V5';
/** Date de couverture de cette édition : à changer avec son numéro. */
const GUIDE_DATE = new Date('2027-01-01');
const DOCS = resolve(import.meta.dirname, '../../docs');
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9338;
const IMAGE = /!\[([^\]]*)\]\(([^)\s]+)(?: "([^"]*)")?\)/g;
const NBSP = ' ';
const sleep = ms => new Promise(done => setTimeout(done, ms));

/** One edition per language: its Markdown, its PDF and the words printed outside the Markdown. */
const EDITIONS = {
  fr: { source: 'GUIDE_UTILISATEUR.md', output: 'ApisnixPhone-Guide-utilisateur.pdf', locale: 'fr-FR', title: 'Guide d’utilisation', contents: 'Sommaire',
    tagline: 'Votre téléphone professionnel dans le navigateur : rien à installer, vous ouvrez la page, vous vous connectez, vous appelez.' },
  en: { source: 'GUIDE_UTILISATEUR.en.md', output: 'ApisnixPhone-User-guide.pdf', locale: 'en-GB', title: 'User guide', contents: 'Contents',
    tagline: 'Your business phone in the browser: nothing to install, you open the page, sign in and call.' },
  es: { source: 'GUIDE_UTILISATEUR.es.md', output: 'ApisnixPhone-Guia-de-uso.pdf', locale: 'es-ES', title: 'Guía de uso', contents: 'Índice',
    tagline: 'Tu teléfono profesional en el navegador: nada que instalar, abres la página, inicias sesión y llamas.' },
};
const chosen = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(EDITIONS);
for (const lang of chosen) if (!EDITIONS[lang]) throw new Error(`Édition inconnue : ${lang} (fr, en ou es)`);

// Screenshot shape decides its size: desktop captures are wide, phone-panel captures portrait or tall.
const shapes = new Map();
async function readShapes(markdown) {
  for (const [, , src] of markdown.matchAll(IMAGE)) {
    const png = await readFile(join(DOCS, src));
    const ratio = png.readUInt32BE(16) / png.readUInt32BE(20);
    shapes.set(src, ratio > 1.2 ? 'wide' : ratio < 0.55 ? 'tall' : 'portrait');
  }
}

const escape = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const image = (alt, src, height) => `<img class="${shapes.get(src)}"${height ? ` style="height:${height}mm;width:auto;max-height:none"` : ''} src="${pathToFileURL(join(DOCS, src))}" alt="${escape(alt)}">`;
// French spacing: guillemets and : ; ? ! never end up alone at a line edge.
const frenchSpacing = text => text.replace(/« /g, '«' + NBSP).replace(/ ([»:;?!])/g, NBSP + '$1');
const inline = (text, lang) => (lang === 'fr' ? frenchSpacing(escape(text)) : escape(text))
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\[([^\]]+)\]\((https?:[^)\s]+|mailto:[^)\s]+)\)/g, '<a href="$2">$1</a>');

/** Splits the small Markdown subset the guide uses into headings, image lines and ready HTML blocks. */
function toBlocks(source, lang) {
  const lines = source.split('\n');
  const blocks = [];
  let index = 0;
  const gather = test => { const block = []; while (index < lines.length && test(lines[index])) block.push(lines[index++]); return block; };
  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) { index++; continue; }
    const heading = /^(#{1,3}) (.+)$/.exec(line);
    if (heading) { blocks.push({ heading: heading[2], level: heading[1].length }); index++; continue; }
    if (line.startsWith('|')) {
      const [head, , ...body] = gather(l => l.startsWith('|')).map(row => row.slice(1, -1).split('|').map(cell => cell.trim()));
      blocks.push({ html: `<table><thead><tr>${head.map(cell => `<th>${inline(cell, lang)}</th>`).join('')}</tr></thead><tbody>`
        + body.map(row => `<tr>${row.map(cell => `<td>${inline(cell, lang)}</td>`).join('')}</tr>`).join('') + '</tbody></table>' });
      continue;
    }
    if (line.startsWith('- ')) {
      const items = [];
      while (index < lines.length && (lines[index].startsWith('- ') || lines[index].startsWith('  '))) {
        if (lines[index].startsWith('- ')) items.push(lines[index].slice(2)); else items[items.length - 1] += ' ' + lines[index].trim();
        index++;
      }
      blocks.push({ html: '<ul>' + items.map(item => `<li>${inline(item, lang)}</li>`).join('') + '</ul>' });
      continue;
    }
    if (line.startsWith('>')) {
      // « > ☎️ … » is a rule to remember, set in bold blue; « > - … » lines inside the box make a list.
      const box = gather(l => l.startsWith('>')).map(l => l.replace(/^> ?/, ''));
      const list = box.filter(l => l.startsWith('- '));
      const first = box.findIndex(l => l.startsWith('- '));
      const before = box.slice(0, list.length ? first : undefined).join(' ');
      const after = list.length ? box.slice(first + list.length).join(' ') : '';
      blocks.push({ html: `<blockquote${before.startsWith('☎️') ? ' class="key"' : ''}>${inline(before, lang)}`
        + (list.length ? `<ul>${list.map(item => `<li>${inline(item.slice(2), lang)}</li>`).join('')}</ul>${inline(after, lang)}` : '') + '</blockquote>' });
      continue;
    }
    const paragraph = gather(l => l.trim() && !/^(#{1,3} |\||- |>)/.test(l)).join(' ');
    if (!paragraph.replace(IMAGE, '').trim()) { blocks.push({ images: [...paragraph.matchAll(IMAGE)].map(([, alt, src, title]) => ({ alt, src, title })) }); continue; }
    blocks.push({ html: `<p>${inline(paragraph, lang)}</p>` });
  }
  return blocks;
}

/**
 * An image line titled "gauche" or "droite" takes that side; the text up to the next heading, image or table sits beside it.
 * A height in the title ("gauche 90mm", "60mm") overrides the default size of every image on the line.
 * These layout words stay French in every edition.
 */
function toHtml(source, sections, lang) {
  const blocks = toBlocks(source, lang);
  const html = [];
  for (let index = 0; index < blocks.length; index++) {
    const { heading, level, images, html: block } = blocks[index];
    if (heading) { html.push(`<h${level}${level === 2 ? ` id="s${sections.indexOf(heading)}"` : ''}>${inline(heading, lang)}</h${level}>`); continue; }
    if (!images) { html.push(block); continue; }
    const [, place, height] = /^(gauche|droite)? ?(?:(\d+)mm)?$/.exec(images[0].title ?? '') ?? [];
    const figure = images.length === 1 ? `<figure>${image(images[0].alt, images[0].src, height)}</figure>`
      : `<figure class="row">${images.map(({ alt, src }) => `<div>${image(alt, src, height)}<figcaption>${escape(alt)}</figcaption></div>`).join('')}</figure>`;
    const side = { gauche: 'left', droite: 'right' }[place];
    if (!side) { html.push(figure); continue; }
    const text = [];
    // A table always takes the full width: it ends the text beside the image.
    while (blocks[index + 1]?.html && !blocks[index + 1].html.startsWith('<table')) text.push(blocks[++index].html);
    html.push(`<div class="split ${side}">${figure}<div class="text">${text.join('')}</div></div>`);
  }
  return html.join('\n');
}

const logo = pathToFileURL(resolve(DOCS, '../branding/apisnix-mark.png'));

/** Reads one edition: its sections, and its HTML page once the section page numbers are known. */
async function edition(lang) {
  const settings = EDITIONS[lang];
  const markdown = (await readFile(join(DOCS, settings.source), 'utf8')).replace(/<!--[\s\S]*?-->\n*/g, '');
  await readShapes(markdown);
  const [, ...rest] = markdown.split('\n');
  const intro = rest.join('\n').split('\n## ')[0];
  const body = '## ' + rest.join('\n').split('\n## ').slice(1).join('\n## ');
  const sections = [...body.matchAll(/^## (.+)$/gm)].map(match => match[1]);
  // Édition du guide (diffusé sous « ApisnixPhone - V<n>.pdf ») : l'augmenter à chaque nouvelle version remise aux clients.
  const version = `${GUIDE_EDITION} · ${/ApisnixPhone Web \d+(?:\.\d+)*/.exec(markdown)?.[0] ?? 'ApisnixPhone Web'}`;
  const today = new Intl.DateTimeFormat(settings.locale, { month: 'long', year: 'numeric' }).format(GUIDE_DATE);
  const contents = pages => sections.map((title, index) => {
    const [, number, name] = /^(?:(\d+)\. )?(.+)$/.exec(title);
    return `<a href="#s${index}"><span class="n">${number ?? '•'}</span><span class="t">${inline(name, lang)}</span><span class="p">${pages?.[index] ?? ''}</span></a>`;
  }).join('');
  const page = pages => pageHtml({ lang, settings, version, today, contents: contents(pages), intro: toHtml(intro, sections, lang), body: toHtml(body, sections, lang) });
  return { settings, sections, page };
}

const pageHtml = ({ lang, settings, version, today, contents, intro, body }) => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>ApisnixPhone — ${escape(settings.title)}</title><style>
  @page { size: A4; margin: 17mm 16mm 18mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 10.6pt/1.55 -apple-system, "Helvetica Neue", "Segoe UI", Arial, sans-serif; color: #141d38; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  /* Couverture verte : chaque manuel APISNIX a sa couleur (agent bleu électrique, administration bleu ciel, supervision violet, ApisnixPhone vert). */
  /* Ni ombre floue, ni dégradé transparent : l'Aperçu du Mac les affiche en bandes grises. */
  .cover { --c1: #16b982; --c2: #0d9f70; --c3: #04785a; height: 258mm; display: flex; flex-direction: column; justify-content: space-between; padding: 20mm 14mm 12mm; border-radius: 6mm; color: #fff; page-break-after: always;
    background: linear-gradient(155deg, var(--c1) 0%, var(--c2) 52%, var(--c3) 100%); }
  .cover img { width: 30mm; height: 30mm; padding: 3mm; border-radius: 7mm; background: #fff; box-shadow: 0 0 0 1mm #ffd21f; }
  .cover h1 { font-size: 34pt; line-height: 1.08; letter-spacing: -1pt; margin: 12mm 0 4mm; border: 0; }
  .cover h1 span { text-decoration: underline #ffd21f 1.6mm; text-underline-offset: 1.2mm; text-decoration-skip-ink: none; }
  .cover p { font-size: 13pt; color: #ffffffe0; max-width: 120mm; margin: 0 0 8mm; }
  .cover small { display: inline-block; padding: 1mm 3mm; border-radius: 10mm; background: #ffffff26; border: .3mm solid #ffffff45; font-size: 9.5pt; color: #fff; letter-spacing: .6pt; }
  .toc { padding: 5mm 6mm 4mm; border-radius: 4mm; background: #ffffff24; border: .3mm solid #ffffff55; }
  .toc h2 { margin: 0 0 3mm; padding: 0; border: 0; color: #fff; font-size: 10pt; letter-spacing: 1.2pt; text-transform: uppercase; }
  .toc nav { columns: 2; column-gap: 10mm; }
  .toc a { display: flex; align-items: baseline; gap: 2.5mm; padding: 1.3mm 0; border-bottom: .2mm dotted #ffffff55; color: #fff; text-decoration: none; font-size: 10.2pt; break-inside: avoid; }
  .toc .n { width: 5mm; color: #ffd21f; font-weight: 700; text-align: right; } .toc .t { flex: 1; } .toc .p { color: #ffffffd0; font-variant-numeric: tabular-nums; }
  .intro { padding: 4mm 5mm; border-radius: 3mm; background: #fff7d6; border-left: 1.2mm solid #f2b900; margin-bottom: 6mm; }
  .intro p { margin: 0 0 2mm; } .intro p:last-child { margin: 0; }
  h2 { font-size: 16pt; letter-spacing: -.3pt; margin: 8mm 0 3mm; padding-bottom: 1.5mm; border-bottom: .8mm solid #ffd21f; color: #0b1230; page-break-after: avoid; }
  h3 { font-size: 12pt; margin: 6mm 0 2mm; page-break-after: avoid; }
  p { margin: 0 0 3mm; } ul { margin: 0 0 3mm; padding-left: 5mm; } li { margin-bottom: 1.2mm; }
  strong { color: #0b1230; } code { font: 9.5pt ui-monospace, Menlo, monospace; padding: .3mm 1.2mm; border-radius: 1mm; background: #eef0ff; color: #1010ff; }
  p a, li a, td a { color: #1010ff; text-decoration: none; white-space: nowrap; }
  figure { margin: 4mm 0 5mm; text-align: center; page-break-inside: avoid; }
  img { max-width: 100%; max-height: 118mm; border-radius: 2.5mm; border: .3mm solid #e4e8f2; }
  figure.row { display: flex; justify-content: center; gap: 5mm; } figure.row img { height: 64mm; max-height: none; }
  figcaption { margin-top: 1.5mm; font-size: 8.8pt; color: #5f6b86; }
  .split { display: flex; align-items: center; gap: 7mm; margin: 2mm 0 4mm; page-break-inside: avoid; }
  .split.right { flex-direction: row-reverse; }
  .split figure { flex: none; margin: 0; } .split .text { flex: 1; min-width: 0; } .split .text > :last-child { margin-bottom: 0; }
  .split img.wide { width: 94mm; } .split img.portrait { height: 76mm; } .split img.tall { height: 96mm; } .split figure.row img { height: 66mm; }
  table { width: 100%; border-collapse: collapse; margin: 2mm 0 5mm; font-size: 9.6pt; page-break-inside: avoid; }
  th { text-align: left; background: #0b1230; color: #fff; padding: 2mm 2.5mm; font-weight: 600; } th:first-child { border-radius: 1.5mm 0 0 0; } th:last-child { border-radius: 0 1.5mm 0 0; }
  td { padding: 2mm 2.5mm; border-bottom: .3mm solid #e4e8f2; vertical-align: top; } tr:nth-child(even) td { background: #f8f9fd; }
  td:first-child { width: 38%; }
  blockquote { margin: 3mm 0 5mm; padding: 3.5mm 5mm; border-radius: 3mm; background: #eef0ff; border-left: 1.2mm solid #1010ff; page-break-inside: avoid; }
  blockquote.key { background: #e3e7ff; border: .5mm solid #1010ff; border-left-width: 2mm; color: #1010ff; font-weight: 600; } blockquote.key strong { color: #1010ff; font-weight: 800; } blockquote.key ul { margin: 1.5mm 0; } blockquote.key li { margin-bottom: .6mm; white-space: nowrap; }
</style></head><body>
  <section class="cover"><div><img src="${logo}" alt="APISNIX"><h1>ApisnixPhone<br><span>${escape(settings.title)}</span></h1>
    <p>${inline(settings.tagline, lang)}</p>
    <small>${escape(version)} · ${escape(today)} · APISNIX</small></div>
    <div class="toc"><h2>${escape(settings.contents)}</h2><nav>${contents}</nav></div></section>
  <div class="intro">${intro}</div>
  ${body}
</body></html>`;

/** Finds the page of each section heading in the printed PDF, or null without pdftotext. */
function sectionPages(pdf, sections) {
  const result = spawnSync('pdftotext', ['-layout', pdf, '-'], { encoding: 'utf8' });
  if (result.status !== 0) return null;
  const printed = result.stdout.split('\f').map(text => text.normalize('NFKC').replace(/[’]/g, "'").replace(/\s+/g, ' '));
  // The cover lists every title, so the search starts on the second page.
  return sections.map(title => {
    const found = printed.findIndex((text, index) => index > 0 && text.includes(title.replace(/[’]/g, "'")));
    return found > 0 ? found + 1 : '';
  });
}

const work = await mkdtemp(join(tmpdir(), 'apisnix-guide-pdf-'));
const htmlPath = join(work, 'guide.html');
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${join(work, 'profile')}`, '--no-first-run',
  '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
let socket;
try {
  for (let attempt = 0; attempt < 50 && !socket; attempt++) {
    try {
      const target = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find(item => item.type === 'page');
      if (target) socket = new WebSocket(target.webSocketDebuggerUrl);
    } catch { await sleep(200); }
  }
  await new Promise((done, fail) => { socket.onopen = done; socket.onerror = fail; });
  let id = 0;
  const pending = new Map();
  socket.onmessage = event => { const message = JSON.parse(event.data); pending.get(message.id)?.(message); pending.delete(message.id); };
  const send = (method, params = {}) => new Promise((done, fail) => {
    pending.set(++id, message => (message.error ? fail(new Error(message.error.message)) : done(message.result)));
    socket.send(JSON.stringify({ id, method, params }));
  });
  await send('Page.enable');
  let voids = null;
  const print = async (html, output, title) => {
    await writeFile(htmlPath, html);
    await send('Page.navigate', { url: pathToFileURL(htmlPath).href });
    await sleep(2500);
    const broken = await send('Runtime.evaluate', { expression: '[...document.images].filter(i => !i.complete || !i.naturalWidth).length', returnByValue: true });
    if (broken.result.value) throw new Error(`${broken.result.value} image(s) introuvable(s)`);
    // Chooses where pages start and resizes captures a little, so no page is left half empty.
    const layout = await send('Runtime.evaluate', { expression: miseEnPage(), returnByValue: true });
    if (layout.exceptionDetails) throw new Error('Mise en page : ' + (layout.exceptionDetails.exception?.description ?? layout.exceptionDetails.text));
    voids = layout.result.value;
    const { data } = await send('Page.printToPDF', {
      printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: `<div style="width:100%;font:8pt -apple-system,Arial;color:#8f99b0;padding:0 16mm;display:flex;justify-content:space-between"><span>ApisnixPhone — ${escape(title)}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
    });
    await writeFile(output, Buffer.from(data, 'base64'));
  };
  for (const lang of chosen) {
    const { settings, sections, page } = await edition(lang);
    const output = join(DOCS, settings.output);
    // Placeholder numbers keep the cover the same size in both passes.
    await print(page(sections.map(() => '00')), output, settings.title);
    const pages = sectionPages(output, sections);
    await print(page(pages), output, settings.title);
    if (!pages) console.warn('pdftotext absent : sommaire sans numéros de page');
    console.log('✓', output, Math.round((await readFile(output)).length / 1024) + ' Ko', pages ? `· sommaire p. ${pages.join(', ')}` : '', voids ? `· vide par page : ${voids.map(p => p.vide + ' %').join(', ')}` : '· mise en page simple');
  }
} finally {
  socket?.close();
  chrome.kill();
  await sleep(300);
  await rm(work, { recursive: true, force: true }).catch(() => undefined);
}
