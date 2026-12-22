import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const main = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');
test('自己申告と非公開の表示がある', () => {
  assert.match(main, /自己申告/);
  assert.match(main, /非公開/);
});
test('公的情報源リンクがある', () => {
  assert.match(main, /mhlw\.go\.jp/);
  assert.match(main, /ipa\.go\.jp/);
});
test('公開サイトにGit情報がない', () => {
  assert.doesNotMatch(main, /github/i);
});
test('資格・検定データと追加統計が収録されている', () => {
  const qual = JSON.parse(readFileSync(new URL('../public/data/qualifications.json', import.meta.url), 'utf8'));
  assert.equal(qual.skillTrades.items.length, 133);
  assert.equal(qual.ipaExams.items.length, 13);
  assert.equal(qual.nationalExams.items.length, 26);
  assert.equal(qual.constructionExams.items.length, 7);
  assert.match(qual.nationalExams.license, /PDL1\.0/);
  assert.ok(qual.nationalExams.items.every((i) => i.url.startsWith('https://www.mhlw.go.jp/')));
  assert.match(qual.skillTrades.license, /PDL1\.0/);
  const stats = JSON.parse(readFileSync(new URL('../public/data/stats.json', import.meta.url), 'utf8'));
  assert.equal(stats.indicators.length, 28);
  const total = stats.indicators.reduce((sum, ind) => sum + ind.rows.flat().filter((v) => v !== null).length, 0);
  assert.ok(total >= 21000, `統計件数 ${total}`);
  assert.match(main, /資格・検定一覧/);
  assert.match(main, /医療福祉等の国家試験/);
  assert.match(main, /建設業の技術検定/);
  assert.match(main, /出典付きCSVで保存/);
});
test('同意した項目だけの共有URL・証明シート・整理サポートがある', () => {
  assert.match(main, /共有URLを作成する/);
  assert.match(main, /非公開が標準/);
  assert.match(main, /国家資格・公的資格の代わりではありません/);
  assert.match(main, /実力を確定判定するものではなく/);
  assert.match(main, /資格番号・証明書画像は含みません|資格番号・証明書画像は含まれていません/);
  assert.match(main, /更新期限/);
  assert.match(main, /学習履歴/);
});
test('編集・絞り込み・バックアップ・共有期限がある', () => {
  assert.match(main, /登録一覧の絞り込み/);
  assert.match(main, /更新する/);
  assert.match(main, /JSONで書き出す/);
  assert.match(main, /すべて非公開に戻します/);
  assert.match(main, /共有期限/);
  assert.match(main, /共有期限（\$\{data\.expiresAt\}）を過ぎているため/);
});
test('並び順・一括非公開・資格の下書き登録がある', () => {
  assert.match(main, /更新期限が近い順/);
  assert.match(main, /すべての共有を止める（一括で非公開に戻す）/);
  assert.match(main, /パスポートに下書き登録/);
  assert.match(main, /非公開・自己申告の下書き/);
  assert.match(main, /保有・合否は未確認/);
});
