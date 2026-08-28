"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { authorService } from "@/services/author.service";
import { blogService } from "@/services/blog.service";
import { AuthorPublicProfileResponseDTO } from "@/types/Author/author.type";
import { BlogResponseDTO } from "@/types/Blog/blog.type";
import AuthorProfileCard from "@/components/author/AuthorProfileCard";
import BlogCard from "@/components/blog/BlogCard";
import BlogCardSkeleton from "@/components/blog/BlogCardSkeleton";
import BlogPagination from "@/components/blog/BlogPagination";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { appToast } from "@/lib/toast";

interface AuthorProfileViewProps {
  authorId: string;
}

export default function AuthorProfileView({ authorId }: AuthorProfileViewProps) {
  const [author, setAuthor] = useState<AuthorPublicProfileResponseDTO | null>(null);
  const [blogs, setBlogs] = useState<BlogResponseDTO[]>([]);
  const [isAuthorLoading, setIsAuthorLoading] = useState(true);
  const [isBlogsLoading, setIsBlogsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 9;

  const [paginationInfo, setPaginationInfo] = useState({
    totalCount: 0,
    currentPage: 1,
    pageSize: 9,
    totalPages: 1,
    hasPreviousPage: false,
    hasNextPage: false,
  });

  const loadAuthorProfile = useCallback(async () => {
    setIsAuthorLoading(true);
    try {
      const res = await authorService.getPublicProfile({ authorId });
      if (res.success && res.data) {
        setAuthor(res.data);
      } else {
        appToast.error(res.message || "Failed to load author profile.");
      }
    } catch (err: unknown) {
      const error = err as Error;
      appToast.error(error.message || "Error loading author profile.");
    } finally {
      setIsAuthorLoading(false);
    }
  }, [authorId]);

  const loadAuthorBlogs = useCallback(
    async (page: number) => {
      setIsBlogsLoading(true);
      try {
        const formData = {
          authorId,
          pageNumber: page,
          pageSize,
        };
        const res = await blogService.getAll(formData);
        if (res.success && res.data) {
          setBlogs(res.data.items || []);
          setPaginationInfo({
            totalCount: res.data.totalCount || 0,
            currentPage: res.data.currentPage || 1,
            pageSize: res.data.pageSize || pageSize,
            totalPages: res.data.totalPages || 1,
            hasPreviousPage: res.data.hasPreviousPage || false,
            hasNextPage: res.data.hasNextPage || false,
          });
        } else {
          setBlogs([]);
        }
      } catch (err: unknown) {
        const error = err as Error;
        appToast.error(error.message || "Error loading author articles.");
        setBlogs([]);
      } finally {
        setIsBlogsLoading(false);
      }
    },
    [authorId, pageSize]
  );

  useEffect(() => {
    if (authorId) {
      loadAuthorProfile();
    }
  }, [authorId, loadAuthorProfile]);

  useEffect(() => {
    if (authorId) {
      loadAuthorBlogs(currentPage);
    }
  }, [authorId, currentPage, loadAuthorBlogs]);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <div>
        <Link href="/blogs">
          <Button
            variant="ghost"
            size="sm"
            className="mb-4 -ml-2 text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <ArrowLeft className="mr-1.5 h-4 w-4" />
            Back to articles
          </Button>
        </Link>

        {isAuthorLoading ? (
          <div className="rounded-2xl border border-border bg-card p-8 space-y-4">
            <div className="flex items-center gap-6">
              <Skeleton className="h-24 w-24 rounded-full" />
              <div className="space-y-3 flex-1">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-4 w-full max-w-md" />
                <Skeleton className="h-4 w-32" />
              </div>
            </div>
          </div>
        ) : author ? (
          <AuthorProfileCard author={author} />
        ) : (
          <div className="rounded-2xl border border-border bg-card p-8 text-center">
            <h2 className="text-xl font-bold">Author Not Found</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Could not find author profile details.
            </p>
          </div>
        )}
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <h2 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            Articles by {author?.fullName || "Author"}
          </h2>
          <span className="text-sm text-muted-foreground font-medium">
            {paginationInfo.totalCount} {paginationInfo.totalCount === 1 ? "article" : "articles"}
          </span>
        </div>

        {isBlogsLoading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <BlogCardSkeleton key={index} />
            ))}
          </div>
        ) : blogs.length === 0 ? (
          <div className="flex min-h-[260px] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border p-8 text-center">
            <BookOpen className="h-8 w-8 text-muted-foreground" />
            <h3 className="text-lg font-semibold text-foreground">No articles published yet</h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              This author hasn&apos;t published any public articles yet. Check back soon!
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {blogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>

            <BlogPagination
              currentPage={paginationInfo.currentPage}
              totalPages={paginationInfo.totalPages}
              hasPreviousPage={paginationInfo.hasPreviousPage}
              hasNextPage={paginationInfo.hasNextPage}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>
    </div>
  );
}
