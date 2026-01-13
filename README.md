# Vanilla JS Playground

学習用の Vanilla JavaScript + TypeScript プレイグラウンドです。

[![Deploy to GitHub Pages](https://github.com/hiroxtai/vanilla-js-playground/actions/workflows/deploy.yml/badge.svg)](https://github.com/hiroxtai/vanilla-js-playground/actions/workflows/deploy.yml)

## 🌐 デモ

[https://hiroxtai.github.io/vanilla-js-playground/](https://hiroxtai.github.io/vanilla-js-playground/)

## ✨ 技術スタック

- **[Vite](https://vitejs.dev/)** - 高速なビルドツール
- **[TypeScript](https://www.typescriptlang.org/)** - 型安全なJavaScript
- **[Tailwind CSS v4](https://tailwindcss.com/)** - ユーティリティファーストCSS
- **[Biome](https://biomejs.dev/)** - 高速なフォーマッタ・リンター
- **[Husky](https://typicode.github.io/husky/)** - Git hooks管理
- **[lint-staged](https://github.com/lint-staged/lint-staged)** - ステージファイルのlint

## 🚀 クイックスタート

### 必要条件

- Node.js 22以上
- pnpm 10以上

### セットアップ

```bash
# リポジトリをクローン
git clone https://github.com/hiroxtai/vanilla-js-playground.git
cd vanilla-js-playground

# 依存関係をインストール
pnpm install

# 開発サーバーを起動
pnpm dev
```

ブラウザで http://localhost:5173/vanilla-js-playground/ を開きます。

## 📜 npm スクリプト

| コマンド | 説明 |
|---------|------|
| `pnpm dev` | 開発サーバーを起動 |
| `pnpm build` | プロダクションビルド |
| `pnpm preview` | ビルド結果をプレビュー |
| `pnpm lint` | Biomeでリント実行 |
| `pnpm lint:fix` | リント + 自動修正 |
| `pnpm format` | コードフォーマット |
| `pnpm check` | lint + format + import整理 |
| `pnpm check:ci` | CI用チェック（修正なし） |

## 📁 プロジェクト構造

```
vanilla-js-playground/
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Pages デプロイ
├── .husky/
│   └── pre-commit          # コミット前フック
├── .vscode/
│   ├── extensions.json     # 推奨拡張機能
│   ├── launch.json         # デバッグ設定
│   └── settings.json       # ワークスペース設定
├── docs/                   # 詳細ドキュメント
├── public/
│   └── vite.svg
├── src/
│   ├── main.ts             # エントリーポイント
│   └── style.css           # グローバルスタイル
├── .editorconfig           # エディタ設定
├── .gitignore
├── biome.json              # Biome設定
├── index.html              # HTMLテンプレート
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json           # TypeScript設定
└── vite.config.ts          # Vite設定
```

## 📖 ドキュメント

詳細なドキュメントは [docs/](./docs/) フォルダを参照してください。

- [環境構築ガイド](./docs/setup.md)
- [プロジェクト構造](./docs/structure.md)
- [サンプル追加ガイド](./docs/adding-samples.md)
- [VSCode設定ガイド](./docs/vscode.md)

## 🔧 VSCode 推奨拡張機能

このプロジェクトを開くと、以下の拡張機能のインストールが推奨されます：

- [Biome](https://marketplace.visualstudio.com/items?itemName=biomejs.biome) - フォーマッタ・リンター
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss) - Tailwindクラス補完
- [EditorConfig](https://marketplace.visualstudio.com/items?itemName=EditorConfig.EditorConfig) - エディタ設定

## 📝 ライセンス

MIT
