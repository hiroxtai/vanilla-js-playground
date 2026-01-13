# VSCode 設定ガイド

このドキュメントでは、VSCodeでの開発環境設定について説明します。

## 推奨拡張機能

プロジェクトを開くと、以下の拡張機能のインストールが推奨されます。

### 必須

| 拡張機能 | ID | 説明 |
|---------|-----|------|
| Biome | `biomejs.biome` | フォーマッタ・リンター |
| Tailwind CSS IntelliSense | `bradlc.vscode-tailwindcss` | クラス名の補完・プレビュー |
| EditorConfig | `editorconfig.editorconfig` | エディタ設定の統一 |

### インストール方法

1. VSCodeでプロジェクトを開く
2. 右下に表示される「推奨拡張機能をインストール」をクリック

または、コマンドパレット（`Cmd+Shift+P`）で「Extensions: Show Recommended Extensions」を実行。

## ワークスペース設定

`.vscode/settings.json`で以下が設定されています：

### フォーマット設定

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "biomejs.biome",
  "editor.codeActionsOnSave": {
    "source.organizeImports.biome": "explicit",
    "quickfix.biome": "explicit"
  }
}
```

- **保存時に自動フォーマット**: 有効
- **デフォルトフォーマッタ**: Biome
- **保存時にインポート整理**: 有効

### Tailwind CSS IntelliSense

```json
{
  "tailwindCSS.includeLanguages": {
    "typescript": "javascript"
  },
  "editor.quickSuggestions": {
    "strings": "on"
  },
  "files.associations": {
    "*.css": "tailwindcss"
  }
}
```

- TypeScriptファイル内でもクラス補完が有効
- 文字列内での補完が有効
- CSSファイルをTailwind CSSとして認識

## デバッグ設定

`.vscode/launch.json`でブラウザデバッグが設定されています。

### 使用方法

1. ターミナルで`pnpm dev`を実行して開発サーバーを起動
2. VSCodeのサイドバーで「実行とデバッグ」（`Cmd+Shift+D`）を選択
3. 「Launch Chrome (Vite)」を選択してF5キーを押す

### 設定内容

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Launch Chrome (Vite)",
      "type": "chrome",
      "request": "launch",
      "url": "http://localhost:5173",
      "webRoot": "${workspaceFolder}",
      "sourceMaps": true
    }
  ]
}
```

- Chromeで`localhost:5173`を開く
- ソースマップが有効（TypeScriptソースでデバッグ可能）

## キーボードショートカット

| 操作 | ショートカット |
|------|---------------|
| フォーマット | `Shift+Option+F` |
| 保存（自動フォーマット） | `Cmd+S` |
| 問題パネルを開く | `Cmd+Shift+M` |
| ターミナルを開く | `Ctrl+`` ` |
| コマンドパレット | `Cmd+Shift+P` |
| ファイル検索 | `Cmd+P` |
| シンボル検索 | `Cmd+Shift+O` |

## Biomeの使い方

### コマンドパレットから実行

1. `Cmd+Shift+P`でコマンドパレットを開く
2. 「Biome」と入力
3. 以下のコマンドが利用可能：
   - `Biome: Format Document` - ドキュメントをフォーマット
   - `Biome: Organize Imports` - インポートを整理

### ターミナルから実行

```bash
# リント実行
pnpm lint

# リント + 自動修正
pnpm lint:fix

# フォーマット
pnpm format

# すべてのチェック + 修正
pnpm check
```

## Tailwind CSS IntelliSense の機能

### クラス名の補完

HTMLやTypeScript内でTailwindクラスを入力すると、候補が表示されます。

```html
<div class="bg-">
           ↑ ここで補完候補が表示
```

### ホバープレビュー

クラス名にカーソルを合わせると、生成されるCSSがプレビューされます。

### カラープレビュー

色に関するクラス（`bg-blue-500`など）では、色のプレビューが表示されます。

## トラブルシューティング

### Biomeが動作しない

1. 拡張機能がインストールされているか確認
2. 右下のステータスバーで「Biome」が表示されているか確認
3. 表示されていない場合、コマンドパレットで「Biome: Restart LSP Server」を実行

### Tailwind CSSの補完が効かない

1. 開発サーバーが起動しているか確認（`pnpm dev`）
2. `src/style.css`に`@import "tailwindcss"`があるか確認
3. コマンドパレットで「Tailwind CSS: Show Output」でログを確認

### フォーマットが効かない

1. `settings.json`で`editor.defaultFormatter`が`biomejs.biome`になっているか確認
2. ファイル右下のフォーマッタ表示をクリックして確認
3. 異なるフォーマッタが設定されている場合、「Biome」を選択
