"use client";

import Navbar from "@/components/layout/Navbar";
import BookmarkList from "@/components/bookmark/BookmarkList";
import { Bookmark } from "lucide-react";

export default function BookmarksView() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-1">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <Bookmark className="h-5 w-5 fill-amber-500" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Saved Bookmarks</h1>
          </div>
          <p className="text-muted-foreground text-sm pl-11">
            Access and read the articles you have saved for later.
          </p>
        </div>

        <BookmarkList />
      </main>

      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} BlogHub. All rights reserved.</p>
      </footer>
    </div>
  );
}
