"use client";

import { useState, useEffect } from "react";
import { Bookmark, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/redux/hooks";
import { bookmarkService } from "@/services/bookmark.service";
import { appToast } from "@/lib/toast";
import { AxiosError } from "axios";
import { ApiResponse } from "@/types/Common/api.type";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

interface BookmarkButtonProps {
  blogId: string;
  initialIsBookmarked?: boolean;
  isBookmarked?: boolean;
  onBookmarkChange?: (isBookmarked: boolean) => void;
  className?: string;
  size?: "default" | "sm" | "lg" | "icon";
  variant?: "outline" | "ghost" | "secondary" | "default";
  showLabel?: boolean;
}

export default function BookmarkButton({
  blogId,
  initialIsBookmarked = false,
  isBookmarked: controlledIsBookmarked,
  onBookmarkChange,
  className,
  size = "sm",
  variant = "outline",
  showLabel = false,
}: BookmarkButtonProps) {
  const router = useRouter();
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  const [isBookmarked, setIsBookmarked] = useState<boolean>(
    controlledIsBookmarked !== undefined ? controlledIsBookmarked : initialIsBookmarked
  );
  const [isPending, setIsPending] = useState<boolean>(false);

  useEffect(() => {
    if (controlledIsBookmarked !== undefined) {
      setIsBookmarked(controlledIsBookmarked);
    }
  }, [controlledIsBookmarked]);

  const handleBookmarkToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      appToast.warning("Please sign in to bookmark this blog article.");
      router.push("/login");
      return;
    }

    if (isPending) return;

    setIsPending(true);

    if (isBookmarked) {
      try {
        const res = await bookmarkService.remove(blogId);
        if (res.success || res.statusCode === 200) {
          setIsBookmarked(false);
          onBookmarkChange?.(false);
          appToast.success(res.message || "Bookmark removed successfully.");
        } else {
          appToast.error(res.message || "Failed to remove bookmark.");
        }
      } catch (err) {
        const error = err as AxiosError<ApiResponse>;
        const errorMessage =
          error.response?.data?.message ||
          error.message ||
          "An error occurred while removing bookmark.";
        appToast.error(errorMessage);
      } finally {
        setIsPending(false);
      }
    } else {
      try {
        const formData = {
          blogId,
        };
        const res = await bookmarkService.create(formData);
        if (res.success || res.statusCode === 200 || res.statusCode === 201) {
          setIsBookmarked(true);
          onBookmarkChange?.(true);
          appToast.success(res.message || "Blog bookmarked successfully.");
        } else {
          appToast.error(res.message || "Failed to bookmark blog.");
        }
      } catch (err) {
        const error = err as AxiosError<ApiResponse>;
        const errorMessage =
          error.response?.data?.message ||
          error.message ||
          "An error occurred while bookmarking blog.";
        appToast.error(errorMessage);
      } finally {
        setIsPending(false);
      }
    }
  };

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={handleBookmarkToggle}
      disabled={isPending}
      className={cn(
        "group relative flex items-center gap-1.5 transition-all duration-200 cursor-pointer select-none",
        isBookmarked
          ? "border-amber-300 bg-amber-50 text-amber-600 hover:bg-amber-100 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-400 dark:hover:bg-amber-950/50"
          : "text-muted-foreground hover:border-amber-200 hover:text-amber-600 dark:hover:border-amber-900/40 dark:hover:text-amber-400",
        className
      )}
      aria-label={isBookmarked ? "Remove bookmark" : "Save bookmark"}
      title={isBookmarked ? "Remove bookmark" : "Save bookmark"}
    >
      {isPending ? (
        <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
      ) : (
        <Bookmark
          className={cn(
            "h-4 w-4 transition-transform duration-200 group-hover:scale-110",
            isBookmarked
              ? "fill-amber-500 text-amber-500 scale-105"
              : "stroke-current fill-transparent group-hover:text-amber-500"
          )}
        />
      )}
      {showLabel && (
        <span className="text-xs font-medium">
          {isBookmarked ? "Bookmarked" : "Bookmark"}
        </span>
      )}
    </Button>
  );
}
