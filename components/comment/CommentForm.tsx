"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { Loader2, MessageSquareCheckIcon, User, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/redux/hooks";
import { commentService } from "@/services/comment.service";
import { appToast } from "@/lib/toast";
import {
  createCommentSchema,
  CreateCommentFormData,
} from "@/validations/Comment/comment.validation";
import { AxiosError } from "axios";
import { ApiResponse } from "@/types/Common/api.type";
import { CommentResponseDTO } from "@/types/Comment/comment.type";

interface CommentFormProps {
  blogId: string;
  onCommentSubmitted: (comment: CommentResponseDTO) => void;
}

export default function CommentForm({
  blogId,
  onCommentSubmitted,
}: CommentFormProps) {
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateCommentFormData>({
    resolver: zodResolver(createCommentSchema),
    defaultValues: {
      commentText: "",
    },
  });

  const onSubmit = async (data: CreateCommentFormData) => {
    setIsSubmitting(true);
    try {
      const formData = {
        blogId,
        commentText: data.commentText,
      };

      const res = await commentService.create(formData);

      if ((res.success || res.statusCode === 200 || res.statusCode === 201) && res.data) {
        appToast.success(res.message || "Comment posted successfully!");
        onCommentSubmitted(res.data);
        reset();
      } else {
        appToast.error(res.message || "Failed to post comment.");
      }
    } catch (err) {
      const error = err as AxiosError<ApiResponse>;
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "An unexpected error occurred while posting comment.";
      appToast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-dashed border-border bg-card p-5 text-center sm:text-left">
        <div>
          <h4 className="font-semibold text-sm text-foreground">Join the conversation</h4>
          <p className="text-xs text-muted-foreground">Sign in to leave a comment on this article.</p>
        </div>
        <Link href="/login">
          <Button size="sm" variant="outline" className="flex items-center gap-1.5 cursor-pointer">
            <LogIn className="h-4 w-4" />
            <span>Sign In to Comment</span>
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 rounded-xl border border-border bg-card p-4">
      <div className="flex items-center gap-2 mb-1">
        {user?.avatar ? (
          <img
            src={user.avatar}
            alt={user.firstName}
            className="h-6 w-6 rounded-full object-cover border border-border"
          />
        ) : (
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-muted">
            <User className="h-3.5 w-3.5" />
          </div>
        )}
        <span className="text-xs font-medium text-foreground">
          Commenting as <span className="font-semibold">{user?.firstName} {user?.lastName}</span>
        </span>
      </div>

      <div className="space-y-1">
        <textarea
          rows={3}
          placeholder="Share your thoughts on this article..."
          className="w-full resize-none rounded-lg border border-input bg-transparent px-3 py-2 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
          {...register("commentText")}
        />
        {errors.commentText && (
          <p className="text-xs text-destructive">{errors.commentText.message}</p>
        )}
      </div>

      <div className="flex justify-end">
        <Button
          type="submit"
          size="sm"
          disabled={isSubmitting}
          className="flex items-center gap-1.5 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Posting...</span>
            </>
          ) : (
            <>
              <MessageSquareCheckIcon className="h-3.5 w-3.5" />
              <span>Post Comment</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
