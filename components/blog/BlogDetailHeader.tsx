"use client";

import React from "react";
import Link from "next/link";
import { BlogResponseDTO } from "@/types/Blog/blog.type";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Edit3, Trash2, User } from "lucide-react";

interface BlogDetailHeaderProps {
  blog: BlogResponseDTO;
  isOwner: boolean;
  onDeleteClick: () => void;
}

export default function BlogDetailHeader({
  blog,
  isOwner,
  onDeleteClick,
}: BlogDetailHeaderProps) {
  const formattedDate = new Date(
    blog.publishedAt || blog.createdAt
  ).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div>
      <div className="flex items-center justify-between gap-2 mb-4">
        <Link href="/">
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground cursor-pointer -ml-2"
          >
            <ArrowLeft className="mr-1.5 h-4 w-4" />
            Back to articles
          </Button>
        </Link>

        {isOwner && (
          <div className="flex items-center gap-2">
            <Link href={`/author/blogs/edit/${blog.slug}`}>
              <Button
                variant="outline"
                size="sm"
                className="cursor-pointer gap-1.5 text-xs h-8"
              >
                <Edit3 className="size-3.5" />
                Edit Article
              </Button>
            </Link>
            <Button
              variant="outline"
              size="sm"
              onClick={onDeleteClick}
              className="cursor-pointer gap-1.5 text-xs h-8 text-destructive hover:bg-destructive/10 hover:border-destructive/40"
            >
              <Trash2 className="size-3.5" />
              Delete
            </Button>
          </div>
        )}
      </div>

      {blog.categories && blog.categories.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {blog.categories.map((cat) => (
            <span
              key={cat.id}
              className="inline-flex items-center rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
            >
              {cat.name}
            </span>
          ))}
        </div>
      )}

      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground mb-4">
        {blog.title}
      </h1>

      {blog.summary && (
        <p className="text-lg text-muted-foreground leading-relaxed mb-6 font-normal">
          {blog.summary}
        </p>
      )}

      <div className="flex items-center gap-3 py-2 text-xs text-muted-foreground">
        {blog.authorAvatar ? (
          <img
            src={blog.authorAvatar}
            alt={blog.authorName || "Author"}
            className="h-10 w-10 rounded-full object-cover border border-border"
          />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
            <User className="h-5 w-5" />
          </div>
        )}
        <div>
          <p className="font-semibold text-sm text-foreground">
            {blog.authorName || "Anonymous Author"}
          </p>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>{formattedDate}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
