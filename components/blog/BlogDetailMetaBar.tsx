"use client";

import React from "react";
import LikeButton from "@/components/blog/LikeButton";
import BookmarkButton from "@/components/blog/BookmarkButton";
import { Clock, Eye, MessageSquare } from "lucide-react";

interface BlogDetailMetaBarProps {
  blogId: string;
  isLiked: boolean;
  likeCount: number;
  isBookmarked: boolean;
  readingTimeMinutes: number;
  viewCount: number;
  commentsCount: number;
  onLikeChange: (newIsLiked: boolean, newCount: number) => void;
  onBookmarkChange: (newIsBookmarked: boolean) => void;
}

export default function BlogDetailMetaBar({
  blogId,
  isLiked,
  likeCount,
  isBookmarked,
  readingTimeMinutes,
  viewCount,
  commentsCount,
  onLikeChange,
  onBookmarkChange,
}: BlogDetailMetaBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-border text-xs text-muted-foreground">
      <div className="flex items-center gap-2">
        <LikeButton
          blogId={blogId}
          isLiked={isLiked}
          likeCount={likeCount}
          onLikeChange={onLikeChange}
          size="sm"
        />
        <BookmarkButton
          blogId={blogId}
          isBookmarked={isBookmarked}
          onBookmarkChange={onBookmarkChange}
          size="sm"
        />
      </div>

      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1">
          <Clock className="size-3.5" />
          {readingTimeMinutes || 1} min read
        </span>
        <span className="flex items-center gap-1">
          <Eye className="size-3.5" />
          {viewCount || 0} views
        </span>
        <span className="flex items-center gap-1">
          <MessageSquare className="size-3.5" />
          {commentsCount} comments
        </span>
      </div>
    </div>
  );
}
