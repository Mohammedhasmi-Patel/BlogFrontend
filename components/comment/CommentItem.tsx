"use client";

import React, { useState } from "react";
import { User, Pencil, Trash2, Check, X, Loader2 } from "lucide-react";
import { BlogCommentResponseDTO } from "@/types/Blog/blog.type";
import { useAppSelector } from "@/redux/hooks";
import { commentService } from "@/services/comment.service";
import { appToast } from "@/lib/toast";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface CommentItemProps {
  comment: BlogCommentResponseDTO;
  onCommentUpdated: (commentId: string, newContent: string) => void;
  onCommentDeleted: (commentId: string) => void;
}

export default function CommentItem({
  comment,
  onCommentUpdated,
  onCommentDeleted,
}: CommentItemProps) {
  const { user } = useAppSelector((state) => state.auth);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(comment.content);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const isOwner =
    Boolean(user?.id) &&
    Boolean(comment.userId) &&
    user?.id?.toLowerCase() === comment.userId?.toLowerCase();

  const formattedName = formatDisplayName(comment.userName);

  const commentDate = new Date(comment.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const handleUpdate = async () => {
    if (!editText.trim()) {
      appToast.error("Comment cannot be empty.");
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = {
        commentText: editText.trim(),
      };
      const res = await commentService.update(comment.id, formData);
      if (res.success || res.statusCode === 200) {
        appToast.success(res.message || "Comment updated successfully!");
        onCommentUpdated(comment.id, res.data?.content || editText.trim());
        setIsEditing(false);
      } else {
        appToast.error(res.message || "Failed to update comment.");
      }
    } catch (err: unknown) {
      const error = err as Error;
      appToast.error(error.message || "An error occurred while updating.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    try {
      const res = await commentService.delete(comment.id);
      if (res.success || res.statusCode === 200 || res.statusCode === 204) {
        appToast.success(res.message || "Comment deleted successfully!");
        setIsDeleteDialogOpen(false);
        onCommentDeleted(comment.id);
      } else {
        appToast.error(res.message || "Failed to delete comment.");
      }
    } catch (err: unknown) {
      const error = err as Error;
      appToast.error(error.message || "An error occurred while deleting.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <div className="rounded-xl border border-border bg-card p-4 space-y-3 transition-colors">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {comment.userAvatar ? (
              <img
                src={comment.userAvatar}
                alt={formattedName}
                className="h-7 w-7 rounded-full object-cover border border-border"
              />
            ) : (
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted">
                <User className="h-3.5 w-3.5" />
              </div>
            )}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-foreground">
                {formattedName}
              </span>
              {isOwner && (
                <span className="rounded bg-primary/10 px-1.5 py-0.2 text-[10px] font-medium text-primary">
                  You
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] text-muted-foreground">{commentDate}</span>

            {isOwner && !isEditing && (
              <div className="flex items-center gap-1 ml-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsEditing(true)}
                  className="h-7 w-7 text-muted-foreground hover:text-foreground cursor-pointer"
                  title="Edit comment"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsDeleteDialogOpen(true)}
                  className="h-7 w-7 text-muted-foreground hover:text-destructive cursor-pointer"
                  title="Delete comment"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            )}
          </div>
        </div>

        {isEditing ? (
          <div className="space-y-2 pl-9">
            <textarea
              rows={2}
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="w-full resize-none rounded-lg border border-input bg-transparent px-3 py-2 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50"
            />
            <div className="flex items-center justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setEditText(comment.content);
                  setIsEditing(false);
                }}
                disabled={isSubmitting}
                className="h-7 px-2.5 text-xs cursor-pointer"
              >
                <X className="mr-1 h-3 w-3" />
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={handleUpdate}
                disabled={isSubmitting}
                className="h-7 px-2.5 text-xs cursor-pointer"
              >
                {isSubmitting ? (
                  <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                ) : (
                  <Check className="mr-1 h-3 w-3" />
                )}
                Save
              </Button>
            </div>
          </div>
        ) : (
          <p className="text-sm text-foreground/90 leading-relaxed pl-9 whitespace-pre-line">
            {comment.content}
          </p>
        )}
      </div>

      {/* Shadcn Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Comment</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this comment? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsDeleteDialogOpen(false)}
              disabled={isDeleting}
              className="cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={handleConfirmDelete}
              disabled={isDeleting}
              className="cursor-pointer"
            >
              {isDeleting ? (
                <>
                  <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                  <span>Deleting...</span>
                </>
              ) : (
                <span>Delete</span>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

function formatDisplayName(userName?: string | null): string {
  if (!userName) return "Anonymous";
  if (userName.includes("@")) {
    const namePart = userName.split("@")[0];
    return namePart
      .replace(/[._]/g, " ")
      .split(" ")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  }
  return userName;
}
