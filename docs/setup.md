# 環境構築ガイド

このドキュメントでは、Vanilla JS Playground の開発環境を構築する手順を説明します。

## 必要条件

| ツール | バージョン | 確認コマンド |
|--------|-----------|-------------|
| Node.js | 22以上 | `node -v` |
| pnpm | 10以上 | `pnpm -v` |
| Git | 最新推奨 | `git --version` |

### Node.js のインストール

[Node.js公式サイト](https://nodejs.org/) または [Volta](https://volta.sh/) を使用してインストールしてください。

```bash
# Voltaを使用する場合
volta install node@22
```

### pnpm のインストール

```bash
# npmでグローバルインストール
npm install -g pnpm

# または corepack を使用
corepack enable
corepack prepare pnpm@latest --activate
```

## セットアップ手順

### 1. リポジトリをクローン

```bash
git clone https://github.com/hiroxtai/vanilla-js-playground.git
cd vanilla-js-playground
```

### 2. 依存関係をインストール

```bash
pnpm install
```

このコマンドで以下が自動実行されます：
- パッケージのインストール
- Huskyのセットアップ（`prepare`スクリプト）

### 3. 開発サーバーを起動

```bash
pnpm dev
```

ブラウザで http://localhost:5173/vanilla-js-playground/ を開きます。

## 使用技術の詳細

### Vite

高速なビルドツールです。開発時はESモジュールをそのまま提供し、本番ビルドではRollupでバンドルします。

- **設定ファイル**: `vite.config.ts`
- **公式サイト**: https://vitejs.dev/

### TypeScript

JavaScriptに型システムを追加した言語です。

- **設定ファイル**: `tsconfig.json`
- **公式サイト**: https://www.typescriptlang.org/

### Tailwind CSS v4

ユーティリティファーストのCSSフレームワークです。v4ではViteプラグインを使用します。

- **インポート**: `src/style.css` で `@import "tailwindcss"`
- **公式サイト**: https://tailwindcss.com/

### Biome

ESLint + Prettierの代替となる高速なツールチェーンです。

- **設定ファイル**: `biome.json`
- **公式サイト**: https://biomejs.dev/

### Husky + lint-staged

Gitコミット時に自動でlint/formatを実行します。

- **フックファイル**: `.husky/pre-commit`
- **設定**: `package.json` の `lint-staged` セクション

## トラブルシューティング

### `pnpm install` でエラーが出る

Node.jsのバージョンが古い可能性があります。

```bash
node -v  # 22以上であることを確認
```

### ポート5173が使用中

他のプロセスがポートを使用している場合：

```bash
# macOS/Linux
lsof -i :5173
kill -9 <PID>
```

または別のポートで起動：

```bash
pnpm dev -- --port 3000
```

### Biomeのエラー

設定ファイルのバージョンが古い場合：

```bash
pnpm biome migrate --write
```
