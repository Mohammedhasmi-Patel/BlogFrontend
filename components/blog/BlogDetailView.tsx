"use client";

import Navbar from "@/components/layout/Navbar";
import BlogDetail from "@/components/blog/BlogDetail";

interface BlogDetailViewProps {
  slug: string;
}

export default function BlogDetailView({ slug }: BlogDetailViewProps) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
        <BlogDetail slug={slug} />
      </main>

      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} BlogHub. All rights reserved.</p>
      </footer>
    </div>
  );
}
