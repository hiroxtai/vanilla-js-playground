import './style.css';
import viteLogo from '/vite.svg';
import { setupCounter } from './counter.ts';
import typescriptLogo from './typescript.svg';

const app = document.querySelector<HTMLDivElement>('#app');
if (app) {
  app.innerHTML = `
    <div class="flex flex-col items-center justify-center min-h-screen p-8">
      <div class="flex gap-8 mb-8">
        <a href="https://vite.dev" target="_blank" class="transition-[filter] duration-300 hover:drop-shadow-[0_0_2em_#646cffaa]">
          <img src="${viteLogo}" class="h-24 p-6" alt="Vite logo" />
        </a>
        <a href="https://www.typescriptlang.org/" target="_blank" class="transition-[filter] duration-300 hover:drop-shadow-[0_0_2em_#3178c6aa]">
          <img src="${typescriptLogo}" class="h-24 p-6" alt="TypeScript logo" />
        </a>
      </div>
      <h1 class="text-5xl font-bold text-gray-800 dark:text-white mb-8">Vite + TypeScript</h1>
      <div class="p-8">
        <button id="counter" type="button" class="rounded-lg border border-transparent px-5 py-4 text-base font-medium bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white cursor-pointer transition-colors hover:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/50"></button>
      </div>
      <p class="text-gray-500 dark:text-gray-400">
        Click on the Vite and TypeScript logos to learn more
      </p>
    </div>
  `;

  const counter = document.querySelector<HTMLButtonElement>('#counter');
  if (counter) {
    setupCounter(counter);
  }
}
