#!/usr/bin/env node
// Gera o PDF para imprimir com todas as redações-modelo do e-book (uma por página, A4).
//   NODE_PATH=$(npm root -g) node build-redacoes-pdf.js            -> redacoes-modelo-pmpe.pdf
//   NODE_PATH=$(npm root -g) node build-redacoes-pdf.js saida.pdf  -> outro caminho
// Lê redacao-src/modelos.js e o CONECTIVOS de redacao-src/99-app.js, então o PDF acompanha o e-book.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const SRC = path.join(__dirname, 'redacao-src');
const OUT = path.resolve(process.argv[2] || path.join(__dirname, 'redacoes-modelo-pmpe.pdf'));
const read = f => fs.readFileSync(path.join(SRC, f), 'utf8');
const MODELOS = eval(read('modelos.js') + ';MODELOS');
const CONECTIVOS = eval(read('99-app.js').match(/const CONECTIVOS = (\[[^\]]*\]);/)[1]);

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const conRe = new RegExp('(?<![\\p{L}])(' + CONECTIVOS.map(c => c.replace(/ /g, '\\s')).join('|') + ')(?![\\p{L}])', 'gu');

// Mesma ordem do seletor do capítulo 11
const GROUPS = [
  { label: 'Uma redação por tema', list: MODELOS.filter(m => !m.base && !m.aula && !m.imp) },
  { label: 'Temas das aulas · PMPE 2027', list: MODELOS.filter(m => m.aula) },
  { label: 'Versão 2 · temas de chance alta', list: MODELOS.filter(m => m.base) },
  { label: 'Temas improváveis · fora da segurança', list: MODELOS.filter(m => m.imp) },
];
const ORDER = GROUPS.flatMap(g => g.list.map(m => ({ m, g })));
if (ORDER.length !== MODELOS.length) throw new Error(`Grupos somam ${ORDER.length}, mas há ${MODELOS.length} redações`);
const num = Object.fromEntries(ORDER.map(({ m }, i) => [m.id, i + 1]));
const v2 = Object.fromEntries(MODELOS.filter(m => m.base).map(m => [m.base, m.id]));

// Páginas fixas: 1 capa + 2 de sumário; a redação nº n fica na página FIRST + n - 1
const FIRST = 4;
const pageOf = id => FIRST + num[id] - 1;
const SUM_SPLIT = GROUPS[0].list.length; // o 1º grupo ocupa a página 2; os outros, a página 3

function lineHTML(raw, state) {
  let out = state.cls ? `<span class="t-${state.cls}">` : '';
  for (const part of raw.split(/(\{[trp]\}|\{\/\})/)) {
    if (part === '{/}') { out += '</span>'; state.cls = null; continue; }
    const k = part.match(/^\{([trp])\}$/);
    if (k) { state.cls = { t: 'tese', r: 'rep', p: 'prop' }[k[1]]; out += `<span class="t-${state.cls}">`; continue; }
    out += state.cls ? esc(part) : esc(part).replace(conRe, '<span class="t-con">$1</span>');
  }
  if (state.cls) out += '</span>';
  return out;
}

const PLABEL = ['Introdução', 'Desenv. 1', 'Desenv. 2', 'Conclusão'];
function sheet(m) {
  const state = { cls: null };
  let n = 0;
  const lis = m.p.map((par, pi) => par.map((l, li) => {
    n++;
    return `<li class="${li === 0 ? 'first' : ''}${pi > 0 && li === 0 ? ' newp' : ''}"><span class="n">${n}</span><span class="tx${li === 0 ? ' ind' : ''}">${lineHTML(l, state)}</span><span class="pl">${li === 0 ? PLABEL[pi] : ''}</span></li>`;
  }).join('')).join('');
  return `<div class="sheet"><ol>${lis}</ol></div>`;
}

const LEGEND = `<div class="legend"><span><i class="t-tese">Tese</i></span><span><i class="t-rep">Repertório</i></span><span><i class="t-con">Conectivo</i></span><span><i class="t-prop">Proposta</i></span></div>`;

function essayPage({ m, g }) {
  const n = num[m.id];
  const tags = [];
  if (m.aula) tags.push(`aula ${esc(m.aula)}`);
  if (m.prova) tags.push(`caiu na prova · ${esc(m.prova)}`);
  let xref = '';
  if (m.base) xref = `Versão 1 deste tema: nº ${num[m.base]}, página ${pageOf(m.base)}. Mesmo tema, outra tese e outros repertórios.`;
  else if (v2[m.id]) xref = `Versão 2 deste tema: nº ${num[v2[m.id]]}, página ${pageOf(v2[m.id])}.`;
  const lines = m.p.flat().length;
  return `<section class="page essay" id="r${n}">
  <div class="top"><span class="no">Nº ${n}</span><span class="grp">${esc(g.label)}</span>${tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
  <h2>${esc(m.tema)}</h2>
  <p class="meta">${esc(m.tipo)} · ${m.p.map(p => p.length).join(' + ')} = ${lines} linhas</p>
  ${xref ? `<p class="xref">${xref}</p>` : ''}
  ${LEGEND}
  ${sheet(m)}
  <div class="notes"><h3>Por que esta redação pontua alto</h3><ul>${m.notas.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
</section>`;
}

function sumRow({ m }) {
  const extra = m.base ? ' <em>versão 2</em>' : m.aula ? ` <em>aula ${esc(m.aula)}</em>` : m.prova ? ' <em>caiu em 2024</em>' : '';
  return `<a class="row" href="#r${num[m.id]}"><span class="no">${num[m.id]}</span><span class="t">${esc(m.tema)}${extra}</span><span class="pg">${pageOf(m.id)}</span></a>`;
}
function sumGroup(g) {
  return `<h3>${esc(g.label)} <small>${g.list.length} redações</small></h3>${g.list.map(m => sumRow({ m })).join('')}`;
}

const total = MODELOS.length;
const html = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<title>Redações-modelo nota 40 · Soldado PMPE</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Source+Serif+4:ital,opsz,wght@0,8..60,400..700;1,8..60,400..700&family=Kalam:wght@400;700&family=JetBrains+Mono:wght@400;600&display=swap">
<style>
@page { size: A4; margin: 13mm 15mm 15mm; }
:root {
  --ink:#16202E; --muted:#596678; --rule:#D2DAE0; --pen:#2342A6; --red:#C2362B;
  --sheet-line:#B9CBE3; --sheet-margin:#E59A93; --soft:#F3F6F8;
  --hl-tese:#FFE36E; --hl-rep:#BFEBCF; --hl-con:#C9D6FF; --hl-prop:#F5CCE8;
  --f-display:"Bricolage Grotesque","Arial Narrow",sans-serif;
  --f-body:"Source Serif 4",Georgia,serif;
  --f-hand:"Kalam","Comic Neue",cursive;
  --f-mono:"JetBrains Mono",Menlo,monospace;
}
* { box-sizing:border-box; -webkit-print-color-adjust:exact; print-color-adjust:exact; }
html, body { margin:0; background:#fff; color:var(--ink); font-family:var(--f-body); font-size:10.5pt; line-height:1.42; }
.page { break-after:page; }
.page:last-child { break-after:auto; }
h1, h2, h3 { font-family:var(--f-display); letter-spacing:-.01em; margin:0; line-height:1.15; }

/* Marcações: cor + traço diferente, para funcionar também em impressora preto e branco */
.t-tese, .t-rep, .t-con, .t-prop { border-radius:2px; text-decoration-thickness:1.5px; text-underline-offset:3px; text-decoration-skip-ink:none; }
.t-tese { background:var(--hl-tese); text-decoration-line:underline; text-decoration-style:solid; }
.t-rep  { background:var(--hl-rep);  text-decoration-line:underline; text-decoration-style:dotted; text-decoration-thickness:2px; }
.t-con  { background:var(--hl-con); }
.t-prop { background:var(--hl-prop); text-decoration-line:underline; text-decoration-style:dashed; }
.legend { display:flex; gap:14px; font-size:8.5pt; margin:0 0 4px; }
.legend i { font-style:normal; padding:0 5px; }

/* Capa */
.cover { padding-top:6mm; }
.cover .kicker { font-family:var(--f-mono); font-size:8.5pt; letter-spacing:.1em; text-transform:uppercase; color:var(--red); }
.cover h1 { font-size:34pt; font-weight:800; margin:4mm 0 3mm; }
.cover h1 b { display:inline-block; background:var(--red); color:#fff; border-radius:6px; padding:0 8px; }
.cover .lead { font-size:12.5pt; color:var(--muted); max-width:150mm; margin:0 0 7mm; }
.facts { display:grid; grid-template-columns:repeat(4,1fr); gap:3mm; margin:0 0 7mm; }
.facts div { border:1px solid var(--rule); border-radius:6px; padding:3mm; }
.facts b { display:block; font-family:var(--f-display); font-size:20pt; font-weight:800; line-height:1.05; }
.facts span { font-size:9pt; color:var(--muted); }
.cover h3 { font-size:13pt; margin:6mm 0 2.5mm; }
.map { display:grid; grid-template-columns:4fr 6fr 6fr 4fr; gap:2px; margin:0 0 2mm; }
.map i { font-style:normal; font-family:var(--f-mono); font-size:8pt; padding:6px 6px 4px; border-radius:3px; }
.map .a { background:var(--hl-tese); } .map .b { background:var(--hl-con); } .map .c { background:var(--hl-rep); } .map .d { background:var(--hl-prop); }
.keys { display:grid; grid-template-columns:1fr 1fr; gap:2mm 6mm; margin:0; padding:0; list-style:none; }
.keys li { font-size:10pt; }
.keys li i { font-style:normal; font-weight:600; padding:0 5px; margin-right:4px; }
ol.study { margin:0; padding-left:6mm; }
ol.study li { margin:0 0 1.6mm; }
.cover .foot { margin-top:6mm; font-size:9pt; color:var(--muted); border-top:1px solid var(--rule); padding-top:3mm; }

/* Sumário */
.sum h2 { font-size:18pt; margin:0 0 3mm; }
.sum h3 { font-size:10.5pt; margin:3.5mm 0 1mm; padding-bottom:1mm; border-bottom:1.5px solid var(--ink); }
.sum h3 small { font-family:var(--f-mono); font-weight:400; font-size:8pt; color:var(--muted); margin-left:6px; }
.row { display:grid; grid-template-columns:9mm 1fr 9mm; align-items:baseline; color:inherit; text-decoration:none; font-size:9.4pt; line-height:1.3; padding:.55mm 0; border-bottom:1px dotted var(--rule); }
.row .no, .row .pg { font-family:var(--f-mono); font-size:8.2pt; color:var(--muted); }
.row .pg { text-align:right; color:var(--ink); }
.row .t { overflow:hidden; }
.row em { font-style:normal; font-family:var(--f-mono); font-size:7.4pt; color:var(--red); margin-left:4px; }

/* Página de redação */
.essay .top { display:flex; flex-wrap:wrap; align-items:center; gap:6px; font-family:var(--f-mono); font-size:8pt; letter-spacing:.04em; text-transform:uppercase; color:var(--muted); margin-bottom:2mm; }
.essay .top .no { background:var(--ink); color:#fff; border-radius:4px; padding:1px 6px; font-weight:600; }
.essay .top .tag { color:var(--red); border:1px solid var(--red); border-radius:99px; padding:0 6px; }
.essay h2 { font-size:15.5pt; font-weight:700; margin:0 0 1.5mm; text-wrap:balance; }
.essay .meta { font-size:9pt; color:var(--muted); margin:0 0 1mm; }
.essay .xref { font-size:9pt; margin:0 0 1mm; color:var(--pen); }
.sheet { border:1px solid var(--rule); border-radius:5px; margin:2mm 0 4mm; }
.sheet ol { list-style:none; margin:0; padding:1mm 0; }
.sheet li { display:grid; grid-template-columns:8mm 1fr 17mm; align-items:end; height:8.7mm; border-bottom:1px solid var(--sheet-line); }
.sheet li.newp { box-shadow:inset 0 1.2px 0 #7F98BD; }
.sheet li:last-child { border-bottom:0; }
.sheet .n { align-self:stretch; display:flex; align-items:flex-end; justify-content:flex-end; padding:0 5px 1.6mm 0; border-right:2px solid var(--sheet-margin); font-family:var(--f-mono); font-size:7pt; color:var(--muted); }
.sheet .tx { font-family:var(--f-hand); font-size:11.6pt; line-height:1.25; color:var(--pen); white-space:nowrap; padding:0 2mm 1mm 3mm; overflow:visible; }
.sheet .tx.ind { padding-left:11mm; }
.sheet .pl { align-self:stretch; display:flex; align-items:flex-end; justify-content:flex-start; padding:0 0 1.8mm 1.5mm; font-family:var(--f-mono); font-size:6.1pt; text-transform:uppercase; letter-spacing:.02em; color:var(--muted); border-left:1px dashed var(--rule); }
.notes { background:var(--soft); border-radius:5px; padding:3mm 4mm 2mm; }
.notes h3 { font-size:10.5pt; margin:0 0 1.5mm; }
.notes ul { margin:0; padding-left:4.5mm; }
.notes li { font-size:9.6pt; line-height:1.38; margin:0 0 1.2mm; }
</style></head><body>

<section class="page cover">
  <div class="kicker">Soldado PMPE · Instituto AOCP · para imprimir</div>
  <h1>Redações-modelo nota <b>40</b></h1>
  <p class="lead">Todas as ${total} redações do e-book, uma por página, na folha de 20 linhas com as marcações de cada parte e as notas que explicam por que o texto pontua alto.</p>
  <div class="facts">
    <div><b>${total}</b><span>redações-modelo</span></div>
    <div><b>20</b><span>linhas em cada uma, sem exceção</span></div>
    <div><b>4-6-6-4</b><span>linhas por parágrafo</span></div>
    <div><b>${GROUPS[3].list.length}</b><span>temas improváveis, com os 2 de 2024</span></div>
  </div>

  <h3>O mapa das 20 linhas</h3>
  <div class="map"><i class="a">Introdução · 4</i><i class="b">Desenvolvimento 1 · 6</i><i class="c">Desenvolvimento 2 · 6</i><i class="d">Conclusão · 4</i></div>

  <h3>As marcações</h3>
  <ul class="keys">
    <li><i class="t-tese">Tese</i> sublinhado contínuo: o ponto de vista, no fim da introdução.</li>
    <li><i class="t-rep">Repertório</i> sublinhado pontilhado: lei, autor, dado ou fato.</li>
    <li><i class="t-con">Conectivo</i> só o fundo: as palavras que ligam as ideias.</li>
    <li><i class="t-prop">Proposta</i> sublinhado tracejado: quem faz, o quê, como e para quê.</li>
  </ul>
  <p style="font-size:9pt;color:var(--muted);margin:2mm 0 0">Os traços diferentes deixam as marcações visíveis mesmo em impressora preto e branco.</p>

  <h3>Como estudar com estas folhas</h3>
  <ol class="study">
    <li><b>Leia uma redação por dia</b> e ache as quatro peças: tese, repertórios, conectivos e proposta.</li>
    <li><b>Copie à mão</b> uma redação na folha de 20 linhas para treinar o tamanho da sua letra e o mapa 4-6-6-4.</li>
    <li><b>Cubra o texto</b>, leia só o tema e escreva a sua versão. Depois compare com o modelo.</li>
    <li><b>Grife com caneta</b> os repertórios que você quer decorar e anote na margem onde mais podem servir.</li>
    <li><b>Compare as versões 1 e 2</b> do mesmo tema: o tema é igual, mas a tese e os argumentos mudam.</li>
    <li><b>Treine os temas improváveis</b> (nº ${num[GROUPS[3].list[0].id]} a ${num[GROUPS[3].list.at(-1).id]}): a prova de Soldado de 2024 cobrou turismo sustentável.</li>
  </ol>
  <h3>Os 4 grupos</h3>
  <ul class="keys">
${(() => { let a = 1; return GROUPS.map(g => { const b = a + g.list.length - 1; const li = `    <li><b>nº ${a} a ${b}</b> · ${esc(g.label)}</li>`; a = b + 1; return li; }).join('\n'); })()}
  </ul>
  <p class="foot">O sumário, nas páginas 2 e 3, lista as redações por grupo, com o número da página. No PDF, cada linha do sumário é um link para a redação.</p>
</section>

<section class="page sum">
  <h2>Sumário</h2>
  ${sumGroup(GROUPS[0])}
</section>
<section class="page sum">
  ${GROUPS.slice(1).map(sumGroup).join('')}
</section>

${ORDER.map(essayPage).join('\n')}
</body></html>`;

(async () => {
  const browser = await chromium.launch();
  // largura da página = A4 menos as margens laterais (210 - 30 mm), para medir como vai sair no papel
  const page = await browser.newPage({ viewport: { width: Math.round(180 * 96 / 25.4), height: 1000 } });
  await page.emulateMedia({ media: 'print' });
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const fonts = await page.evaluate(() => ['Kalam', 'Source Serif 4', 'Bricolage Grotesque'].map(f => [f, document.fonts.check(`12px "${f}"`)]));
  const missing = fonts.filter(([, ok]) => !ok).map(([f]) => f);
  if (missing.length) throw new Error('Fontes não carregaram: ' + missing.join(', '));

  // Cada seção precisa caber em uma página A4 (297 mm - 28 mm de margem) e nenhuma linha pode vazar da folha
  const check = await page.evaluate(() => {
    const mm = 96 / 25.4, maxH = (297 - 28) * mm;
    const tall = [...document.querySelectorAll('section.page')].map((s, i) => [i + 1, s.getBoundingClientRect().height]).filter(([, h]) => h > maxH - 2).map(([p, h]) => `pág. ${p}: ${(h / mm).toFixed(1)} mm`);
    const textW = t => { const r = document.createRange(); r.selectNodeContents(t); return r.getBoundingClientRect().width; };
    const room = t => { const cs = getComputedStyle(t); return t.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); };
    const slack = Math.min(...[...document.querySelectorAll('.sheet .tx')].map(t => room(t) - textW(t)));
    const wide = [...document.querySelectorAll('.sheet .tx')].filter(t => textW(t) > room(t)).map(t => t.closest('section').id + ': ' + t.textContent.slice(0, 40));
    const rows = [...document.querySelectorAll('.row .t')].filter(t => t.scrollWidth > t.clientWidth + 1).map(t => t.textContent.slice(0, 50));
    return { tall, wide, slack: Math.round(slack), cut: rows };
  });
  if (check.tall.length || check.wide.length) throw new Error('Não coube: ' + JSON.stringify(check));
  console.log(`folga mínima nas linhas: ${check.slack}px · títulos cortados no sumário: ${check.cut.length ? check.cut.join(' | ') : 'nenhum'}`);

  await page.pdf({
    path: OUT, format: 'A4', printBackground: true, preferCSSPageSize: true,
    displayHeaderFooter: true,
    headerTemplate: '<div></div>',
    footerTemplate: '<div style="width:100%;font-family:Georgia,serif;font-size:7.5px;color:#596678;padding:0 15mm;display:flex;justify-content:space-between"><span>Redações-modelo nota 40 · Soldado PMPE · Instituto AOCP</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
  });
  await browser.close();
  console.log(`ok: ${OUT} (${total} redações, ${FIRST - 1 + total} páginas esperadas)`);
})().catch(e => { console.error(e.message); process.exit(1); });
