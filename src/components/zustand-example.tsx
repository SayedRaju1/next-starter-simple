'use client';

import { useExampleStore } from '@/lib/stores';

export function ZustandExample() {
  const { count, name, increment, decrement, setName, reset } =
    useExampleStore();

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
        Zustand Store Example
      </h2>
      <div className="space-y-4">
        <div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">Count:</p>
          <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            {count}
          </p>
        </div>
        <div>
          <p className="mb-2 text-sm text-zinc-600 dark:text-zinc-400">
            Name:
          </p>
          <p className="text-lg font-medium text-zinc-900 dark:text-zinc-50">
            {name || 'Not set'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={increment}
            className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Increment +
          </button>
          <button
            onClick={decrement}
            className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Decrement -
          </button>
          <button
            onClick={reset}
            className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-800"
          >
            Reset
          </button>
        </div>
        <div>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-zinc-500"
          />
        </div>
      </div>
    </div>
  );
}

