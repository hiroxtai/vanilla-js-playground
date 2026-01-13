# サンプル追加ガイド

このドキュメントでは、新しいサンプルを追加する方法を説明します。

## 現在の構成

現在、すべてのサンプルは`src/main.ts`内に実装されています。将来的にマルチページ構成に移行する予定です。

## シンプルなサンプルの追加方法

### 1. HTMLテンプレートにカードを追加

`src/main.ts`の`render()`関数内で、サンプル一覧グリッドに新しいカードを追加します。

```typescript
<!-- Sample List -->
<section class="mb-12">
  <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
    <!-- 既存のカウンターカード -->
    
    <!-- 新しいサンプルカード -->
    <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
      <h3 class="text-xl font-medium text-gray-800 dark:text-white mb-3">
        サンプル名
      </h3>
      <p class="text-gray-600 dark:text-gray-400 mb-4 text-sm">
        サンプルの説明文
      </p>
      <!-- サンプルのUI -->
    </div>
  </div>
</section>
```

### 2. イベントリスナーを追加

`attachEventListeners()`関数内で、新しいサンプルのイベントリスナーを設定します。

```typescript
function attachEventListeners(): void {
  // 既存のカウンターのリスナー
  
  // 新しいサンプルのリスナー
  const myButton = document.querySelector<HTMLButtonElement>('#my-button');
  myButton?.addEventListener('click', () => {
    // 処理
  });
}
```

## マルチページ構成（将来的な拡張）

サンプルが増えてきたら、各サンプルを別ページに分割することを検討してください。

### ディレクトリ構造（案）

```
vanilla-js-playground/
├── index.html                  # トップページ（サンプル一覧）
├── pages/
│   ├── counter/
│   │   ├── index.html          # カウンターページ
│   │   └── main.ts
│   ├── todo/
│   │   ├── index.html          # ToDoリストページ
│   │   └── main.ts
│   └── timer/
│       ├── index.html          # タイマーページ
│       └── main.ts
└── src/
    ├── shared/                 # 共有コード
    │   └── utils.ts
    └── style.css               # グローバルスタイル
```

### vite.config.ts の設定

マルチページ対応には`build.rollupOptions.input`を設定します。

```typescript
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [tailwindcss()],
  base: '/vanilla-js-playground/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        counter: resolve(__dirname, 'pages/counter/index.html'),
        todo: resolve(__dirname, 'pages/todo/index.html'),
        timer: resolve(__dirname, 'pages/timer/index.html'),
      },
    },
  },
});
```

## サンプルのアイデア

以下は追加可能なサンプルのアイデアです：

| サンプル | 学習内容 |
|---------|---------|
| ToDoリスト | 配列操作、localStorage |
| タイマー | setInterval、Date API |
| モーダル | DOM操作、イベント伝播 |
| タブUI | 状態管理、CSS切り替え |
| フォームバリデーション | 入力検証、正規表現 |
| Fetch API | 非同期処理、API呼び出し |
| ドラッグ&ドロップ | Drag API |
| キャンバス描画 | Canvas API |
| 音声再生 | Audio API |
| ダークモード切替 | CSS変数、localStorage |

## コーディング規約

### TypeScript

- 明示的な型定義を使用する
- `any`型は避ける
- nullチェックを適切に行う

```typescript
// ✅ 良い例
const element = document.querySelector<HTMLButtonElement>('#btn');
if (element) {
  element.addEventListener('click', handleClick);
}

// ❌ 悪い例
const element = document.querySelector('#btn')!;
element.addEventListener('click', handleClick);
```

### Tailwind CSS

- レスポンシブプレフィックスを活用（`md:`, `lg:`）
- ダークモード対応（`dark:`プレフィックス）
- フォーカス状態のスタイルを忘れずに

```html
<button class="
  px-4 py-2 
  bg-blue-500 hover:bg-blue-600 
  dark:bg-blue-600 dark:hover:bg-blue-700
  focus:outline-none focus:ring-2 focus:ring-blue-400
">
  ボタン
</button>
```
