"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BlogList from "@/components/blog/BlogList";
import { Button } from "@/components/ui/button";

export default function BlogsView() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="sm" className="flex items-center gap-1 cursor-pointer">
                <ArrowLeft className="h-4 w-4" />
                <span>Home</span>
              </Button>
            </Link>
            <span className="text-lg font-bold">All Blogs</span>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-8 space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Explore All Articles</h1>
          <p className="text-muted-foreground text-sm">
            Browse through all published posts and topics.
          </p>
        </div>

        <BlogList />
      </main>

      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} BlogHub. All rights reserved.</p>
      </footer>
    </div>
  );
}
