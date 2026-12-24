import type { Metadata } from "next";
import { pageMetadata } from "@/metadata";

export const metadata: Metadata = pageMetadata("مقالات | بلک جک", "/blog/");

export default function Blog() {
  return (
    <main className="flex min-h-svh items-center justify-center px-6">
      <h1 className="text-4xl font-bold md:text-5xl">به زودی</h1>
    </main>
  );
}
