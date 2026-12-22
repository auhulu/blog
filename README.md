# nwnwn

Astro で生成する静的な日記サイト。Node.js 24 と pnpm 12 を使用する。

- `pnpm install` で依存関係をインストールする。
- `pnpm dev` で下書きも含めてプレビューする。
- `pnpm new` で日本時間の今日の日付を使って `content/posts/YYYYMMDD.md` を作る。同名のファイルは上書きしない。
- `pnpm check` で型をチェックする。
- `pnpm build` で公開用のファイルを生成し、`pnpm preview` で確認する。

記事の先頭には従来どおり TOML で `title`、`date`、`draft` を指定する。新規記事の初期値は `draft = false`。下書きとビルド時点で未来の日付の記事は公開用の HTML と RSS に含めない。

## 表示の調整

Tailwind のクラスを `.astro` ファイルに記述する。全体の幅やヘッダーは `src/layouts/Layout.astro`、記事タイトルは `src/components/Post.astro`、Markdown 本文は `src/components/Entries.astro`、ページ送りは `src/components/Pager.astro` で調整する。記事の文章やコード例から余分な CSS を生成しないよう、Tailwind のスキャン対象は `src` 内の `.astro` ファイルに限定している。

## Cloudflare での公開

既存の `blog.nwnwn.com` のビルドコマンドを `pnpm build`、出力ディレクトリを `dist` に設定する。`public/_redirects` には旧 URL の転送設定を置く。
