# ひとこと日記

1日1行と気分の絵文字だけの日記。ホーム画面に追加して使うウェブアプリ（PWA）です。

日記は使っている端末の中だけに保存され、サーバーには送られません。
機種変更やアプリの削除で消えるので、画面下の「バックアップ」から時々書き出してください。

## 公開のしかた（GitHub Pages）

1. このフォルダの中身をリポジトリの一番上に置く
2. Settings → Pages → Source を「Deploy from a branch」、Branch を「main」「/ (root)」にして Save
3. 数分後に `https://ユーザー名.github.io/リポジトリ名/` で開ける

## iPhoneアプリ版（ios-app ブランチ）

PWA版と同じ`index.html`を、Capacitorでネイティブアプリに入れたものです。アプリとして動いているときだけ、次の2つが切り替わります。

| | PWA版 | iPhoneアプリ版 |
| --- | --- | --- |
| 保存先 | ブラウザの中（localStorage） | アプリ専用の保存場所（Preferences） |
| 書き忘れ通知 | なし | あり（端末だけで動く。最初はオフ） |

通知は、開くたびに先の30日分を予約し直します。30日以上開かないと止まります。

### 組み立て方（Node 24以上。iOSのビルドはMacとXcode 26以上が必要）

```
npm install
npm run ios:add    # 初回だけ。ios/ フォルダができる
npm run ios:sync   # 画面を直したあと
npx cap open ios   # Xcodeで開く
```
