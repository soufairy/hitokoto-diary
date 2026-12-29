// アプリに入れる画面を www/ に用意する。画面のコードはPWA版と共通。
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';

const MARK = '<div id="toast"';
await rm('www', { recursive: true, force: true });
await mkdir('www');

const html = await readFile('index.html', 'utf8');
if (html.split(MARK).length !== 2) throw new Error('capacitor.js の差し込み位置が見つかりません');
await writeFile('www/index.html', html.replace(MARK, '<script src="capacitor.js"></script>\n' + MARK));
await cp('node_modules/@capacitor/core/dist/capacitor.js', 'www/capacitor.js');
for (const f of ['manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png']) await cp(f, 'www/' + f);
console.log('www/ を作りました');
