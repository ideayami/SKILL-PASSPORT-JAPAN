import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

const CATEGORIES = ['IT・情報技術','AI・機械学習','プログラミング','クラウド・インフラ','サイバーセキュリティ','データ分析','デザイン','マーケティング','営業','経営・マネジメント','会計・財務','製造・ものづくり','建設・土木','電気・機械','医療・福祉','教育','農業','物流','観光・サービス','語学','研究・開発','クリエイティブ','その他の専門分野'];
const LEVELS = ['Lv.1 基礎知識がある','Lv.2 基本的な作業ができる','Lv.3 実務で活用できる','Lv.4 高度な業務・問題解決ができる','Lv.5 専門家として指導・設計できる'];
const PROOFS = ['自己申告','資料添付あり','発行元による確認','教育機関による確認','企業による確認','第三者による確認','公的情報で確認','確認期限切れ'];

const SOURCES = [
  { name: '厚生労働省 職業情報提供サイト（job tag）', url: 'https://shigoto.mhlw.go.jp/', note: '職業情報' },
  { name: '文部科学省', url: 'https://www.mext.go.jp/', note: '教育・資格情報' },
  { name: 'IPA', url: 'https://www.ipa.go.jp/', note: '情報処理推進機構' },
  { name: 'e-Stat', url: 'https://www.e-stat.go.jp/', note: '公的統計' },
];

interface Entry { kind: string; title: string; category: string; level: string; proof: string }

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

app.innerHTML = `
  <header class="site-header">
    <div class="site-header-inner">
      <a class="site-logo" href="#/">SKILL PASSPORT JAPAN</a>
      <nav class="site-nav" aria-label="メインナビゲーション">
        <a href="#/">トップ</a>
        <a href="#/passport">スキルパスポート</a>
        <a href="#/categories">スキル分類</a>
        <a href="#/proof">証明状態</a>
        <a href="#/data">実データ</a>
        <a href="#/sources">データソース</a>
        <a href="#/about">運用方針</a>
      </nav>
    </div>
  </header>
  <main id="page-root" class="site-main"></main>
  <footer class="site-footer">
    <p>SKILL PASSPORT JAPAN — 全国スキル・資格・実績証明プラットフォーム</p>
    <p>開発・運用は完全無料です。非公開が標準で、本人の同意なしに情報を公開しません。</p>
  </footer>`;
const rootElement = app.querySelector<HTMLElement>('#page-root');
if (!rootElement) throw new Error('#page-root が見つかりません');
const root: HTMLElement = rootElement;

function notice(): HTMLElement {
  return el('p', 'lead', '公的資格と自己申告スキルを明確に区別し、自己申告を公的認証のように見せません。資格番号や証明書画像は一般公開しません。');
}

function loadEntries(): Entry[] {
  try {
    const parsed = JSON.parse(localStorage.getItem('skill-passport-japan:entries') ?? '[]') as Entry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

function sourceCards(): HTMLElement {
  const grid = el('div', 'card-grid');
  for (const source of SOURCES) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '公式ページを開く');
    link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', source.name), el('p', '', source.note), el('p', 'meta', '取得状況：公式ページへのリンク（自動連携は利用条件確認後に段階実装）'), link);
    grid.append(card);
  }
  return grid;
}

function renderHome(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'スキル・資格・実績を、自分のものに'), notice());
  const grid = el('div', 'card-grid');
  const cards: Array<[string, string, string]> = [
    ['デジタルスキルパスポート', 'スキル・資格・実績を登録（このブラウザ内）', '#/passport'],
    ['スキル分類一覧', '23分野の分類', '#/categories'],
    ['証明状態', '自己申告と確認済みの区別', '#/proof'],
    ['データソース', '公的情報源と連携方針', '#/sources'],
    ['運用方針', 'プライバシーと無料運用', '#/about'],
  ];
  for (const [title, text, href] of cards) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '開く');
    link.href = href;
    card.append(el('h3', '', title), el('p', '', text), link);
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
}

function renderPassport(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'デジタルスキルパスポート'), notice(),
    el('p', '', '登録内容はこのブラウザ内にのみ保存され、公開されません。他者の著作物や勤務先の機密情報は登録しないでください。'));
  const key = 'skill-passport-japan:entries';
  let items = loadEntries();
  const card = el('div', 'card');
  const draw = () => {
    card.replaceChildren();
    if (!items.length) card.append(el('p', '', '登録はまだありません。'));
    for (const item of items) {
      const row = el('div', 'row task-row');
      const del = el('button', 'button secondary', '削除');
      del.type = 'button';
      del.addEventListener('click', () => {
        if (!window.confirm(`「${item.title}」を削除しますか？`)) return;
        items = items.filter((x) => x !== item);
        localStorage.setItem(key, JSON.stringify(items));
        draw();
      });
      row.append(el('span', '', `${item.kind}：${item.title}／分野：${item.category}／${item.level}／証明状態：${item.proof}`), del);
      card.append(row);
    }
  };
  draw();
  const form = el('form', 'form');
  const kind = el('select', 'input');
  for (const k of ['スキル','資格','学習履歴','職務経験','実績・ポートフォリオ']) { const opt = el('option', '', k); opt.value = k; kind.append(opt); }
  const title = el('input', 'input'); title.required = true; title.placeholder = 'スキル名・資格名・実績名';
  const category = el('select', 'input');
  for (const c of CATEGORIES) { const opt = el('option', '', c); opt.value = c; category.append(opt); }
  const level = el('select', 'input');
  for (const l of LEVELS) { const opt = el('option', '', l); opt.value = l; level.append(opt); }
  const proof = el('select', 'input');
  for (const p of PROOFS) { const opt = el('option', '', p); opt.value = p; proof.append(opt); }
  const add = el('button', 'button', '登録する'); add.type = 'submit';
  form.append(kind, title, category, level, proof, add);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    items.unshift({ kind: kind.value, title: title.value.trim(), category: category.value, level: level.value, proof: proof.value });
    localStorage.setItem(key, JSON.stringify(items));
    draw();
    form.reset();
  });
  page.append(card, form);
  root.replaceChildren(page);
}

function renderCategories(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'スキル分類一覧'), notice());
  const grid = el('div', 'card-grid');
  for (const category of CATEGORIES) {
    const card = el('article', 'card');
    card.append(el('h3', '', category), el('p', '', 'スキルレベルはLv.1〜Lv.5で自己評価と第三者評価を分けて管理します。'));
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
}

function renderProof(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'スキル証明・証明状態'), notice(),
    el('p', '', '本システムが独自に発行する証明書は、国家資格や公的資格の代わりではありません。証明書には発行者、確認範囲、証明方法、自己申告情報の区別を表示します。'));
  const grid = el('div', 'card-grid');
  for (const proof of PROOFS) {
    const card = el('article', 'card');
    card.append(el('h3', '', proof), el('p', '', '確認方法と確認日を記録し、証明状態を明確に区別します。'));
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
}

function renderSources(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'データソース・連携方針'), notice(),
    el('p', '', '厚生労働省、文部科学省、経済産業省、デジタル庁、IPA、国家資格・公的資格の各発行機関、教育機関を優先して調査します。資格情報は公式な発行元の情報を優先し、資格名称や認定状況を推測で登録しません。連携は本人の同意を基本とし、必要最小限の情報だけを渡します。'),
    sourceCards());
  root.replaceChildren(page);
}

function renderAbout(): void {
  const page = el('section', '');
  page.append(el('h1', '', '運用方針'),
    el('p', 'lead', '開発・運用は完全無料です。有料API・従量課金・自動アップグレード・自動チャージ・クレジットカード登録が必要な構成は採用しません。無料枠を超えた場合は処理を停止・制限します。'),
    el('p', '', 'プライバシー保護を最重要要件とします。非公開を標準とし、項目ごとの公開範囲、共有期限、共有停止を本人が管理できるようにします。'),
    el('p', '', 'AIはスキル整理とキャリア支援の補助に限定します。AIだけで実力を確定判定せず、採用や転職の成功を保証しません。'));
  root.replaceChildren(page);
}

// ---- 実データ（統計ダッシュボード e-Stat） ----
interface StatsIndicator { code: string; name: string; unit: string; stat: string; years: number[]; rows: Array<Array<number | null>> }
interface StatsData { source: string; sourceUrl: string; fetchedAt: string; license: string; note: string; prefectures: string[]; indicators: StatsIndicator[] }

async function renderData(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '実データ（公式統計）'), el('p', 'lead', '公式統計の実データを都道府県別・年次で表示します。値がない年・地域は「データなし」と表示し、0とは扱いません。'));
  const status = el('p', '', 'データを読み込んでいます…');
  page.append(status);
  root.replaceChildren(page);
  let data: StatsData;
  try {
    const res = await fetch('data/stats.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = (await res.json()) as StatsData;
  } catch {
    status.textContent = 'データの読み込みに失敗しました（未取得）。時間をおいて再読み込みしてください。';
    return;
  }
  const total = data.indicators.reduce((sum, ind) => sum + ind.rows.flat().filter((v) => v !== null).length, 0);
  status.textContent = `出典：${data.source}（${data.sourceUrl}）／取得日：${data.fetchedAt}／利用条件：${data.license}／収録：${data.indicators.length}指標・${total.toLocaleString()}件。${data.note}`;
  const indSelect = el('select', 'input');
  indSelect.setAttribute('aria-label', '指標を選択');
  data.indicators.forEach((ind, i) => {
    const opt = el('option', '', `${ind.name}（${ind.unit}）`);
    opt.value = String(i);
    indSelect.append(opt);
  });
  const prefSelect = el('select', 'input');
  prefSelect.setAttribute('aria-label', '都道府県を選択');
  data.prefectures.forEach((pref, i) => {
    const opt = el('option', '', pref);
    opt.value = String(i);
    prefSelect.append(opt);
  });
  const search = el('input', 'input');
  search.placeholder = '都道府県名で絞り込み';
  search.setAttribute('aria-label', '都道府県名で絞り込み');
  const controls = el('div', 'row');
  controls.append(indSelect, prefSelect, search);
  const meta = el('p', 'meta');
  const latestWrap = el('div', 'table-wrap');
  const seriesWrap = el('div', 'table-wrap');
  page.append(controls, meta, el('h2', '', '最新値（都道府県別）'), latestWrap, el('h2', '', '推移（選択した都道府県）'), seriesWrap);
  const fmt = (v: number | null): string => (v === null ? 'データなし' : v.toLocaleString());
  const draw = (): void => {
    const ind = data.indicators[Number(indSelect.value)] ?? data.indicators[0]!;
    meta.textContent = `指標：${ind.name}／単位：${ind.unit}／出典統計：${ind.stat}／系列コード：${ind.code}／対象期間：${ind.years[0] ?? '未確認'}〜${ind.years[ind.years.length - 1] ?? '未確認'}年`;
    const q = search.value.trim();
    const latest = data.prefectures.map((pref, i) => {
      let value: number | null = null;
      let year: number | null = null;
      (ind.rows[i] ?? []).forEach((v, j) => { if (v !== null) { value = v; year = ind.years[j] ?? null; } });
      return { pref, value, year };
    }).filter((r) => !q || r.pref.includes(q))
      .sort((a, b) => (b.value ?? -Infinity) - (a.value ?? -Infinity));
    const table = el('table', 'data-table');
    const head = el('tr', '');
    ['都道府県', `最新値（${ind.unit}）`, '対象年'].forEach((h) => head.append(el('th', '', h)));
    table.append(head);
    for (const r of latest) {
      const tr = el('tr', '');
      tr.append(el('td', '', r.pref), el('td', '', fmt(r.value)), el('td', '', r.year === null ? 'データなし' : `${r.year}年`));
      table.append(tr);
    }
    latestWrap.replaceChildren(table);
    const pi = Number(prefSelect.value);
    const stable = el('table', 'data-table');
    const shead = el('tr', '');
    shead.append(el('th', '', '年'), el('th', '', `${data.prefectures[pi]}（${ind.unit}）`));
    stable.append(shead);
    ind.years.forEach((year, j) => {
      const tr = el('tr', '');
      tr.append(el('td', '', `${year}年`), el('td', '', fmt(ind.rows[pi]?.[j] ?? null)));
      stable.append(tr);
    });
    seriesWrap.replaceChildren(stable);
  };
  indSelect.addEventListener('change', draw);
  prefSelect.addEventListener('change', draw);
  search.addEventListener('input', draw);
  draw();
}

function route(): void {
  const hash = location.hash;
  if (hash.startsWith('#/passport')) renderPassport();
  else if (hash.startsWith('#/categories')) renderCategories();
  else if (hash.startsWith('#/proof')) renderProof();
  else if (hash.startsWith('#/data')) void renderData();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
