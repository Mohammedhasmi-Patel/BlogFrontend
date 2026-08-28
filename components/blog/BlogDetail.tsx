"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MessageSquare } from "lucide-react";
import { useAppSelector } from "@/redux/hooks";
import { blogService } from "@/services/blog.service";
import { authorService } from "@/services/author.service";
import { BlogResponseDTO, BlogCommentResponseDTO } from "@/types/Blog/blog.type";
import { AuthorPublicProfileResponseDTO } from "@/types/Author/author.type";
import { Button } from "@/components/ui/button";
import { toast } from "@/lib/toast";
import MarkdownRenderer from "@/components/blog/MarkdownRenderer";
import CommentForm from "@/components/comment/CommentForm";
import CommentList from "@/components/comment/CommentList";
import LikeButton from "@/components/blog/LikeButton";
import BookmarkButton from "@/components/blog/BookmarkButton";
import BlogDetailSkeleton from "@/components/blog/BlogDetailSkeleton";
import AuthorProfileCard from "@/components/author/AuthorProfileCard";
import BlogDetailHeader from "@/components/blog/BlogDetailHeader";
import BlogDetailMetaBar from "@/components/blog/BlogDetailMetaBar";
import BlogDeleteDialog from "@/components/blog/BlogDeleteDialog";

interface BlogDetailProps {
  slug: string;
}

export default function BlogDetail({ slug }: BlogDetailProps) {
  const router = useRouter();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const [blog, setBlog] = useState<BlogResponseDTO | null>(null);
  const [authorProfile, setAuthorProfile] = useState<AuthorPublicProfileResponseDTO | null>(null);
  const [comments, setComments] = useState<BlogCommentResponseDTO[]>([]);
  const [likeCount, setLikeCount] = useState<number>(0);
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const isOwner = Boolean(isAuthenticated && user?.id && blog?.authorId && user.id === blog.authorId);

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
          authorService.getPublicProfile({ authorId: res.data.authorId })
            .then((authorRes) => {
              if (authorRes.success && authorRes.data) setAuthorProfile(authorRes.data);
            })
            .catch(() => {});
        }
      } else {
        toast.error(res.message || "Failed to load blog.");
      }
    } catch (err: unknown) {
      const error = err as Error;
      toast.error(error.message || "An error occurred loading the blog.");
    } finally {
      setIsLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    if (slug) loadBlog();
  }, [slug, loadBlog]);

  const handleDeleteBlog = async () => {
    if (!blog) return;
    try {
      setIsDeleting(true);
      const res = await blogService.delete(blog.id);
      if (res.success) {
        toast.success(res.message || "Blog deleted successfully.");
        setIsDeleteDialogOpen(false);
        router.push("/blogs");
      }
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string };
      toast.error(err.response?.data?.message || "Failed to delete article.");
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) return <BlogDetailSkeleton />;

  if (!blog) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 text-center">
        <h2 className="text-xl font-bold">Article not found</h2>
        <p className="text-sm text-muted-foreground">The requested article could not be found.</p>
        <Link href="/"><Button variant="outline" size="sm" className="cursor-pointer"><ArrowLeft className="mr-2 size-4" />Back to Home</Button></Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <BlogDetailHeader blog={blog} isOwner={isOwner} onDeleteClick={() => setIsDeleteDialogOpen(true)} />

      <BlogDetailMetaBar
        blogId={blog.id}
        isLiked={isLiked}
        likeCount={likeCount}
        isBookmarked={isBookmarked}
        readingTimeMinutes={blog.readingTimeMinutes}
        viewCount={blog.viewCount}
        commentsCount={comments.length}
        onLikeChange={(liked, count) => { setIsLiked(liked); setLikeCount(count); }}
        onBookmarkChange={setIsBookmarked}
      />

      {blog.coverImage && (
        <div className="overflow-hidden rounded-xl border border-border bg-muted">
          <img src={blog.coverImage} alt={blog.title} className="w-full max-h-[480px] object-cover" />
        </div>
      )}

      <div className="py-2">
        <MarkdownRenderer content={blog.content} />
      </div>

      <div className="flex items-center justify-between py-4 border-y border-border">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-foreground">Enjoyed this article?</span>
          <LikeButton blogId={blog.id} isLiked={isLiked} likeCount={likeCount} onLikeChange={(liked, count) => { setIsLiked(liked); setLikeCount(count); }} size="default" />
        </div>
        <BookmarkButton blogId={blog.id} isBookmarked={isBookmarked} onBookmarkChange={setIsBookmarked} size="default" showLabel />
      </div>

      {authorProfile && <div className="pt-2"><AuthorProfileCard author={authorProfile} isCompact /></div>}

      <div className="pt-4 space-y-6">
        <h2 className="text-xl font-bold flex items-center gap-2"><MessageSquare className="size-5 text-primary" />Comments ({comments.length})</h2>
        <CommentForm blogId={blog.id} onCommentSubmitted={(c) => setComments((prev) => [c, ...prev])} />
        <CommentList comments={comments} onCommentUpdated={(id, c) => setComments((prev) => prev.map((item) => (item.id === id ? { ...item, content: c } : item)))} onCommentDeleted={(id) => setComments((prev) => prev.filter((item) => item.id !== id))} />
      </div>

      <BlogDeleteDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen} blogTitle={blog.title} onConfirm={handleDeleteBlog} isDeleting={isDeleting} />
    </article>
  );
}
