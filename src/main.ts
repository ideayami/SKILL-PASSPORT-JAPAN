import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

const CATEGORIES = ['IT・情報技術','AI・機械学習','プログラミング','クラウド・インフラ','サイバーセキュリティ','データ分析','デザイン','マーケティング','営業','経営・マネジメント','会計・財務','製造・ものづくり','建設・土木','電気・機械','医療・福祉','教育','農業','物流','観光・サービス','語学','研究・開発','クリエイティブ','その他の専門分野'];
const LEVELS = ['Lv.1 基礎知識がある','Lv.2 基本的な作業ができる','Lv.3 実務で活用できる','Lv.4 高度な業務・問題解決ができる','Lv.5 専門家として指導・設計できる'];
const PROOFS = ['自己申告','資料添付あり','発行元による確認','教育機関による確認','企業による確認','第三者による確認','公的情報で確認','確認期限切れ'];

const SOURCES = [
  { name: '厚生労働省 職業情報提供サイト（job tag）', url: 'https://shigoto.mhlw.go.jp/', note: '職業ごとの仕事内容・必要なスキル等の職業情報を公開。2026-12-20確認' },
  { name: '文部科学省 教員免許状に関するQ&A', url: 'https://www.mext.go.jp/a_menu/shotou/kyoin/main13_a2.htm', note: '教員免許状の取得方法・授与権者（都道府県教育委員会）を案内。2026-12-20確認' },
  { name: 'IPA 情報処理技術者試験・デジタルスキル標準', url: 'https://www.ipa.go.jp/shiken/', note: '国家試験の試験区分と、デジタルスキル標準ver.2.0の類型・ロールを公開。2026-12-20確認' },
  { name: '厚生労働省 技能検定制度ポータルサイト「技のとびら」', url: 'https://waza.mhlw.go.jp/kenteiseido/index.html', note: '国家検定である技能検定133職種の制度・等級・実施機関を案内。2026-12-20確認' },
  { name: 'e-Stat', url: 'https://www.e-stat.go.jp/', note: '公的統計の総合窓口。実データページの統計は統計ダッシュボード経由で取得し出典表示。2026-12-20確認' },
  { name: '厚生労働省 技能検定制度について', url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/jinzaikaihatsu/ability_skill/ginoukentei/index.html', note: '技能検定職種一覧表（133職種、令和8年3月3日現在）を公開。厚生労働省ホームページのコンテンツはPDL1.0で利用可能。2026-12-20確認' },
  { name: 'IPA 情報処理技術者試験 試験区分一覧', url: 'https://www.ipa.go.jp/shiken/kubun/list.html', note: '国家試験13区分の対象者像・知識技能水準を公開。出所明示で引用可能（IPAサイトポリシー）。2026-12-20確認' },
  { name: '厚生労働省 資格・試験情報', url: 'https://www.mhlw.go.jp/kouseiroudoushou/shikaku_shiken/', note: '医師・看護師・薬剤師・社会福祉士・介護福祉士など医療福祉分野の国家試験26件と公式ページを一覧掲載。2026-12-21確認' },
  { name: '国土交通省 技術検定 実施計画', url: 'https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/const/tochi_fudousan_kensetsugyo_const_fr1_000001_00055.html', note: '建設業法に基づく技術検定7種目（土木・建築・電気工事施工管理など）の実施計画を公開。2026-12-21確認' },
];


interface CategoryInfo { overview: string; confirmed: string; source: string; url: string }
// 2026-12-20に各公式ページで確認した内容のみを記載する。資格の有無・合否は本人の登録内容であり、ここでは制度の存在と確認先を示す。
const CATEGORY_INFO: Record<string, CategoryInfo> = {
  'IT・情報技術': { overview: '情報システムの企画・開発・運用とIT利活用の分野。', confirmed: '情報処理技術者試験は情報処理の促進に関する法律に基づく国家試験で、ITパスポート・基本情報・応用情報など13区分があることを確認。', source: 'IPA 情報処理技術者試験', url: 'https://www.ipa.go.jp/shiken/' },
  'AI・機械学習': { overview: 'AIの企画・実装・運用とデータ活用の分野。', confirmed: '経済産業省・IPAのデジタルスキル標準ver.2.0（2026年4月公表）でAI活用・AIガバナンス関連スキルが拡充され、データマネジメント類型が新設されたことを確認。', source: 'IPA デジタルスキル標準', url: 'https://www.ipa.go.jp/jinzai/skill-standard/dss/download.html' },
  'プログラミング': { overview: 'ソフトウェア開発・実装の分野。', confirmed: 'デジタルスキル標準のDX推進スキル標準に「ソフトウェアエンジニア」類型があり、基本情報技術者試験・応用情報技術者試験が国家試験として実施されていることを確認。', source: 'IPA デジタルスキル標準／情報処理技術者試験', url: 'https://www.ipa.go.jp/shiken/' },
  'クラウド・インフラ': { overview: 'クラウドサービスとITインフラの構築・運用の分野。', confirmed: '総務省が「クラウドサービス提供における情報セキュリティ対策ガイドライン」（第3版、2021年9月）を公表し、SaaS/PaaS/IaaS別の対策を示していることを確認。', source: '総務省 クラウドサービス提供における情報セキュリティ対策ガイドライン', url: 'https://www.soumu.go.jp/main_content/000771515.pdf' },
  'サイバーセキュリティ': { overview: '情報セキュリティの確保とサイバー攻撃対策の分野。', confirmed: '情報処理安全確保支援士は国家資格で、試験合格後に登録手続きを行うことで資格保持者となること、デジタルスキル標準に「サイバーセキュリティ」類型があることを確認。', source: 'IPA 情報処理安全確保支援士試験', url: 'https://www.ipa.go.jp/shiken/' },
  'データ分析': { overview: '統計・データ解析と意思決定支援の分野。', confirmed: 'デジタルスキル標準に「データサイエンティスト」「データマネジメント」類型があり、総務省統計局がデータサイエンス学習の公式サイトを運営していることを確認。', source: '総務省統計局 データサイエンス・オンライン講座', url: 'https://www.stat.go.jp/dss/' },
  'デザイン': { overview: '製品・サービス・体験の設計の分野。', confirmed: 'デジタルスキル標準のDX推進スキル標準に「デザイナー」類型があり、ロールと必要なスキルが定義されていることを確認。', source: 'IPA デジタルスキル標準', url: 'https://www.ipa.go.jp/jinzai/skill-standard/dss/download.html' },
  'マーケティング': { overview: '市場分析・販路開拓・顧客理解の分野。', confirmed: '厚生労働省の職業情報提供サイト（job tag）で職業ごとの仕事内容・必要なスキル等の職業情報が公開されていることを確認。単独の国家資格は確認できなかったため、資格名を登録する場合は発行元を併記すること。', source: '厚生労働省 職業情報提供サイト（job tag）', url: 'https://shigoto.mhlw.go.jp/' },
  '営業': { overview: '顧客開拓・提案・交渉の分野。', confirmed: 'job tagで営業関連職種の職業情報が公開されていることを確認。単独の国家資格は確認できなかったため、実績は職務経験として登録し、自己申告と確認済みを区別すること。', source: '厚生労働省 職業情報提供サイト（job tag）', url: 'https://shigoto.mhlw.go.jp/' },
  '経営・マネジメント': { overview: '経営戦略・組織運営・事業管理の分野。', confirmed: '中小企業診断士は中小企業支援法に基づき経済産業大臣が登録する国家資格で、中小企業の経営診断・助言を行う専門家と位置付けられていることを確認。', source: '経済産業省 デジタルスキル標準（経営人材の指針）／中小企業庁', url: 'https://www.meti.go.jp/policy/it_policy/jinzai/skill_standard/main.html' },
  '会計・財務': { overview: '会計・監査・税務・財務管理の分野。', confirmed: '公認会計士試験は金融庁の公認会計士・監査審査会が実施し、税理士制度は国税庁が所管していることを確認。', source: '金融庁 公認会計士・監査審査会／国税庁 税理士制度', url: 'https://www.fsa.go.jp/cpaaob/' },
  '製造・ものづくり': { overview: '機械加工・組立・品質管理など製造現場の分野。', confirmed: '技能検定は職業能力開発促進法に基づく国家検定で、機械加工など133職種（令和8年4月1日現在）があり、合格者は「技能士」と名乗れることを確認。', source: '厚生労働省 技能検定制度ポータルサイト「技のとびら」', url: 'https://waza.mhlw.go.jp/kenteiseido/index.html' },
  '建設・土木': { overview: '土木・建築工事の施工管理と技術の分野。', confirmed: '技術検定は建設業法第27条等に基づき国土交通大臣の指定試験機関が実施し、土木・建築・電気工事など7種目があることを確認。', source: '国土交通省 技術検定 実施計画', url: 'https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/const/tochi_fudousan_kensetsugyo_const_fr1_000001_00055.html' },
  '電気・機械': { overview: '電気工事・電気設備・機械の分野。', confirmed: '電気工事士・電気主任技術者は経済産業省所管の資格制度で、技能検定にも電気・機械関連職種があることを確認。', source: '経済産業省 電気保安／厚生労働省 技能検定', url: 'https://waza.mhlw.go.jp/kenteiseido/index.html' },
  '医療・福祉': { overview: '医療・看護・介護・福祉の専門職の分野。', confirmed: '厚生労働省「資格・試験情報」に医師・看護師・社会福祉士・介護福祉士など医療・福祉分野の国家試験が一覧掲載されていることを確認。', source: '厚生労働省 資格・試験情報', url: 'https://www.mhlw.go.jp/kouseiroudoushou/shikaku_shiken/' },
  '教育': { overview: '学校教育・指導の分野。', confirmed: '日本の学校で教壇に立つには教員免許状が必要で、免許状は都道府県教育委員会が授与すること、教員資格認定試験の制度があることを確認。', source: '文部科学省 教員免許状に関するQ&A', url: 'https://www.mext.go.jp/a_menu/shotou/kyoin/main13_a2.htm' },
  '農業': { overview: '農業経営・栽培・畜産の分野。', confirmed: '農林水産省が新規就農者育成総合対策（就農準備資金・経営開始資金等）や農業インターンシップ支援を実施していることを確認。', source: '農林水産省 人材を育成・確保', url: 'https://www.maff.go.jp/j/kobetu_ninaite/keiei_catalogue_r6may_2.pdf' },
  '物流': { overview: '輸送・保管・配送とサプライチェーンの分野。', confirmed: 'job tagで物流関連職種の職業情報が公開され、技能検定にも物流関連職種が含まれることを確認。運転免許等の運転資格は公安委員会所管のため、登録時は発行元を併記すること。', source: '厚生労働省 職業情報提供サイト（job tag）', url: 'https://shigoto.mhlw.go.jp/' },
  '観光・サービス': { overview: '観光案内・旅行業務・接客サービスの分野。', confirmed: '全国通訳案内士は通訳案内士法に基づく国家資格で、国家試験合格後に都道府県の登録を受け、5年ごとの研修が義務付けられていることを確認。', source: '観光庁 全国通訳案内士制度の概要', url: 'https://www.mlit.go.jp/kankocho/content/002001009.pdf' },
  '語学': { overview: '外国語の運用・翻訳・通訳の分野。', confirmed: '全国通訳案内士試験では外国語科目が審査され、高度な外国語能力が求められることを確認。民間語学検定は発行元ごとに基準が異なるため、登録時は検定名・発行元・取得年を併記すること。', source: '観光庁 全国通訳案内士制度の概要', url: 'https://www.mlit.go.jp/kankocho/content/002001009.pdf' },
  '研究・開発': { overview: '科学技術研究と技術開発の分野。', confirmed: '文部科学省が科学技術・学術政策を所管し、大学等の学位（博士・修士等）は学校教育法に基づく教育機関が授与することを確認。学位は授与機関名と併記すること。', source: '文部科学省', url: 'https://www.mext.go.jp/' },
  'クリエイティブ': { overview: '映像・音楽・文章などの創作の分野。', confirmed: '文化庁が著作権制度を所管し、著作権に関する公式情報を公開していることを確認。実績は作品・発表先と併記し、他者の著作物を自分の実績として登録しないこと。', source: '文化庁 著作権', url: 'https://www.bunka.go.jp/seisaku/chosakuken/' },
  'その他の専門分野': { overview: '上記に当てはまらない専門分野。', confirmed: '技能検定は133職種（令和8年4月1日現在）で、ファイナンシャル・プランニングなどサービス業関係も32職種含まれることを確認。該当する公的制度がない場合は自己申告として区別して登録すること。', source: '厚生労働省 技能検定制度ポータルサイト「技のとびら」', url: 'https://waza.mhlw.go.jp/kenteiseido/index.html' },
};

const PROOF_INFO: Record<string, { overview: string; confirmed: string }> = {
  '自己申告': { overview: '本人が入力した内容で、第三者の確認を受けていない状態。', confirmed: '本システムの定義。公的認証とは区別して表示する。' },
  '資料添付あり': { overview: '合格証書等の写しなど、根拠資料が添付されている状態。', confirmed: '本システムの定義。資格番号・証明書画像は一般公開しない。' },
  '発行元による確認': { overview: '資格・検定の発行元（試験実施機関等）が保有を認めた状態。', confirmed: '例：技能検定の合格証書は厚生労働大臣名・都道府県知事名等で交付されることを公式ページで確認。' },
  '教育機関による確認': { overview: '大学・専門学校等の教育機関が修了・学位を認めた状態。', confirmed: '例：教員免許状は都道府県教育委員会が授与し、学位は教育機関が授与することを公式ページで確認。' },
  '企業による確認': { overview: '勤務先・取引先企業が職務経験・実績を認めた状態。', confirmed: '本システムの定義。企業の機密情報は登録しない。' },
  '第三者による確認': { overview: '本人・発行元・勤務先以外の第三者が確認した状態。', confirmed: '本システムの定義。確認者と確認方法・確認日を記録する。' },
  '公的情報で確認': { overview: '官公庁等の公的情報で制度・資格の存在が確認できる状態。', confirmed: '各スキル分類カードの出典（官公庁公式ページ）で確認した制度が該当する。本人の保有そのものを保証するものではない。' },
  '確認期限切れ': { overview: '有効期限・更新時期を過ぎ、再確認が必要な状態。', confirmed: '例：全国通訳案内士は5年ごとの研修受講が義務付けられていることを観光庁資料で確認。' },
};

interface Entry {
  kind: string; title: string; category: string; level: string; proof: string;
  // 任意項目。資格番号・証明書画像は登録・保存しない。
  issuer?: string | undefined; date?: string | undefined; expiry?: string | undefined; note?: string | undefined;
  // 非公開が標準。'shared' の項目だけが本人の操作で共有URL・証明シートに含まれる。
  visibility?: 'private' | 'shared';
}

function isShared(item: Entry): boolean { return item.visibility === 'shared'; }

function expiryState(item: Entry, today = new Date()): string {
  if (!item.expiry) return '';
  const expiry = new Date(`${item.expiry}T23:59:59`);
  if (Number.isNaN(expiry.getTime())) return '';
  const days = Math.ceil((expiry.getTime() - today.getTime()) / 86400000);
  if (days < 0) return `更新期限切れ（${item.expiry}）— 再確認が必要です`;
  if (days <= 180) return `更新期限まであと${days}日（${item.expiry}）`;
  return `更新期限：${item.expiry}`;
}

// 共有データはURLのフラグメント（#以降）にだけ入れる。サーバーへ送信されず、
// 共有URLを受け取った人だけが読める。含めるのは本人が「共有してよい」とした項目のみ。
function encodeShare(items: Entry[], days = 0): string {
  const expiresAt = days > 0 ? new Date(Date.now() + days * 86400000).toISOString().slice(0, 10) : undefined;
  const payload = JSON.stringify({ v: 1, issuedAt: new Date().toISOString().slice(0, 10), expiresAt, items });
  return btoa(unescape(encodeURIComponent(payload))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function decodeShare(encoded: string): { issuedAt: string; expiresAt?: string | undefined; items: Entry[] } | null {
  try {
    const b64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const parsed = JSON.parse(decodeURIComponent(escape(atob(b64)))) as { issuedAt?: string; expiresAt?: string; items?: Entry[] };
    if (!Array.isArray(parsed.items)) return null;
    return { issuedAt: parsed.issuedAt ?? '未確認', expiresAt: parsed.expiresAt, items: parsed.items };
  } catch { return null; }
}

function entryLine(item: Entry): string {
  const parts = [`${item.kind}：${item.title}`, `分野：${item.category}`, item.level, `証明状態：${item.proof}`];
  if (item.issuer) parts.push(`発行元・実施機関：${item.issuer}`);
  if (item.date) parts.push(`取得・修了・実施日：${item.date}`);
  const expiry = expiryState(item);
  if (expiry) parts.push(expiry);
  if (item.note) parts.push(`メモ：${item.note}`);
  return parts.join('／');
}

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
        <a href="#/qualifications">資格・検定</a>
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
    card.append(el('h3', '', source.name), el('p', '', source.note), el('p', 'meta', '確認状態：公式情報で確認（確認日は各カードの説明に記載）。自動連携は利用条件確認後に段階実装'), link);
    grid.append(card);
  }
  return grid;
}

function renderHome(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'スキル・資格・実績を、自分のものに'), notice());
  const grid = el('div', 'card-grid');
  const cards: Array<[string, string, string]> = [
    ['デジタルスキルパスポート', 'スキル・資格・学習履歴を登録・編集・絞り込み（このブラウザ内・非公開が標準）。同意した項目だけ期限付き共有URL・証明シートにでき、JSONバックアップも書き出せます', '#/passport'],
    ['スキル分類一覧', '23分野の分類', '#/categories'],
    ['証明状態', '自己申告と確認済みの区別', '#/proof'],
    ['資格・検定一覧', '技能検定133職種・情報処理技術者試験13区分・医療福祉等の国家試験26件・建設業技術検定7種目（公式情報、計179件）', '#/qualifications'],
    ['実データ', '公式統計28指標（労働・資格関連を含む）', '#/data'],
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

function analysisCard(items: Entry[]): HTMLElement {
  // ルールベースの整理補助。AIによる実力の確定判定ではなく、成功も保証しない。
  const card = el('div', 'card');
  card.append(el('h2', '', 'スキル整理サポート（補助）'),
    el('p', 'meta', '登録内容の件数と不足しやすい項目を機械的に数えた補助情報です。実力を確定判定するものではなく、採用・転職・合格の成功を保証しません。'));
  if (!items.length) { card.append(el('p', '', '登録が増えると、分野・証明状態の偏りや更新期限をここで確認できます。')); return card; }
  const byCategory = new Map<string, number>();
  const byProof = new Map<string, number>();
  for (const item of items) {
    byCategory.set(item.category, (byCategory.get(item.category) ?? 0) + 1);
    byProof.set(item.proof, (byProof.get(item.proof) ?? 0) + 1);
  }
  const selfDeclared = items.filter((i) => i.proof === '自己申告').length;
  const expiring = items.filter((i) => /期限切れ|あと\d+日/.test(expiryState(i)));
  const noDate = items.filter((i) => (i.kind === '資格' || i.kind === '学習履歴') && !i.date).length;
  const lines = [
    `登録 ${items.length}件（分野 ${byCategory.size}分野：${[...byCategory.entries()].map(([k, v]) => `${k} ${v}件`).join('、')}）`,
    `証明状態：${[...byProof.entries()].map(([k, v]) => `${k} ${v}件`).join('、')}`,
  ];
  if (selfDeclared) lines.push(`自己申告のままの項目が${selfDeclared}件あります。発行元・教育機関・企業などによる確認が取れたら証明状態を更新してください（自己申告を公的認証のように見せる表示はしません）。`);
  if (expiring.length) lines.push(`更新期限が近い／過ぎた項目：${expiring.map((i) => `${i.title}（${expiryState(i)}）`).join('、')}`);
  if (noDate) lines.push(`取得・修了日が未登録の資格・学習履歴が${noDate}件あります。日付を入れると更新管理がしやすくなります。`);
  if (!items.some((i) => i.kind === '学習履歴')) lines.push('学習履歴がまだありません。受講・修了した講座を登録すると、継続学習の記録として使えます。');
  const list = el('ul', '');
  for (const line of lines) list.append(el('li', '', line));
  card.append(list);
  return card;
}

function certificateCard(items: Entry[]): HTMLElement {
  const shared = items.filter(isShared);
  const card = el('div', 'card certificate');
  card.append(el('h2', '', 'スキル証明シート（印刷用）'),
    el('p', 'meta', `発行日：${new Date().toISOString().slice(0, 10)}／発行者：SKILL PASSPORT JAPAN（本人の登録内容に基づく）`),
    el('p', '', 'このシートは国家資格・公的資格の代わりではありません。各項目の証明状態（自己申告／確認済みの区別）をそのまま表示します。資格番号・証明書画像は含みません。'));
  if (!shared.length) {
    card.append(el('p', '', '共有してよいと設定した項目がまだありません。各項目の「共有してよい」を押すと、ここに表示されます（非公開が標準です）。'));
  } else {
    const list = el('ul', '');
    for (const item of shared) list.append(el('li', '', entryLine(item)));
    card.append(list);
  }
  const print = el('button', 'button secondary no-print', 'このシートを印刷する');
  print.type = 'button';
  print.addEventListener('click', () => window.print());
  card.append(print);
  return card;
}

function renderPassport(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'デジタルスキルパスポート'), notice(),
    el('p', '', '登録内容はこのブラウザ内にのみ保存され、公開されません。他者の著作物や勤務先の機密情報は登録しないでください。資格番号・証明書画像も登録しないでください（発行元と取得日で管理します）。'));
  const key = 'skill-passport-japan:entries';
  let items = loadEntries();
  const listCard = el('div', 'card');
  const filterCard = el('div', 'card no-print');
  const filterSearch = el('input', 'input');
  filterSearch.placeholder = '名称・発行元・メモで絞り込み';
  filterSearch.setAttribute('aria-label', '登録一覧の絞り込み');
  const filterKind = el('select', 'input');
  filterKind.setAttribute('aria-label', '種類で絞り込み');
  for (const k of ['', 'スキル', '資格', '学習履歴', '職務経験', '実績・ポートフォリオ']) {
    const opt = el('option', '', k || 'すべての種類'); opt.value = k; filterKind.append(opt);
  }
  const filterProof = el('select', 'input');
  filterProof.setAttribute('aria-label', '証明状態で絞り込み');
  for (const pr of ['', ...PROOFS]) {
    const opt = el('option', '', pr || 'すべての証明状態'); opt.value = pr; filterProof.append(opt);
  }
  const sortSelect = el('select', 'input');
  sortSelect.setAttribute('aria-label', '登録一覧の並び順');
  for (const [value, label] of [['default', '並び順：登録順'], ['expiry', '並び順：更新期限が近い順'], ['date', '並び順：取得・修了日が新しい順'], ['title', '並び順：名称順']] as const) {
    const opt = el('option', '', label); opt.value = value; sortSelect.append(opt);
  }
  const filterRow = el('div', 'row');
  filterRow.append(filterSearch, filterKind, filterProof, sortSelect);
  filterCard.append(el('h2', '', '登録一覧の絞り込み'), filterRow);
  let editing: Entry | null = null;
  let fillForm: ((item: Entry) => void) | null = null;
  const extras = el('div', '');
  const shareCard = el('div', 'card no-print');
  const save = () => localStorage.setItem(key, JSON.stringify(items));
  const draw = () => {
    const q = filterSearch.value.trim();
    const visible = [...items].sort((a, b) => {
      if (sortSelect.value === 'expiry') return (a.expiry ?? '9999-12-31').localeCompare(b.expiry ?? '9999-12-31');
      if (sortSelect.value === 'date') return (b.date ?? '').localeCompare(a.date ?? '');
      if (sortSelect.value === 'title') return a.title.localeCompare(b.title, 'ja');
      return 0;
    }).filter((i) =>
      (!filterKind.value || i.kind === filterKind.value) &&
      (!filterProof.value || i.proof === filterProof.value) &&
      (!q || `${i.title} ${i.issuer ?? ''} ${i.note ?? ''} ${i.category}`.includes(q)));
    listCard.replaceChildren(el('h2', '', `登録一覧（${visible.length}件／全${items.length}件）`));
    if (!items.length) listCard.append(el('p', '', '登録はまだありません。'));
    else if (!visible.length) listCard.append(el('p', '', '絞り込み条件に合う登録はありません。'));
    for (const item of visible) {
      const row = el('div', 'row task-row');
      const toggle = el('button', 'button secondary', isShared(item) ? '共有を止める（非公開に戻す）' : '共有してよい');
      toggle.type = 'button';
      toggle.addEventListener('click', () => {
        item.visibility = isShared(item) ? 'private' : 'shared';
        save(); draw();
      });
      const edit = el('button', 'button secondary', '編集');
      edit.type = 'button';
      edit.addEventListener('click', () => { editing = item; fillForm?.(item); });
      const del = el('button', 'button secondary', '削除');
      del.type = 'button';
      del.addEventListener('click', () => {
        if (!window.confirm(`「${item.title}」を削除しますか？`)) return;
        items = items.filter((x) => x !== item);
        if (editing === item) editing = null;
        save(); draw();
      });
      row.append(el('span', '', `${entryLine(item)}／公開範囲：${isShared(item) ? '共有可（本人の同意済み）' : '非公開'}`), edit, toggle, del);
      listCard.append(row);
    }
    // 共有URL：同意した項目だけをフラグメントに入れる
    shareCard.replaceChildren(el('h2', '', '共有URL（同意した項目だけ）'),
      el('p', 'meta', '非公開が標準です。「共有してよい」と設定した項目だけが共有URLに含まれます。URLを受け取った人は内容を読めるため、送る相手を確認してください。共有を止める場合は各項目を非公開に戻してください（既に送ったURL自体は取り消せません）。'));
    const shared = items.filter(isShared);
    const expirySelect = el('select', 'input');
    expirySelect.setAttribute('aria-label', '共有URLの有効期限');
    for (const [value, label] of [['7', '共有期限：7日'], ['30', '共有期限：30日'], ['90', '共有期限：90日'], ['0', '共有期限：なし']] as const) {
      const opt = el('option', '', label); opt.value = value; expirySelect.append(opt);
    }
    expirySelect.value = '30';
    const make = el('button', 'button secondary', `共有URLを作成する（${shared.length}件）`);
    make.type = 'button';
    const out = el('input', 'input');
    out.readOnly = true;
    out.setAttribute('aria-label', '作成した共有URL');
    out.placeholder = 'ここに共有URLが表示されます';
    make.addEventListener('click', () => {
      if (!shared.length) { out.value = ''; out.placeholder = '共有してよい項目がありません。先に項目を「共有してよい」にしてください。'; return; }
      out.value = `${location.origin}${location.pathname}#/shared?d=${encodeShare(shared, Number(expirySelect.value))}`;
      out.select();
    });
    const unshareAll = el('button', 'button secondary', 'すべての共有を止める（一括で非公開に戻す）');
    unshareAll.type = 'button';
    unshareAll.disabled = !shared.length;
    unshareAll.addEventListener('click', () => {
      if (!window.confirm(`共有中の${shared.length}件をすべて非公開に戻しますか？（既に送った共有URL自体は取り消せません）`)) return;
      for (const item of items) item.visibility = 'private';
      save(); draw();
    });
    const shareRow = el('div', 'row');
    shareRow.append(expirySelect, make, unshareAll);
    shareCard.append(shareRow, out,
      el('p', 'meta', '共有期限を過ぎたURLは、開いても内容を表示しません。ただしURL自体を複製された場合の完全な無効化ではないため、送る相手と期限を確認してください。'));
    extras.replaceChildren(analysisCard(items), certificateCard(items));
  };
  draw();
  const form = el('form', 'form no-print');
  const labelled = (label: string, input: HTMLElement): HTMLElement => {
    const wrap = el('label', 'field', label);
    wrap.append(input);
    return wrap;
  };
  const kind = el('select', 'input');
  for (const k of ['スキル','資格','学習履歴','職務経験','実績・ポートフォリオ']) { const opt = el('option', '', k); opt.value = k; kind.append(opt); }
  const title = el('input', 'input'); title.required = true; title.placeholder = 'スキル名・資格名・講座名・実績名';
  const category = el('select', 'input');
  for (const c of CATEGORIES) { const opt = el('option', '', c); opt.value = c; category.append(opt); }
  const level = el('select', 'input');
  for (const l of LEVELS) { const opt = el('option', '', l); opt.value = l; level.append(opt); }
  const proof = el('select', 'input');
  for (const p of PROOFS) { const opt = el('option', '', p); opt.value = p; proof.append(opt); }
  const issuer = el('input', 'input'); issuer.placeholder = '例：実施機関・教育機関・勤務先（任意）';
  const date = el('input', 'input'); date.type = 'date';
  const expiry = el('input', 'input'); expiry.type = 'date';
  const note = el('input', 'input'); note.placeholder = '任意メモ（資格番号は書かないでください）';
  const visibility = el('select', 'input');
  for (const [value, label] of [['private', '非公開（標準）'], ['shared', '共有URL・証明シートに含めてよい']] as const) {
    const opt = el('option', '', label); opt.value = value; visibility.append(opt);
  }
  const add = el('button', 'button', '登録する'); add.type = 'submit';
  const cancelEdit = el('button', 'button secondary', '編集をやめる'); cancelEdit.type = 'button';
  cancelEdit.hidden = true;
  cancelEdit.addEventListener('click', () => { editing = null; add.textContent = '登録する'; cancelEdit.hidden = true; form.reset(); });
  fillForm = (item) => {
    kind.value = item.kind; title.value = item.title; category.value = item.category;
    level.value = item.level; proof.value = item.proof;
    issuer.value = item.issuer ?? ''; date.value = item.date ?? '';
    expiry.value = item.expiry ?? ''; note.value = item.note ?? '';
    visibility.value = isShared(item) ? 'shared' : 'private';
    add.textContent = '更新する'; cancelEdit.hidden = false;
    form.scrollIntoView({ behavior: 'smooth' });
    title.focus();
  };
  form.append(
    labelled('種類', kind), labelled('名称', title), labelled('分野', category),
    labelled('レベル（自己評価）', level), labelled('証明状態', proof),
    labelled('発行元・実施機関（任意）', issuer), labelled('取得・修了・実施日（任意）', date),
    labelled('更新期限（任意）', expiry), labelled('メモ（任意）', note),
    labelled('公開範囲', visibility), add, cancelEdit,
  );
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!title.value.trim()) return;
    const values: Entry = {
      kind: kind.value, title: title.value.trim(), category: category.value,
      level: level.value, proof: proof.value,
      issuer: issuer.value.trim() || undefined, date: date.value || undefined,
      expiry: expiry.value || undefined, note: note.value.trim() || undefined,
      visibility: visibility.value === 'shared' ? 'shared' : 'private',
    };
    if (editing) { Object.assign(editing, values); editing = null; add.textContent = '登録する'; cancelEdit.hidden = true; }
    else items.unshift(values);
    save();
    draw();
    form.reset();
  });
  filterSearch.addEventListener('input', draw);
  filterKind.addEventListener('change', draw);
  filterProof.addEventListener('change', draw);
  sortSelect.addEventListener('change', draw);
  const backupCard = el('div', 'card no-print');
  backupCard.append(el('h2', '', 'バックアップ（JSON）'),
    el('p', 'meta', '登録内容はこのブラウザ内にのみ保存されるため、端末変更やブラウザデータ削除に備えてJSONで書き出せます。ファイルには登録内容がそのまま入るため、保管場所に注意してください。資格番号・証明書画像は含みません。読み込みは既存の登録へ追加し、同じ種類・名称・取得日の重複は取り込みません。取り込んだ項目は安全のためすべて非公開に戻します。'));
  const exportButton = el('button', 'button secondary', 'JSONで書き出す');
  exportButton.type = 'button';
  exportButton.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ v: 1, exportedAt: new Date().toISOString().slice(0, 10), items }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'skill-passport-backup.json';
    a.click();
    URL.revokeObjectURL(a.href);
  });
  const importInput = el('input', 'input');
  importInput.type = 'file';
  importInput.accept = 'application/json,.json';
  importInput.setAttribute('aria-label', 'バックアップJSONを読み込む');
  const importStatus = el('p', 'meta');
  importInput.addEventListener('change', () => {
    const file = importInput.files?.[0];
    if (!file) return;
    void file.text().then((text) => {
      try {
        const parsed = JSON.parse(text) as { items?: unknown };
        if (!Array.isArray(parsed.items)) throw new Error('items がありません');
        const kinds = ['スキル', '資格', '学習履歴', '職務経験', '実績・ポートフォリオ'];
        let added = 0;
        for (const raw of parsed.items as Array<Record<string, unknown>>) {
          const titleText = typeof raw.title === 'string' ? raw.title.trim() : '';
          if (!titleText) continue;
          const str = (v: unknown): string | undefined => (typeof v === 'string' && v.trim() ? v.trim() : undefined);
          const entry: Entry = {
            kind: kinds.includes(String(raw.kind)) ? String(raw.kind) : 'スキル',
            title: titleText,
            category: CATEGORIES.includes(String(raw.category)) ? String(raw.category) : 'その他の専門分野',
            level: LEVELS.includes(String(raw.level)) ? String(raw.level) : LEVELS[0]!,
            proof: PROOFS.includes(String(raw.proof)) ? String(raw.proof) : '自己申告',
            issuer: str(raw.issuer), date: str(raw.date), expiry: str(raw.expiry), note: str(raw.note),
            visibility: 'private',
          };
          if (items.some((i) => i.kind === entry.kind && i.title === entry.title && (i.date ?? '') === (entry.date ?? ''))) continue;
          items.push(entry); added += 1;
        }
        save(); draw();
        importStatus.textContent = `${added}件を非公開で取り込みました（重複・名称なしは除く）。`;
      } catch {
        importStatus.textContent = '読み込みに失敗しました。このサイトで書き出したJSONファイルか確認してください。';
      }
      importInput.value = '';
    });
  });
  const backupRow = el('div', 'row');
  backupRow.append(exportButton, importInput);
  backupCard.append(backupRow, importStatus);
  page.append(filterCard, listCard, form, shareCard, backupCard, extras);
  root.replaceChildren(page);
}

function renderShared(): void {
  const page = el('section', '');
  page.append(el('h1', '', '共有されたスキルパスポート'), notice(),
    el('p', '', '本人が共有に同意した項目だけを表示しています。この内容は国家資格・公的資格の証明ではなく、各項目の証明状態（自己申告／確認済みの区別）を確認してください。資格番号・証明書画像は含まれていません。'));
  const encoded = new URLSearchParams(location.hash.split('?')[1] ?? '').get('d') ?? '';
  const data = encoded ? decodeShare(encoded) : null;
  if (!data || !data.items.length) {
    page.append(el('p', '', '共有データが読み取れませんでした。URLが途中で切れていないか確認してください。'));
  } else if (data.expiresAt && data.expiresAt < new Date().toISOString().slice(0, 10)) {
    page.append(el('p', '', `この共有URLは共有期限（${data.expiresAt}）を過ぎているため、内容を表示しません。本人に新しい共有URLの作成を依頼してください。`));
  } else {
    page.append(el('p', 'meta', `共有データ作成日：${data.issuedAt}／${data.items.length}件${data.expiresAt ? `／共有期限：${data.expiresAt}` : '／共有期限：なし'}`));
    const card = el('div', 'card');
    const list = el('ul', '');
    for (const item of data.items) list.append(el('li', '', entryLine(item)));
    card.append(list);
    page.append(card);
  }
  const back = el('a', 'button secondary', 'トップへ戻る');
  back.href = '#/';
  page.append(back);
  root.replaceChildren(page);
}

function renderCategories(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'スキル分類一覧'), notice());
  const grid = el('div', 'card-grid');
  for (const category of CATEGORIES) {
    const card = el('article', 'card');
    const info = CATEGORY_INFO[category];
    card.append(el('h3', '', category));
    if (info) {
      const link = el('a', 'button secondary', '出典の公式ページを開く');
      link.href = info.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.append(
        el('p', '', `概要：${info.overview}`),
        el('p', '', `確認した内容：${info.confirmed}`),
        el('p', 'meta', `出典：${info.source}（${info.url}）／確認日：2026-12-20／確認状態：公式情報で確認`),
        el('p', 'meta', 'スキルレベルはLv.1〜Lv.5で自己評価と第三者評価を分けて管理します。'),
        link,
      );
    }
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
    const info = PROOF_INFO[proof];
    card.append(el('h3', '', proof));
    if (info) {
      card.append(
        el('p', '', `概要：${info.overview}`),
        el('p', '', `確認した内容：${info.confirmed}`),
        el('p', 'meta', '確認日：2026-12-20／確認状態：公式情報で確認（本システムの定義を含む）'),
      );
    }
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
  const csvButton = el('button', 'button secondary', '表示中の最新値を出典付きCSVで保存');
  csvButton.type = 'button';
  const controls = el('div', 'row');
  controls.append(indSelect, prefSelect, search, csvButton);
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
  csvButton.addEventListener('click', () => {
    const ind = data.indicators[Number(indSelect.value)] ?? data.indicators[0]!;
    const q = search.value.trim();
    const rows = data.prefectures.map((pref, i) => {
      let value: number | null = null; let year: number | null = null; let prev: number | null = null; let prevYear: number | null = null;
      (ind.rows[i] ?? []).forEach((v, j) => { if (v !== null) { prev = value; prevYear = year; value = v; year = ind.years[j] ?? null; } });
      return { pref, value, year, prev, prevYear };
    }).filter((r) => !q || r.pref.includes(q));
    const esc = (v: string | number | null): string => `"${String(v ?? 'データなし').replace(/"/g, '""')}"`;
    const lines = [`# 出典：${data.source}（${data.sourceUrl}）／取得日：${data.fetchedAt}／利用条件：${data.license}`,
      ['都道府県', '指標', '単位', '最新値', '対象年', '前回公表値', '前回対象年', '前回との差'].map(esc).join(','),
      ...rows.map((r) => [r.pref, ind.name, ind.unit, r.value, r.year, r.prev, r.prevYear, (r.value !== null && r.prev !== null) ? r.value - r.prev : null].map(esc).join(','))];
    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `skill-passport-stats-${ind.code}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  });
  draw();
}

// ---- 資格・検定一覧（公式情報） ----
interface QualData {
  fetchedAt: string; note: string;
  skillTrades: { source: string; sourceUrl: string; license: string; items: Array<{ category: string; name: string }> };
  ipaExams: { source: string; sourceUrl: string; license: string; items: Array<{ group: string; level: string; name: string; code: string }> };
  nationalExams: { source: string; sourceUrl: string; license: string; items: Array<{ name: string; url: string }> };
  constructionExams: { source: string; sourceUrl: string; license: string; items: Array<{ name: string }> };
}

function draftQualification(name: string, issuer: string): string {
  const key = 'skill-passport-japan:entries';
  const items = loadEntries();
  if (items.some((i) => i.kind === '資格' && i.title === name)) return `「${name}」は既にパスポートに登録されています。`;
  items.unshift({
    kind: '資格', title: name, category: 'その他の専門分野', level: LEVELS[0]!, proof: '自己申告',
    issuer, note: '公式一覧から下書き登録。保有・合否は未確認のため、取得日と証明状態を本人が確認して更新してください。',
    visibility: 'private',
  });
  localStorage.setItem(key, JSON.stringify(items));
  return `「${name}」を非公開・自己申告の下書きとしてパスポートに登録しました。スキルパスポートで取得日・分野・証明状態を確認してください。`;
}

async function renderQualifications(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '資格・検定一覧（公式情報）'), notice(),
    el('p', 'lead', '国家検定である技能検定の職種、情報処理技術者試験の区分、医療福祉等の国家試験、建設業の技術検定を、公式情報に基づいて一覧表示します（計179件）。本人の保有・合否を示すものではありません。'));
  const status = el('p', '', 'データを読み込んでいます…');
  page.append(status);
  root.replaceChildren(page);
  let data: QualData;
  try {
    const res = await fetch('data/qualifications.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = (await res.json()) as QualData;
  } catch {
    status.textContent = 'データの読み込みに失敗しました（未取得）。時間をおいて再読み込みしてください。';
    return;
  }
  status.textContent = `取得日：${data.fetchedAt}。${data.note}`;
  const search = el('input', 'input');
  search.placeholder = '職種名・試験名で絞り込み';
  search.setAttribute('aria-label', '職種名・試験名で絞り込み');
  const catSelect = el('select', 'input');
  catSelect.setAttribute('aria-label', '技能検定の分野を選択');
  const allOpt = el('option', '', 'すべての分野'); allOpt.value = '';
  catSelect.append(allOpt);
  for (const cat of [...new Set(data.skillTrades.items.map((i) => i.category))]) {
    const opt = el('option', '', cat); opt.value = cat; catSelect.append(opt);
  }
  const controls = el('div', 'row');
  controls.append(search, catSelect);
  const draftStatus = el('p', 'meta', '各行の「パスポートに下書き登録」を押すと、非公開・自己申告の下書きとして登録されます（保有・合否を証明するものではありません）。');
  const draftButton = (name: string, issuer: string): HTMLButtonElement => {
    const button = el('button', 'button secondary', 'パスポートに下書き登録');
    button.type = 'button';
    button.addEventListener('click', () => { draftStatus.textContent = draftQualification(name, issuer); });
    return button;
  };
  const tradeMeta = el('p', 'meta');
  const tradeWrap = el('div', 'table-wrap');
  const ipaMeta = el('p', 'meta');
  const ipaWrap = el('div', 'table-wrap');
  const nationalMeta = el('p', 'meta');
  const nationalWrap = el('div', 'table-wrap');
  const constructionMeta = el('p', 'meta');
  const constructionWrap = el('div', 'table-wrap');
  page.append(controls, draftStatus,
    el('h2', '', `技能検定職種（${data.skillTrades.items.length}職種）`), tradeMeta, tradeWrap,
    el('h2', '', `情報処理技術者試験の区分（${data.ipaExams.items.length}区分）`), ipaMeta, ipaWrap,
    el('h2', '', `医療福祉等の国家試験（${data.nationalExams.items.length}件）`), nationalMeta, nationalWrap,
    el('h2', '', `建設業の技術検定（${data.constructionExams.items.length}種目）`), constructionMeta, constructionWrap);
  tradeMeta.textContent = `出典：${data.skillTrades.source}（${data.skillTrades.sourceUrl}）／利用条件：${data.skillTrades.license}／確認状態：公式情報で確認（${data.fetchedAt}）。指定試験機関で実施する職種の区分は公式一覧表で確認してください。`;
  ipaMeta.textContent = `出典：${data.ipaExams.source}（${data.ipaExams.sourceUrl}）／利用条件：${data.ipaExams.license}／確認状態：公式情報で確認（${data.fetchedAt}）。`;
  nationalMeta.textContent = `出典：${data.nationalExams.source}（${data.nationalExams.sourceUrl}）／利用条件：${data.nationalExams.license}／確認状態：公式情報で確認（${data.fetchedAt}）。受験資格・日程・手数料は各公式ページで確認してください。`;
  constructionMeta.textContent = `出典：${data.constructionExams.source}（${data.constructionExams.sourceUrl}）／利用条件：${data.constructionExams.license}／確認状態：公式情報で確認（${data.fetchedAt}）。`;
  const draw = (): void => {
    const q = search.value.trim();
    const cat = catSelect.value;
    const trades = data.skillTrades.items.filter((i) => (!cat || i.category === cat) && (!q || i.name.includes(q) || i.category.includes(q)));
    const table = el('table', 'data-table');
    const head = el('tr', '');
    ['分野', '技能検定職種', 'パスポート'].forEach((h) => head.append(el('th', '', h)));
    table.append(head);
    for (const item of trades) {
      const tr = el('tr', '');
      const td = el('td', ''); td.append(draftButton(`${item.name}（技能検定）`, '厚生労働省 技能検定'));
      tr.append(el('td', '', item.category), el('td', '', item.name), td);
      table.append(tr);
    }
    if (!trades.length) {
      const tr = el('tr', '');
      const td = el('td', '', '該当する職種はありません。');
      td.colSpan = 3; tr.append(td); table.append(tr);
    }
    tradeWrap.replaceChildren(table);
    const exams = data.ipaExams.items.filter((i) => !q || i.name.includes(q) || i.code.toLowerCase() === q.toLowerCase());
    const etable = el('table', 'data-table');
    const ehead = el('tr', '');
    ['対象', '知識・技能水準', '試験区分', '略号', 'パスポート'].forEach((h) => ehead.append(el('th', '', h)));
    etable.append(ehead);
    for (const item of exams) {
      const tr = el('tr', '');
      const td = el('td', ''); td.append(draftButton(item.name, 'IPA 情報処理技術者試験'));
      tr.append(el('td', '', item.group), el('td', '', item.level), el('td', '', item.name), el('td', '', item.code), td);
      etable.append(tr);
    }
    if (!exams.length) {
      const tr = el('tr', '');
      const td = el('td', '', '該当する試験区分はありません。');
      td.colSpan = 5; tr.append(td); etable.append(tr);
    }
    ipaWrap.replaceChildren(etable);
    const nationals = data.nationalExams.items.filter((i) => !q || i.name.includes(q));
    const ntable = el('table', 'data-table');
    const nhead = el('tr', '');
    ['国家試験', '公式ページ', 'パスポート'].forEach((h) => nhead.append(el('th', '', h)));
    ntable.append(nhead);
    for (const item of nationals) {
      const tr = el('tr', '');
      const link = el('a', '', '公式ページを開く');
      link.href = item.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      const td = el('td', ''); td.append(link);
      const draftTd = el('td', ''); draftTd.append(draftButton(item.name, '厚生労働省 資格・試験情報'));
      tr.append(el('td', '', item.name), td, draftTd);
      ntable.append(tr);
    }
    if (!nationals.length) { const tr = el('tr', ''); const td = el('td', '', '該当する国家試験はありません。'); td.colSpan = 3; tr.append(td); ntable.append(tr); }
    nationalWrap.replaceChildren(ntable);
    const constructions = data.constructionExams.items.filter((i) => !q || i.name.includes(q));
    const ctable = el('table', 'data-table');
    const chead = el('tr', '');
    chead.append(el('th', '', '技術検定の種目'), el('th', '', 'パスポート'));
    ctable.append(chead);
    for (const item of constructions) { const tr = el('tr', ''); const td = el('td', ''); td.append(draftButton(item.name, '国土交通省 技術検定')); tr.append(el('td', '', item.name), td); ctable.append(tr); }
    if (!constructions.length) { const tr = el('tr', ''); const td = el('td', '', '該当する技術検定はありません。'); td.colSpan = 2; tr.append(td); ctable.append(tr); }
    constructionWrap.replaceChildren(ctable);
  };
  search.addEventListener('input', draw);
  catSelect.addEventListener('change', draw);
  draw();
}

function route(): void {
  const hash = location.hash;
  if (hash.startsWith('#/shared')) renderShared();
  else if (hash.startsWith('#/passport')) renderPassport();
  else if (hash.startsWith('#/categories')) renderCategories();
  else if (hash.startsWith('#/proof')) renderProof();
  else if (hash.startsWith('#/qualifications')) void renderQualifications();
  else if (hash.startsWith('#/data')) void renderData();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
