"use client";

import { useQuery } from "@tanstack/react-query";
import { postsApi } from "@/lib/api/posts";

export function QueryExample() {
  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["posts"],
    queryFn: () => postsApi.getPosts(5),
  });

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          React Query Example
        </h2>
        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="rounded-full border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-800"
        >
          {isFetching ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {isLoading && (
        <div className="py-8 text-center text-zinc-600 dark:text-zinc-400">
          Loading posts...
        </div>
      )}

      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-red-800 dark:bg-red-900/20 dark:text-red-400">
          Error: {error instanceof Error ? error.message : "Failed to fetch"}
        </div>
      )}

      {data && (
        <div className="space-y-3">
          {data.map((post) => (
            <div
              key={post.id}
              className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-800/50"
            >
              <h3 className="mb-2 font-semibold text-zinc-900 dark:text-zinc-50">
                {post.title}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {post.body.substring(0, 100)}...
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
