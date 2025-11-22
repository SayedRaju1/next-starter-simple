import Image from "next/image";
import { QueryExample } from "@/components/query-example";
import { ZustandExample } from "@/components/zustand-example";
import { ShadcnExample } from "@/components/shadcn-example";
import { FormExample } from "@/components/form-example";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <Image
            className="mx-auto dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={120}
            height={24}
            priority
          />
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
            Next.js Starter Template
          </h1>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
            React Query + Zustand + React Hook Form Examples
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <ZustandExample />
          <QueryExample />
        </div>

        <div className="mt-8">
          <ShadcnExample />
        </div>

        <div className="mt-8">
          <FormExample />
        </div>
      </main>
    </div>
  );
}
