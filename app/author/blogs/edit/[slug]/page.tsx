import React from "react";
import EditBlogForm from "@/components/blog/EditBlogForm";
import Navbar from "@/components/layout/Navbar";

interface EditBlogPageProps {
  params: Promise<{ slug: string }>;
}

export default async function EditBlogPage({ params }: EditBlogPageProps) {
  const { slug } = await params;
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <main className="flex-1">
        <EditBlogForm slug={slug} />
      </main>
    </div>
  );
}
