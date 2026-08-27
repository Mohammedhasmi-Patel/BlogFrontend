"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Loader2, Bookmark, ArrowRight, LogIn } from "lucide-react";
import { bookmarkService } from "@/services/bookmark.service";
import { BookmarkBlogListingResponseDTO } from "@/types/Bookmark/bookmark.type";
import BookmarkCard from "@/components/bookmark/BookmarkCard";
import BookmarkCardSkeleton from "@/components/bookmark/BookmarkCardSkeleton";
import BlogPagination from "@/components/blog/BlogPagination";
import { appToast } from "@/lib/toast";
import { useAppSelector } from "@/redux/hooks";
import { Button } from "@/components/ui/button";

export default function BookmarkList() {
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const [bookmarks, setBookmarks] = useState<BookmarkBlogListingResponseDTO[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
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

  const fetchBookmarks = useCallback((page: number) => {
    if (!isAuthenticated) {
      setIsLoading(false);
      return;
    }

    let isMounted = true;
    setIsLoading(true);

    const requestParams = {
      pageNumber: page,
      pageSize,
    };

    bookmarkService
      .getAll(requestParams)
      .then((res) => {
        if (!isMounted) return;
        if (res.success && res.data) {
          setBookmarks(res.data.items || []);
          setPaginationInfo({
            totalCount: res.data.totalCount || 0,
            currentPage: res.data.currentPage || 1,
            pageSize: res.data.pageSize || pageSize,
            totalPages: res.data.totalPages || 1,
            hasPreviousPage: res.data.hasPreviousPage || false,
            hasNextPage: res.data.hasNextPage || false,
          });
        } else {
          setBookmarks([]);
        }
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        const error = err as Error;
        appToast.error(error.message || "Failed to load bookmarks.");
        setBookmarks([]);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [isAuthenticated, pageSize]);

  useEffect(() => {
    fetchBookmarks(currentPage);
  }, [fetchBookmarks, currentPage]);

  const handleBookmarkRemoved = useCallback((removedBlogId: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== removedBlogId));
    setPaginationInfo((prev) => ({
      ...prev,
      totalCount: Math.max(0, prev.totalCount - 1),
    }));
  }, []);

  const handlePageChange = useCallback((newPage: number) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-[360px] flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border p-8 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Bookmark className="h-7 w-7" />
        </div>
        <div className="space-y-1 max-w-sm">
          <h3 className="text-xl font-bold text-foreground">Sign in to view your bookmarks</h3>
          <p className="text-sm text-muted-foreground">
            Save interesting articles and access them anytime from any device.
          </p>
        </div>
        <Link href="/login">
          <Button className="flex items-center gap-2 cursor-pointer mt-2">
            <LogIn className="h-4 w-4" />
            <span>Sign In to Continue</span>
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {isLoading ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <BookmarkCardSkeleton key={index} />
          ))}
        </div>
      ) : bookmarks.length === 0 ? (
        <div className="flex min-h-[360px] flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border p-8 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <Bookmark className="h-7 w-7" />
          </div>
          <div className="space-y-1 max-w-sm">
            <h3 className="text-xl font-bold text-foreground">No bookmarks saved yet</h3>
            <p className="text-sm text-muted-foreground">
              You haven&apos;t added any articles to your reading list. Browse articles and bookmark the ones you love!
            </p>
          </div>
          <Link href="/blogs">
            <Button className="flex items-center gap-2 cursor-pointer mt-2">
              <span>Explore Articles</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {bookmarks.map((bookmark) => (
              <BookmarkCard
                key={bookmark.id}
                bookmark={bookmark}
                onRemove={handleBookmarkRemoved}
              />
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
  );
}
