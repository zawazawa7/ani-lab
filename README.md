# アニメ・マンガ考察アフィリエイトブログ基盤（Astro + Tailwind CSS + Cloudflare Pages）

初期費用0円で運営できる、アニメ・マンガ専門の考察＆視聴ガイドブログ基盤です。  
記事はローカルの Markdown / MDX ファイルで管理し、作品別カテゴリで自動整理されます。GitHub 経由で Cloudflare Pages（出力先: `dist`）にそのままデプロイできます。

## 1. ブラウザでローカル表示を確認する

PowerShell を開いて、このフォルダに移動し、開発サーバーを起動します。

```powershell
cd C:\Users\1377e\.gemini\antigravity\scratch\affiliate-blog
npm.cmd run dev
```

> ※ PowerShell で `npm` コマンドが実行ポリシーのエラーになる場合は、上記のように `npm.cmd` を使ってください。

起動後、ブラウザで `http://localhost:4321/` を開くとサイトを確認できます。終了するには `Ctrl + C` を押します。

## 2. 公開前に書き換えるおすすめ箇所

1. **`src/config/site.ts`**
   - `title`（ブログ名）、`tagline`、`description`
   - `url`（Cloudflare Pages の URL または独自ドメイン）
   - `contactFormUrl`（作成した Google フォームの URL）
   - `author`（運営者名・自己紹介文・XのURL）
   - `CATEGORIES`（新しいアニメ・マンガ作品カテゴリを増やしたいときに追記）
2. **`astro.config.mjs` / `public/robots.txt`**
   - `site` の URL を公開ドメインに変更してください（サイトマップ生成に使用されます）。
3. **`src/pages/about.astro`**
   - 運営者プロフィールのテンプレート文をご自身の情報に書き換えてください。

## 3. 新しい考察記事を追加する方法

1. `src/content/blog/` フォルダ内に、新しい `.mdx` ファイルを作成します（既存の記事ファイルをコピーして書き換えるのが簡単です）。
2. ファイル先頭（フロントマター）の `title`, `description`, `pubDate`, `category`, `tags`, `heroImage` を編集します。
   - `category` は作品名（例: `"ワンピース"`, `"進撃の巨人"`, `"無職転生"`, `"Re:ゼロから始める異世界生活"`）を指定します。未登録の新しい作品名を書いても自動でカテゴリページが生成されます。
   - 記事冒頭の PR 表記（ステマ規制対策）は自動で表示されます（非表示にしたい記事だけ `showPrNotice: false` を指定）。
3. 記事で使用する画像は `public/images/` に保存し、`/images/ファイル名.png` のように指定します。

## 4. Cloudflare Pages へのデプロイ設定（GitHub連携）

1. このフォルダを GitHub リポジトリにプッシュします。
2. Cloudflare ダッシュボード → **Workers & Pages** → **Pages** → **Git に接続** を選択します。
3. ビルド設定を以下のように入力してデプロイします：
   - **フレームワークプリセット**: `Astro`
   - **ビルドコマンド**: `npm run build`
   - **ビルド出力ディレクトリ**: `dist`
