# プロジェクト構造

このドキュメントでは、プロジェクトのディレクトリ構造と各ファイルの役割を説明します。

## ディレクトリ構造

```
vanilla-js-playground/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages デプロイワークフロー
├── .husky/
│   ├── _/                      # Husky内部ファイル
│   └── pre-commit              # コミット前に実行されるスクリプト
├── .vscode/
│   ├── extensions.json         # 推奨VSCode拡張機能
│   ├── launch.json             # デバッグ設定
│   └── settings.json           # ワークスペース設定
├── docs/
│   ├── setup.md                # 環境構築ガイド
│   ├── structure.md            # このファイル
│   ├── adding-samples.md       # サンプル追加ガイド
│   └── vscode.md               # VSCode設定ガイド
├── public/
│   └── vite.svg                # 静的ファイル（そのままコピー）
├── src/
│   ├── main.ts                 # アプリケーションエントリーポイント
│   └── style.css               # グローバルスタイル（Tailwind CSS）
├── .editorconfig               # エディタ共通設定
├── .gitignore                  # Git除外設定
├── biome.json                  # Biome設定（lint/format）
├── index.html                  # HTMLエントリーポイント
├── package.json                # パッケージ設定・スクリプト
├── pnpm-lock.yaml              # pnpmロックファイル
├── tsconfig.json               # TypeScript設定
├── vite.config.ts              # Vite設定
└── README.md                   # プロジェクト概要
```

## 主要ファイルの説明

### エントリーポイント

#### `index.html`

ViteのエントリーポイントとなるHTMLファイルです。

```html
<!doctype html>
<html lang="ja">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Vanilla JS Playground</title>
  </head>
  <body class="min-h-screen bg-gray-100 dark:bg-gray-900">
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
```

#### `src/main.ts`

アプリケーションのメインエントリーポイントです。

- スタイルシートのインポート
- DOM操作とイベントリスナーの設定
- カウンター等のサンプル実装

#### `src/style.css`

Tailwind CSSをインポートするスタイルシートです。

```css
@import "tailwindcss";

/* カスタムスタイルをここに追加 */
```

### 設定ファイル

#### `vite.config.ts`

Viteの設定ファイルです。

```typescript
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [tailwindcss()],
  base: '/vanilla-js-playground/',
});
```

- `plugins`: Tailwind CSS Viteプラグイン
- `base`: GitHub Pages用のベースパス

#### `tsconfig.json`

TypeScriptコンパイラの設定です。

- `strict: true`: 厳密な型チェック
- `target: ES2022`: 出力するJavaScriptバージョン
- `moduleResolution: bundler`: Vite用のモジュール解決

#### `biome.json`

Biome（リンター・フォーマッター）の設定です。

- インデント: スペース2
- 行幅: 100文字
- クォート: シングルクォート
- セミコロン: あり

### CI/CD

#### `.github/workflows/deploy.yml`

GitHub Actionsによる自動デプロイ設定です。

1. `main`ブランチへのpushで発火
2. pnpm + Node.js 22環境でビルド
3. Biomeによるリントチェック
4. Viteビルド
5. GitHub Pagesへデプロイ

### Git Hooks

#### `.husky/pre-commit`

コミット前に実行されるスクリプトです。

```bash
pnpm lint-staged
```

`lint-staged`は`package.json`の設定に従い、ステージされたファイルに対してBiomeを実行します。
