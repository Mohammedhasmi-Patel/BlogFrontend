"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Loader2, BookOpen } from "lucide-react";
import { blogService } from "@/services/blog.service";
import { BlogResponseDTO, GetBlogsRequestDTO } from "@/types/Blog/blog.type";
import BlogCard from "@/components/blog/BlogCard";
import BlogCardSkeleton from "@/components/blog/BlogCardSkeleton";
import BlogFilters from "@/components/blog/BlogFilters";
import BlogPagination from "@/components/blog/BlogPagination";
import { appToast } from "@/lib/toast";

export default function BlogList() {
  const [blogs, setBlogs] = useState<BlogResponseDTO[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState<GetBlogsRequestDTO>({
    pageNumber: 1,
    pageSize: 9,
    search: "",
    sortBy: "createdAt",
    sortOrder: "desc",
  });
  const [paginationInfo, setPaginationInfo] = useState({
    totalCount: 0,
    currentPage: 1,
    pageSize: 9,
    totalPages: 1,
    hasPreviousPage: false,
    hasNextPage: false,
  });

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    blogService
      .getAll(filters)
      .then((res) => {
        if (!isMounted) return;
        if (res.success && res.data) {
          setBlogs(res.data.items || []);
          setPaginationInfo({
            totalCount: res.data.totalCount || 0,
            currentPage: res.data.currentPage || 1,
            pageSize: res.data.pageSize || 9,
            totalPages: res.data.totalPages || 1,
            hasPreviousPage: res.data.hasPreviousPage || false,
            hasNextPage: res.data.hasNextPage || false,
          });
        } else {
          setBlogs([]);
        }
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        const error = err as Error;
        appToast.error(error.message || "Failed to load blogs.");
        setBlogs([]);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [
    filters.pageNumber,
    filters.pageSize,
    filters.search,
    filters.sortBy,
    filters.sortOrder,
  ]);

  const handleSearchChange = useCallback((search: string) => {
    setFilters((prev) =>
      prev.search === search ? prev : { ...prev, search, pageNumber: 1 }
    );
  }, []);

  const handleSortChange = useCallback((sortBy: string, sortOrder: string) => {
    setFilters((prev) =>
      prev.sortBy === sortBy && prev.sortOrder === sortOrder
        ? prev
        : { ...prev, sortBy, sortOrder, pageNumber: 1 }
    );
  }, []);

  const handlePageChange = useCallback((newPage: number) => {
    setFilters((prev) => ({ ...prev, pageNumber: newPage }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="space-y-6">
      <BlogFilters
        search={filters.search || ""}
        sortBy={filters.sortBy || "createdAt"}
        sortOrder={filters.sortOrder || "desc"}
        onSearchChange={handleSearchChange}
        onSortChange={handleSortChange}
      />

      {isLoading ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <BlogCardSkeleton key={index} />
          ))}
        </div>
      ) : blogs.length === 0 ? (
        <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border p-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
            <BookOpen className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">No blogs found</h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            {filters.search
              ? "No blogs match your search criteria. Try a different search keyword."
              : "No blogs have been published yet."}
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
  );
}
