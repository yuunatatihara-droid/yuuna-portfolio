// Adds the "UI Kit & Wireframes" section to the MUSE case study (EN + JA, desktop + mobile),
// between Design Direction and Final Solution, laid out like the Maple Nest UI kit / wireframes.
// Images come from the MUSE Figma file (Style guide, Atomic DS and Wireframe pages) and live in
// public/assets/mu-*.jpg. Safe to re-run: it replaces the section and the CSS block it added.
// The CSS goes after the "Case study motion" block, so the Maple Nest build (which copies the
// MUSE CSS only up to that block) is not affected.
//   node tools/muse-system.mjs
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const START = '<!-- MUSE UI KIT -->', END = '<!-- /MUSE UI KIT -->';
const CSS_START = '/* muse-ui-kit */', CSS_END = '/* /muse-ui-kit */';

const T = {
  en: {
    eyebrow: 'UI Kit &amp; Wireframes', h2: 'UI kit<br><em>and wireframes.</em>',
    kitK: 'UI KIT',
    sw: [['#7B2362', 'Plum', 'Buttons, active states, logo'], ['#DEBDD3', 'Mauve', 'Tags, highlights'], ['#5D6A3E', 'Olive', 'Category labels'], ['#F2ECE0', 'Cream', 'Backgrounds'], ['#171717', 'Ink', 'Text']],
    types: [['Cormorant', 'Headings', 'A classical serif that reads like a museum label. I picked it after setting sixteen serif faces side by side.'], ['Newsreader', 'Body', 'A serif drawn for screens, so longer notes stay easy to read.']],
    logo: ['The app icon at three sizes, plus the wordmark.', 'MUSE logo and app icon'],
    card: ['Artwork card: image, category tag, title, artist, museum and how many people archived it.', 'Artwork card component'],
    input: ['Text input in two sizes and nine states, from default to error and password.', 'Text input states'],
    nav: ['Bottom navigation, with the active tab highlighted.', 'Bottom navigation bar'],
    type: ['The same word in sixteen serif typefaces, compared before choosing the type.', 'Typography comparison'],
    wireK: 'WIREFRAMES',
    wire1: ['Onboarding: welcome, interest selection, how the archive works, and sign-up.', 'Onboarding wireframes'],
    wire2: ['Core screens: Home, Search, Archive, New Collection and Profile.', 'Core app wireframes'],
    wireNote: 'Grey boxes settled the structure first. Colour, photos and type came in at the mockup stage.',
  },
  ja: {
    eyebrow: 'UI Kit &amp; Wireframes', h2: 'UI kit と<br><em>ワイヤーフレーム。</em>',
    kitK: 'UI KIT',
    sw: [['#7B2362', 'Plum', 'ボタン・選択状態・ロゴ'], ['#DEBDD3', 'Mauve', 'タグ・強調'], ['#5D6A3E', 'Olive', 'カテゴリーのラベル'], ['#F2ECE0', 'Cream', '背景'], ['#171717', 'Ink', '文字']],
    types: [['Cormorant', '見出し', '美術館の作品ラベルのような、古典的なセリフ体。16種類のセリフ体を並べて比べてから選びました。'], ['Newsreader', '本文', '画面で読むために作られたセリフ体で、長めの感想も読みやすい。']],
    logo: ['3サイズのアプリアイコンとロゴタイプ。', 'MUSEのロゴとアプリアイコン'],
    card: ['作品カード：画像、カテゴリーのタグ、作品名、作家、美術館、アーカイブした人数。', '作品カードのコンポーネント'],
    input: ['テキスト入力。2サイズ×9状態（通常からエラー、パスワードまで）。', 'テキスト入力の状態一覧'],
    nav: ['下部のナビゲーション。選択中のタブが分かるようにしています。', '下部ナビゲーションバー'],
    type: ['同じ単語を16種類のセリフ体で並べ、書体を決めるときに比べたものです。', '書体の比較'],
    wireK: 'WIREFRAMES',
    wire1: ['オンボーディング：ようこそ画面、興味の選択、アーカイブの説明、ログイン・登録。', 'オンボーディングのワイヤーフレーム'],
    wire2: ['主要画面：ホーム、検索、アーカイブ、新規コレクション、プロフィール。', '主要画面のワイヤーフレーム'],
    wireNote: 'まずグレーの箱だけで構造を固め、色・写真・書体はモックアップの段階で加えました。',
  },
};

const fig = (src, [cap, alt]) => `<figure class="fig"><img src="/assets/${src}" alt="${alt}" loading="lazy"><figcaption>${cap}</figcaption></figure>`;

function section(t) {
  return `${START}
<section class="s" id="system">
  <div class="sh"><span class="eyebrow">${t.eyebrow}</span><h2>${t.h2}</h2></div>
  <div class="focus2"><div class="sh2"><span class="lab">${t.kitK}</span></div>
    <div class="swatches">${t.sw.map(([hex, n, use]) => `<div class="sw"><u style="background:${hex}"></u><b>${n}</b><small>${hex} · ${use}</small></div>`).join('')}</div>
    <div class="types">${t.types.map(([f, role, p]) => `<div class="ty"><span class="kind">${role}</span><span class="big" style="font-family:'${f}',Georgia,serif;font-weight:600;">${f}</span><p>${p}</p></div>`).join('')}</div>
    <div class="fig2">${fig('mu-logo.jpg', t.logo)}${fig('mu-card.jpg', t.card)}</div>
    <div class="fig2">${fig('mu-input.jpg', t.input)}${fig('mu-nav.jpg', t.nav)}</div>
    ${fig('mu-type.jpg', t.type)}
  </div>
  <div class="focus2 f2nd"><div class="sh2"><span class="lab">${t.wireK}</span></div>
    ${fig('mu-wire-1.jpg', t.wire1)}
    ${fig('mu-wire-2.jpg', t.wire2)}
    <p class="note">${t.wireNote}</p>
  </div>
</section>
${END}
`;
}

// Same look as the Maple Nest UI kit (tools/maplenest/styles.css), sized for the MUSE board.
const BASE = `.fig{display:flex;flex-direction:column;gap:12px}
.fig img{display:block;width:100%;height:auto;border-radius:18px;box-shadow:var(--lift);background:#FFFFFF}
.fig figcaption{font-size:15.5px;line-height:1.7;color:var(--soft)}
.fig2{display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:start}
.swatches{display:grid;grid-template-columns:repeat(5,1fr);gap:14px}
.sw{display:flex;flex-direction:column;gap:6px}
.sw u{display:block;height:84px;border-radius:14px;box-shadow:inset 0 0 0 1px rgba(31,59,36,.12)}
.sw b{font-size:15px}
.sw small{font-size:14px;color:var(--soft)}
.types{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.ty{padding:22px 24px;border-radius:18px;background:var(--paper);box-shadow:var(--lift)}
.ty .big{display:block;font-size:46px;line-height:1.1;margin:6px 0 8px}
.ty p{font-size:16px;line-height:1.7;color:var(--mut)}
#system .focus2{display:flex;flex-direction:column;gap:28px}`;
const MOBILE = `.fig2,.types{grid-template-columns:1fr}
.swatches{grid-template-columns:repeat(3,1fr)}
.fig figcaption{font-size:14.5px}
.sw small{font-size:13px}
.ty .big{font-size:38px}
.ty p{font-size:15.5px}`;
const css = (mobile) => `\n${CSS_START}\n${BASE}\n${mobile ? MOBILE + '\n' : ''}${CSS_END}\n`;

for (const [name, lang] of [['muse-en', 'en'], ['muse-ja', 'ja']]) {
  const file = `src/boards/${name}.js`;
  const header = (await readFile(file, 'utf8')).split('\n')[0];
  const board = (await import(pathToFileURL(file).href + '?t=' + Date.now())).default;
  for (const mode of ['desktop', 'mobile']) {
    const b = board[mode];
    const at = b.html.indexOf(START);
    if (at >= 0) b.html = b.html.slice(0, at) + b.html.slice(b.html.indexOf(END) + END.length + 1);
    const anchor = '<section class="s" id="solution">';
    if (!b.html.includes(anchor)) throw new Error(`${name} ${mode}: Final Solution not found`);
    b.html = b.html.replace(anchor, section(T[lang]) + anchor);
    const c0 = b.css.indexOf(CSS_START);
    if (c0 >= 0) b.css = b.css.slice(0, c0 - 1) + b.css.slice(b.css.indexOf(CSS_END) + CSS_END.length + 1);
    if (!b.css.includes('/* ── Case study motion ── */')) throw new Error(`${name} ${mode}: motion block missing`);
    b.css += css(mode === 'mobile');
  }
  const body = ['desktop', 'mobile'].map((mode) => `${JSON.stringify(mode)}: {\n${Object.entries(board[mode]).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n}`).join(',\n');
  await writeFile(file, `${header}\nexport default {\n${body}\n};\n`);
  console.log('updated', file);
}
