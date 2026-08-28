"use client";

import React, { useState, useEffect } from "react";
import { User, UserPlus, UserCheck, BookOpen, Users, Loader2 } from "lucide-react";
import { AuthorPublicProfileResponseDTO } from "@/types/Author/author.type";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/redux/hooks";
import { followService } from "@/services/follow.service";
import { appToast } from "@/lib/toast";
import { AxiosError } from "axios";
import { ApiResponse } from "@/types/Common/api.type";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

interface AuthorProfileCardProps {
  author: AuthorPublicProfileResponseDTO;
  className?: string;
  isCompact?: boolean;
}

export default function AuthorProfileCard({
  author,
  className,
  isCompact = false,
}: AuthorProfileCardProps) {
  const router = useRouter();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const [isFollowing, setIsFollowing] = useState<boolean>(author.isFollowing ?? false);
  const [followersCount, setFollowersCount] = useState<number>(author.totalFollowers ?? 0);
  const [isPending, setIsPending] = useState<boolean>(false);

  useEffect(() => {
    if (author.isFollowing !== undefined) {
      setIsFollowing(author.isFollowing);
    }
    if (author.totalFollowers !== undefined) {
      setFollowersCount(author.totalFollowers);
    }
  }, [author.isFollowing, author.totalFollowers]);

  const isSelf = Boolean(
    user?.id && author?.id && user.id.toLowerCase() === author.id.toLowerCase()
  );

  const handleFollow = async () => {
    setIsPending(true);
    try {
      const formData = {
        authorId: author.id,
      };
      const res = await followService.follow(formData);
      if (res.success || res.statusCode === 200 || res.statusCode === 201) {
        setIsFollowing(true);
        setFollowersCount(
          res.data?.totalFollowers !== undefined
            ? res.data.totalFollowers
            : followersCount + 1
        );
        appToast.success(res.message || "User followed successfully.");
      } else {
        appToast.error(res.message || "Failed to follow author.");
      }
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "An error occurred while following author.";
      appToast.error(errorMessage);
    } finally {
      setIsPending(false);
    }
  };

  const handleUnfollow = async () => {
    setIsPending(true);
    try {
      const res = await followService.unfollow(author.id);
      if (res.success || res.statusCode === 200) {
        setIsFollowing(false);
        setFollowersCount(
          res.data?.totalFollowers !== undefined
            ? res.data.totalFollowers
            : Math.max(0, followersCount - 1)
        );
        appToast.success(res.message || "User unfollowed successfully.");
      } else {
        appToast.error(res.message || "Failed to unfollow author.");
      }
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "An error occurred while unfollowing author.";
      appToast.error(errorMessage);
    } finally {
      setIsPending(false);
    }
  };

  const handleFollowToggle = () => {
    if (!isAuthenticated) {
      appToast.warning("Please sign in to follow authors.");
      router.push("/login");
      return;
    }

    if (isPending || isSelf) return;

    if (isFollowing) {
      handleUnfollow();
    } else {
      handleFollow();
    }
  };

  const renderFollowButton = (size: "default" | "sm" = "default") => {
    if (isSelf) {
      return (
        <span className="inline-flex items-center rounded-md bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground border border-border">
          You
        </span>
      );
    }

    return (
      <Button
        type="button"
        variant={isFollowing ? "outline" : "default"}
        size={size}
        onClick={handleFollowToggle}
        disabled={isPending}
        className={cn(
          "shrink-0 cursor-pointer gap-1.5 transition-all select-none",
          isFollowing
            ? "border-primary/40 bg-primary/10 text-primary hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
            : "shadow-sm shadow-primary/20"
        )}
      >
        {isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : isFollowing ? (
          <UserCheck className="h-4 w-4" />
        ) : (
          <UserPlus className="h-4 w-4" />
        )}
        <span>{isFollowing ? "Following" : "Follow"}</span>
      </Button>
    );
  };

  if (isCompact) {
    return (
      <div
        className={cn(
          "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/30",
          className
        )}
      >
        <div className="flex items-center gap-4">
          {author.avatarUrl ? (
            <img
              src={author.avatarUrl}
              alt={author.fullName}
              className="h-14 w-14 rounded-full object-cover border border-border shadow-xs"
            />
          ) : (
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <User className="h-7 w-7" />
            </div>
          )}

          <div className="space-y-1">
            <h3 className="text-base font-bold text-foreground">
              {author.fullName}
            </h3>
            {author.bio && (
              <p className="text-xs text-muted-foreground line-clamp-2 max-w-md">
                {author.bio}
              </p>
            )}
            <div className="flex items-center gap-4 pt-1 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <BookOpen className="h-3.5 w-3.5 text-primary" />
                <strong className="text-foreground">{author.totalPosts}</strong> {author.totalPosts === 1 ? "Post" : "Posts"}
              </span>
              <span className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5 text-primary" />
                <strong className="text-foreground">{followersCount}</strong> {followersCount === 1 ? "Follower" : "Followers"}
              </span>
            </div>
          </div>
        </div>

        {renderFollowButton("sm")}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xs",
        className
      )}
    >
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
        {author.avatarUrl ? (
          <img
            src={author.avatarUrl}
            alt={author.fullName}
            className="h-24 w-24 sm:h-28 sm:w-28 rounded-full object-cover border-2 border-border shadow-md shrink-0"
          />
        ) : (
          <div className="flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full bg-primary/10 text-primary shrink-0 border-2 border-border">
            <User className="h-12 w-12" />
          </div>
        )}

        <div className="flex-1 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                {author.fullName}
              </h1>
              <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary mt-1">
                Author
              </span>
            </div>

            {renderFollowButton("default")}
          </div>

          {author.bio && (
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {author.bio}
            </p>
          )}

          <div className="flex items-center justify-center sm:justify-start gap-6 pt-2 border-t border-border/60">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <BookOpen className="h-4 w-4 text-primary" />
              <span>
                <strong className="font-bold text-foreground">{author.totalPosts}</strong> {author.totalPosts === 1 ? "Article published" : "Articles published"}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="h-4 w-4 text-primary" />
              <span>
                <strong className="font-bold text-foreground">{followersCount}</strong> {followersCount === 1 ? "Follower" : "Followers"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
