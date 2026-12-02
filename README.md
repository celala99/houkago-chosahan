# 放課後調査班 公式サイト

フォント更新後の編集用プロジェクトです。Next.js / TypeScript / Tailwind CSS / Framer Motion で構成しています。

## 起動とビルド

Node.js 20.9 以上の環境で、展開したフォルダを開いて実行します。

```sh
npm ci
npx next dev
```

開発画面は http://localhost:3000 です。公開用の静的ファイルは `npm run build` で `out/` に生成されます。

## 主な編集箇所

- `app/sections.tsx` … ヘッダー、トップ、各セクション、フッター
- `app/site.css` … 配色、書体、レスポンシブ表示、アニメーション
- `app/data.ts` … 活動、大会、メンバー、お知らせ、問い合わせ先
- `app/presentation/page.tsx` … 大会概要ページ
- `public/characters/` … 正式キャラクター4体の透過WebP。添付素材そのものを使用しています。

ロゴと見出しは Zen Maru Gothic、本文は Noto Sans JP です。
メンバーの実データ、問い合わせ先、Instagram連携は準備中です。

## GenSparkへの引き継ぎ文

このZIP内の既存Next.jsプロジェクトを土台に、放課後調査班の公式サイト制作を続けてください。現在のページ構成、レスポンシブ表示、フォント、スクロール演出を引き継いでください。`public/characters/` の正式キャラクター4体は画像をそのまま使い、再生成・描き直し・差し替えをしないでください。
