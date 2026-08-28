"use client";

import  { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Eye, MessageSquare, User, Loader2 } from "lucide-react";
import { blogService } from "@/services/blog.service";
import { BlogResponseDTO, BlogCommentResponseDTO } from "@/types/Blog/blog.type";
import { Button } from "@/components/ui/button";
import { appToast } from "@/lib/toast";
import MarkdownRenderer from "@/components/blog/MarkdownRenderer";
import CommentForm from "@/components/comment/CommentForm";
import CommentList from "@/components/comment/CommentList";
import LikeButton from "@/components/blog/LikeButton";
import BookmarkButton from "@/components/blog/BookmarkButton";
import BlogDetailSkeleton from "@/components/blog/BlogDetailSkeleton";
import AuthorProfileCard from "@/components/author/AuthorProfileCard";
import { authorService } from "@/services/author.service";
import { AuthorPublicProfileResponseDTO } from "@/types/Author/author.type";

interface BlogDetailProps {
  slug: string;
}

export default function BlogDetail({ slug }: BlogDetailProps) {
  const [blog, setBlog] = useState<BlogResponseDTO | null>(null);
  const [authorProfile, setAuthorProfile] = useState<AuthorPublicProfileResponseDTO | null>(null);
  const [comments, setComments] = useState<BlogCommentResponseDTO[]>([]);
  const [likeCount, setLikeCount] = useState<number>(0);
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState(true);

  const loadBlog = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await blogService.getBySlug(slug);
      if (res.success && res.data) {
        setBlog(res.data);
        setComments(res.data.comments || []);
        setLikeCount(res.data.likeCount || 0);
        setIsLiked(res.data.isLiked ?? res.data.isLike ?? false);
        setIsBookmarked(res.data.isBookmarked ?? false);

        if (res.data.authorId) {
          authorService
            .getPublicProfile({ authorId: res.data.authorId })
            .then((authorRes) => {
              if (authorRes.success && authorRes.data) {
                setAuthorProfile(authorRes.data);
              }
            })
            .catch(() => {});
        }
      } else {
        appToast.error(res.message || "Failed to load blog.");
      }
    } catch (err: unknown) {
      const error = err as Error;
      appToast.error(error.message || "An error occurred loading the blog.");
    } finally {
      setIsLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    if (slug) {
      loadBlog();
    }
  }, [slug, loadBlog]);

  const handleLikeChange = (newIsLiked: boolean, newCount: number) => {
    setIsLiked(newIsLiked);
    setLikeCount(newCount);
  };

  const handleCommentAdded = (newComment: BlogCommentResponseDTO) => {
    setComments((prev) => [newComment, ...prev]);
  };

  const handleCommentUpdated = (commentId: string, newContent: string) => {
    setComments((prev) =>
      prev.map((c) => (c.id === commentId ? { ...c, content: newContent } : c))
    );
  };

  const handleCommentDeleted = (commentId: string) => {
    setComments((prev) => prev.filter((c) => c.id !== commentId));
  };

  if (isLoading) {
    return <BlogDetailSkeleton />;
  }

  if (!blog) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 text-center">
        <h2 className="text-xl font-bold">Article not found</h2>
        <p className="text-sm text-muted-foreground">
          The requested article could not be found or has been removed.
        </p>
        <Link href="/">
          <Button variant="outline" size="sm" className="cursor-pointer">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>
      </div>
    );
  }

  const formattedDate = new Date(blog.publishedAt || blog.createdAt).toLocaleDateString(
    "en-US",
    {
      month: "long",
      day: "numeric",
      year: "numeric",
    }
  );

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <div>
        <Link href="/">
          <Button variant="ghost" size="sm" className="mb-4 -ml-2 text-muted-foreground hover:text-foreground cursor-pointer">
            <ArrowLeft className="mr-1.5 h-4 w-4" />
            Back to articles
          </Button>
        </Link>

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

        <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-border text-xs text-muted-foreground">
          {blog.authorId ? (
            <Link
              href={`/authors/${blog.authorId}`}
              className="flex items-center gap-3 group hover:opacity-90 transition-opacity"
            >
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
                <p className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                  {blog.authorName || "Anonymous Author"}
                </p>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span>{formattedDate}</span>
                </div>
              </div>
            </Link>
          ) : (
            <div className="flex items-center gap-3">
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
          )}

          <div className="flex flex-wrap items-center gap-y-2 gap-x-3 text-xs">
            <LikeButton
              blogId={blog.id}
              isLiked={isLiked}
              likeCount={likeCount}
              onLikeChange={handleLikeChange}
              size="sm"
            />
            <BookmarkButton
              blogId={blog.id}
              isBookmarked={isBookmarked}
              onBookmarkChange={setIsBookmarked}
              size="sm"
            />
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {blog.readingTimeMinutes || 1} min read
            </span>
            <span className="flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" />
              {blog.viewCount || 0} views
            </span>
            <span className="flex items-center gap-1">
              <MessageSquare className="h-3.5 w-3.5" />
              {comments.length} comments
            </span>
          </div>
        </div>
      </div>

      {blog.coverImage && (
        <div className="overflow-hidden rounded-xl border border-border bg-muted">
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="w-full max-h-[480px] object-cover"
          />
        </div>
      )}

      <div className="py-2">
        <MarkdownRenderer content={blog.content} />
      </div>

      <div className="flex items-center justify-between py-4 border-y border-border">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-foreground">Enjoyed this article?</span>
          <LikeButton
            blogId={blog.id}
            isLiked={isLiked}
            likeCount={likeCount}
            onLikeChange={handleLikeChange}
            size="default"
          />
        </div>
        <BookmarkButton
          blogId={blog.id}
          isBookmarked={isBookmarked}
          onBookmarkChange={setIsBookmarked}
          size="default"
          showLabel
        />
      </div>

      {authorProfile && (
        <div className="pt-2">
          <AuthorProfileCard author={authorProfile} isCompact />
        </div>
      )}

      <div className="pt-4 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-primary" />
            Comments ({comments.length})
          </h2>
        </div>

        <CommentForm blogId={blog.id} onCommentSubmitted={handleCommentAdded} />

        <CommentList
          comments={comments}
          onCommentUpdated={handleCommentUpdated}
          onCommentDeleted={handleCommentDeleted}
        />
      </div>
    </article>
  );
}
