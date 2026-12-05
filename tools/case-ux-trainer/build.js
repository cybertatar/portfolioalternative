// Builds the UX Trainer case into sketches/pause.html from tools/case-ux-trainer/data.js:
//   node tools/case-ux-trainer/build.js
// Mirrors tools/case-psb/build.js: writes HTML between <!-- case:ux --> and <!-- /case:ux -->,
// and English dictionary entries between // case:ux and // /case:ux.
const fs = require('fs');
const path = require('path');
const D = require('./data.js');

const PAGE = path.join(__dirname, '../../sketches/pause.html');
const en = new Map();

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function L(x) {
  if (x == null) return '';
  if (typeof x !== 'object') return esc(x);
  const k = x.ru.replace(/\s+/g, ' ').trim();
  if (en.has(k) && en.get(k) !== x.en) throw new Error(`Two translations for «${k}»`);
  en.set(k, x.en);
  return esc(x.ru);
}

const t = (ru, enText) => ({ ru, en: enText });
const num = (x) => (typeof x === 'object' ? x : t(String(x), String(x)));
const nn = (i) => String(i + 1).padStart(2, '0');

const head = (id, s) =>
  `<section class="ch" id="u-${id}">
  <h2>${L(s.title)}</h2>${s.lead ? `\n  <p class="lead">${L(s.lead)}</p>` : ''}`;

const prose = (ps) => `<div class="prose">${ps.map((p) => `<p>${L(p)}</p>`).join('')}</div>`;
const kicker = (x) => `<p class="kick">${L(x)}</p>`;

// Real Telegram screenshots render directly inside the iPhone bezel without fake chrome;
// wireframe-only captures get a clean light Telegram top bar above the image so pills never overlap text.
function tgPhone(src, alt, mode = 'real') {
  if (mode === 'real') {
    return `<div class="ph"><img class="body" src="img/iphone-17-pro.webp" alt="" /><div class="screen"><img src="${src}" alt="${L(alt)}" loading="lazy" decoding="async" /></div></div>`;
  }
  return `<div class="ph"><img class="body" src="img/iphone-17-pro.webp" alt="" /><div class="screen ux-tg-light"><div class="ux-tg-lbar" aria-hidden="true"><span>‹ Back</span><span>⌄ •••</span></div><img class="ux-tg-limg" src="${src}" alt="${L(alt)}" loading="lazy" decoding="async" /></div></div>`;
}

function grow(n) {
  const split = (s) => /^([\d.,\s]+)(.*)$/.exec(s);
  const mRu = split(n.ru);
  const mEn = split(n.en);
  if (!mRu || !mEn) return L(n);
  return `<span data-count-from="0">${L(t(mRu[1].trim(), mEn[1].trim()))}</span>${esc(mRu[2])}`;
}

function about(a) {
  return `<aside class="box about">
    <div>${kicker(t('Отряд', 'Party'))}<p class="team"><span class="ava"><img src="img/tools/team-swordsman.svg" alt="" /></span>${L(a.team)}</p></div>
    <div>${kicker(t('Проект', 'Project'))}<p>${L(a.project)}</p></div>
    <div>${kicker(t('Инструменты', 'Tools'))}<p class="tools">${a.tools
      .map(([icon, name]) => `<span><img src="img/tools/${icon}.svg" alt="" />${L(name)}</span>`)
      .join('')}</p></div>
  </aside>`;
}

function overview(o) {
  const nums = o.stats
    .map(([n, unit, what, detail]) => {
      const val = typeof n === 'string' && /^\d+%?$/.test(n) ? grow(num(n)) : L(num(n));
      return `<div class="box"><b>${val}${unit ? `<small> ${L(unit)}</small>` : ''}</b><p>${L(what)}</p><span>${L(detail)}</span></div>`;
    })
    .join('');
  const quests = o.quests
    .map(
      ([id, name, problem, fix], i) =>
        `<li><a class="box qc" href="#u-${id}"><span class="qn">${L(t(`Решение ${i + 1}`, `Solution ${i + 1}`))}</span><b>${L(name)}</b><span class="qk">${L(t('Было', 'Before'))}</span><span class="was">${L(problem)}</span><span class="qk">${L(t('Стало', 'After'))}</span><span class="now">${L(fix)}</span></a></li>`,
    )
    .join('');
  return `<section class="ch" id="u-overview">
  <div class="kpi" data-play>${nums}</div>
  <p class="aside">${L(o.statsNote)}</p>
  <div class="intro"><div>${kicker(t('Вступление', 'Intro'))}${prose(o.prose)}</div>${about(o.about)}</div>
  <div class="qs"><h3 class="sub">${L(t('Проблемы и решения', 'Problems and solutions'))}</h3><ol>${quests}</ol></div>
</section>`;
}

function screens(s) {
  return `<section class="ch" id="u-screens">
  <div class="ux-car" data-car>
    <div class="ux-car-h"><h2>${L(s.title)}</h2>${s.lead ? `\n    <p class="lead">${L(s.lead)}</p>` : ''}</div>
    <div class="ux-car-nav"><button type="button" data-car-prev aria-label="${L(t('Назад', 'Previous'))}">‹</button><button type="button" data-car-next aria-label="${L(t('Дальше', 'Next'))}">›</button></div>
    <div class="ux-car-track" data-car-track>${s.phones.map(([src, cap, mode]) => `<figure>${tgPhone(src, cap, mode)}<figcaption>${L(cap)}</figcaption></figure>`).join('')}</div>
  </div>
  <div class="kit"><p>${L(s.kit)}</p><div class="kit-links">${s.links
    .map(([label, href], i) => `<a class="btn${i === 0 ? ' gold' : ''}" href="${href}" target="_blank" rel="noopener">${L(label)}</a>`)
    .join('')}</div></div>
</section>`;
}

function processSec(p) {
  return `${head('process', p)}
  <div class="grid two">${p.steps
    .map(([title, text], i) => `<div class="box tile"><p class="n">${nn(i)}</p><h3>${L(title)}</h3><p>${L(text)}</p></div>`)
    .join('')}</div>
</section>`;
}

function changes(rs) {
  return `<ul class="changes" aria-label="${L(t('Было и стало', 'Before and after'))}">${rs
    .map(
      ([k, a, b]) =>
        `<li><span class="ch-k">${L(num(k))}</span><p class="ch-now">${L(b)}</p><p class="ch-was"><span>${L(t('Было:', 'Before:'))}</span> ${L(a)}</p></li>`,
    )
    .join('')}</ul>`;
}

function textOptions(title, items) {
  return `<div class="vars">${kicker(title)}<div class="grid three">${items
    .map(
      ([name, note, chosen]) =>
        `<div class="box tile var-text${chosen ? ' yes' : ''}"><span class="var-tag">${L(chosen ? t('Выбрал', 'Chosen') : t('Отказался', 'Dropped'))}</span><h3>${L(name)}</h3><p>${L(note)}</p></div>`,
    )
    .join('')}</div></div>`;
}

// Crisp code-rendered Before/After comparison of the Date of Birth wireframe fix (replaces raw DM screenshot)
function dateCompareWidget(c) {
  const field = (bad, focused, withMask) => `<div class="ux-wf ${bad ? 'bad' : 'good'}">
    <span class="ux-wf-tag">${L(bad ? c.badLabel : c.goodLabel)}</span>
    <span class="ux-wf-lbl">${L(c.fieldLabel)}</span>
    <div class="ux-wf-in${focused ? ' foc' : ''}"><span>${focused ? '<i class="ux-caret"></i>' : ''}${withMask ? L(c.maskPlaceholder) : ''}</span>${withMask ? '<span class="ux-cal" aria-hidden="true">📅</span>' : ''}</div>
    ${withMask ? `<span class="ux-wf-hint">${L(c.hint)}</span>` : ''}
  </div>`;
  return `<div class="ux-cmp">
    <div class="box ux-cmp-card">
      ${kicker(c.beforeTitle)}
      <div class="ux-wf-stack">${field(true, false, false)}${field(false, true, true)}</div>
      <p class="ux-cmp-note">${L(c.beforeNote)}</p>
    </div>
    <div class="box ux-cmp-card yes">
      ${kicker(c.afterTitle)}
      <div class="ux-wf-stack">${field(true, true, false)}${field(false, true, true)}</div>
      <p class="ux-cmp-note">${L(c.afterNote)}</p>
    </div>
  </div>`;
}

function solution(s, i) {
  const paras = (ps) => ps.map((p) => `<p>${L(p)}</p>`).join('');
  const media = s.dateCompare
    ? dateCompareWidget(s.dateCompare)
    : `<div class="pair">${s.pair.map(([src, label, hasBack]) => `<figure><figcaption>${L(label)}</figcaption>${tgPhone(src, label, hasBack)}</figure>`).join('')}</div>`;
  const stats = `<div class="nums">${s.stats
    .map(([n, unit, what]) => `<div><b>${L(num(n))}${unit ? `<small> ${L(unit)}</small>` : ''}</b><span>${L(what)}</span></div>`)
    .join('')}</div>`;
  return `<section class="ch sol" id="u-${s.id}">
  ${kicker(t(`Решение ${i + 1} из ${D.solutions.length}`, `Solution ${i + 1} of ${D.solutions.length}`))}<h2>${L(s.title)}</h2>
  <p class="lead">${L(s.lead)}</p>
  <div class="ps"><div class="box ps-was">${kicker(t('Проблема', 'Problem'))}<div class="prose">${paras(s.problem)}</div></div><div class="box ps-now">${kicker(t('Решение', 'Solution'))}<div class="prose">${paras(s.solution)}</div></div></div>
  <div class="duo"><div class="duo-m">${media}</div>${changes(s.rows)}</div>
  ${s.options ? textOptions(s.optionsTitle, s.options) : ''}
  <div class="box outcome">${kicker(t('Результат в проде', 'Production result'))}<p>${L(s.result)}</p>${stats}</div>
</section>`;
}

function metricsSec(m) {
  return `${head('metrics', m)}
  <div class="grid three">${m.cards
    .map(([label, big, text]) => `<div class="box tile">${kicker(label)}<p class="ux-big">${L(big)}</p><p>${L(text)}</p></div>`)
    .join('')}</div>
</section>`;
}

function communitySec(c) {
  return `${head('community', c)}
  <div class="grid three">${c.quotes
    .map(
      ([who, time, quote, note]) =>
        `<figure class="box tile ux-quote"><div class="ux-bubble"><p class="ux-bwho">${L(who)}</p><blockquote>${L(quote)}</blockquote><span class="ux-btime">${L(time)}</span></div><figcaption>${L(note)}</figcaption></figure>`,
    )
    .join('')}</div>
</section>`;
}

const outcome = (s) => `${head('outcome', s)}
  ${prose(s.prose)}
  <div class="sub-h"><h3>${L(s.nextTitle)}</h3></div>
  <div class="grid three">${s.next.map(([h, p]) => `<div class="box tile"><h3>${L(h)}</h3><p>${L(p)}</p></div>`).join('')}</div>
</section>`;

const PART_STARTS = new Set(['process', 'onboarding', 'metrics', 'outcome']);
const rail = () =>
  `<nav class="rail" data-rail="ux" aria-label="${L(t('Содержание кейса', 'Case contents'))}">${D.toc
    .map(([id, label]) => `<a href="#u-${id}"${PART_STARTS.has(id) ? ' class="part"' : ''}><i></i><span>${L(label)}</span></a>`)
    .join('')}</nav>`;

const body = [
  rail(),
  `<div class="cs">`,
  overview(D.overview),
  screens(D.screens),
  processSec(D.process),
  ...D.solutions.map(solution),
  metricsSec(D.metrics),
  communitySec(D.community),
  outcome(D.outcome),
  `</div>`,
].join('\n');

const dict = [...en]
  .filter(([ru, e]) => ru !== e)
  .map(([ru, e]) => `      ${JSON.stringify(ru)}: ${JSON.stringify(e)},`)
  .join('\n');

let page = fs.readFileSync(PAGE, 'utf8');
const swap = (open, close, inner) => {
  const a = page.indexOf(open),
    b = page.indexOf(close);
  if (a < 0 || b < a) throw new Error(`Markers ${open} … ${close} not found`);
  page = page.slice(0, a + open.length) + '\n' + inner + '\n' + page.slice(b);
};
swap('<!-- case:ux -->', '<!-- /case:ux -->', body);
swap('// case:ux', '      // /case:ux', dict);
fs.writeFileSync(PAGE, page);
process.stdout.write(`case:ux ${body.length} chars, ${en.size} texts\n`);
