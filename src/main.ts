import './style.css';

// Counter state
let count = 0;

// Get app element with type assertion after null check
function getAppElement(): HTMLDivElement {
  const app = document.querySelector<HTMLDivElement>('#app');
  if (!app) {
    throw new Error('App element not found');
  }
  return app;
}

const app = getAppElement();

// Render the application
function render(): void {
  app.innerHTML = `
    <div class="container mx-auto px-4 py-8 max-w-4xl">
      <!-- Header -->
      <header class="text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-800 dark:text-white mb-4">
          Vanilla JS Playground
        </h1>
        <p class="text-lg text-gray-600 dark:text-gray-300">
          学習用のVanilla JavaScript + TypeScript プレイグラウンド
        </p>
      </header>

      <!-- Sample List -->
      <section class="mb-12">
        <h2 class="text-2xl font-semibold text-gray-700 dark:text-gray-200 mb-6">
          サンプル一覧
        </h2>
        <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <!-- Counter Card -->
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <h3 class="text-xl font-medium text-gray-800 dark:text-white mb-3">
              カウンター
            </h3>
            <p class="text-gray-600 dark:text-gray-400 mb-4 text-sm">
              シンプルなカウンターアプリ。状態管理とDOMの更新を学びます。
            </p>
            <div class="flex items-center justify-center gap-4 mb-4">
              <button
                id="decrement"
                class="w-12 h-12 rounded-full bg-red-500 hover:bg-red-600 text-white text-2xl font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
              >
                −
              </button>
              <span
                id="count"
                class="text-4xl font-bold text-gray-800 dark:text-white min-w-[80px] text-center"
              >
                ${count}
              </span>
              <button
                id="increment"
                class="w-12 h-12 rounded-full bg-green-500 hover:bg-green-600 text-white text-2xl font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
              >
                +
              </button>
            </div>
            <button
              id="reset"
              class="w-full py-2 px-4 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg transition-colors text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
            >
              リセット
            </button>
          </div>

          <!-- Placeholder for future samples -->
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 opacity-50">
            <h3 class="text-xl font-medium text-gray-800 dark:text-white mb-3">
              Coming Soon...
            </h3>
            <p class="text-gray-600 dark:text-gray-400 text-sm">
              新しいサンプルが追加される予定です。
            </p>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="text-center text-gray-500 dark:text-gray-400 text-sm">
        <p>
          Built with
          <a href="https://vitejs.dev" class="text-blue-500 hover:underline" target="_blank" rel="noopener">Vite</a>,
          <a href="https://www.typescriptlang.org" class="text-blue-500 hover:underline" target="_blank" rel="noopener">TypeScript</a>,
          <a href="https://tailwindcss.com" class="text-blue-500 hover:underline" target="_blank" rel="noopener">Tailwind CSS</a>
        </p>
      </footer>
    </div>
  `;

  // Attach event listeners after render
  attachEventListeners();
}

// Event listeners
function attachEventListeners(): void {
  const incrementBtn = document.querySelector<HTMLButtonElement>('#increment');
  const decrementBtn = document.querySelector<HTMLButtonElement>('#decrement');
  const resetBtn = document.querySelector<HTMLButtonElement>('#reset');

  incrementBtn?.addEventListener('click', () => {
    count++;
    updateCountDisplay();
  });

  decrementBtn?.addEventListener('click', () => {
    count--;
    updateCountDisplay();
  });

  resetBtn?.addEventListener('click', () => {
    count = 0;
    updateCountDisplay();
  });
}

// Update only the count display (without full re-render)
function updateCountDisplay(): void {
  const countElement = document.querySelector<HTMLSpanElement>('#count');
  if (countElement) {
    countElement.textContent = String(count);
  }
}

// Initialize the application
render();
console.log('Vanilla JS Playground initialized');
