"use client";

import { useState, useEffect } from "react";
import { Heart, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/redux/hooks";
import { likeService } from "@/services/like.service";
import { appToast } from "@/lib/toast";
import { AxiosError } from "axios";
import { ApiResponse } from "@/types/Common/api.type";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

interface LikeButtonProps {
  blogId: string;
  initialLikeCount?: number;
  initialIsLiked?: boolean;
  isLiked?: boolean;
  likeCount?: number;
  onLikeChange?: (isLiked: boolean, count: number) => void;
  className?: string;
  size?: "default" | "sm" | "lg" | "icon";
  showCount?: boolean;
}

export default function LikeButton({
  blogId,
  initialLikeCount = 0,
  initialIsLiked = false,
  isLiked: controlledIsLiked,
  likeCount: controlledLikeCount,
  onLikeChange,
  className,
  size = "sm",
  showCount = true,
}: LikeButtonProps) {
  const router = useRouter();
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  const [isLiked, setIsLiked] = useState<boolean>(
    controlledIsLiked !== undefined ? controlledIsLiked : initialIsLiked
  );
  const [likeCount, setLikeCount] = useState<number>(
    controlledLikeCount !== undefined ? controlledLikeCount : initialLikeCount
  );
  const [isPending, setIsPending] = useState<boolean>(false);

  useEffect(() => {
    if (controlledIsLiked !== undefined) {
      setIsLiked(controlledIsLiked);
    }
  }, [controlledIsLiked]);

  useEffect(() => {
    if (controlledLikeCount !== undefined) {
      setLikeCount(controlledLikeCount);
    }
  }, [controlledLikeCount]);

  const handleLikeToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      appToast.warning("Please sign in to like this blog article.");
      router.push("/login");
      return;
    }

    if (isPending) return;

    setIsPending(true);

    if (isLiked) {
      // Remove like
      try {
        const res = await likeService.remove(blogId);
        if (res.success || res.statusCode === 200) {
          const newLikedState = res.data?.isLiked ?? false;
          const newCount =
            res.data?.likeCount !== undefined
              ? res.data.likeCount
              : Math.max(0, likeCount - 1);
          setIsLiked(newLikedState);
          setLikeCount(newCount);
          onLikeChange?.(newLikedState, newCount);
          appToast.success(res.message || "Like removed successfully!");
        } else {
          appToast.error(res.message || "Failed to remove like.");
        }
      } catch (err) {
        const error = err as AxiosError<ApiResponse>;
        const errorMessage =
          error.response?.data?.message ||
          error.message ||
          "An error occurred while removing like.";
        appToast.error(errorMessage);
      } finally {
        setIsPending(false);
      }
    } else {
      try {
        const formData = {
          blogId,
        };

        const res = await likeService.create(formData);

        if ((res.success || res.statusCode === 200 || res.statusCode === 201) && res.data) {
          const newLikedState = res.data.isLiked ?? true;
          const newCount = res.data.likeCount ?? likeCount + 1;
          setIsLiked(newLikedState);
          setLikeCount(newCount);
          onLikeChange?.(newLikedState, newCount);
          appToast.success(res.message || "Like created successfully!");
        } else {
          appToast.error(res.message || "Failed to like blog.");
        }
      } catch (err) {
        const error = err as AxiosError<ApiResponse>;
        const errorMessage =
          error.response?.data?.message ||
          error.message ||
          "An error occurred while liking blog.";
        appToast.error(errorMessage);
      } finally {
        setIsPending(false);
      }
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      size={size}
      onClick={handleLikeToggle}
      disabled={isPending}
      className={cn(
        "group relative flex items-center gap-1.5 transition-all duration-200 cursor-pointer select-none",
        isLiked
          ? "border-rose-300 bg-rose-50 text-rose-600 hover:bg-rose-100 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-400 dark:hover:bg-rose-950/50"
          : "text-muted-foreground hover:border-rose-200 hover:text-rose-600 dark:hover:border-rose-900/40 dark:hover:text-rose-400",
        className
      )}
      aria-label={isLiked ? "Unlike blog" : "Like blog"}
      title={isLiked ? "Unlike blog" : "Like blog"}
    >
      {isPending ? (
        <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
      ) : (
        <Heart
          className={cn(
            "h-4 w-4 transition-transform duration-200 group-hover:scale-110",
            isLiked
              ? "fill-rose-500 text-rose-500 scale-105"
              : "stroke-current fill-transparent group-hover:text-rose-500"
          )}
        />
      )}
      {showCount && (
        <span className="text-xs font-semibold tabular-nums">
          {likeCount}
        </span>
      )}
    </Button>
  );
}
