"use client";

import React from "react";
import Navbar from "@/components/layout/Navbar";
import BlogList from "@/components/blog/BlogList";

export default function HomeView() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Explore Articles</h1>
          <p className="text-muted-foreground text-sm">
            Discover the latest stories, insights, and expert tutorials.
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
