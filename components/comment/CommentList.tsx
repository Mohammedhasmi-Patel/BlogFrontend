import React from "react";
import { MessageSquare } from "lucide-react";
import { BlogCommentResponseDTO } from "@/types/Blog/blog.type";
import CommentItem from "@/components/comment/CommentItem";

interface CommentListProps {
  comments: BlogCommentResponseDTO[];
  onCommentUpdated: (commentId: string, newContent: string) => void;
  onCommentDeleted: (commentId: string) => void;
}

export default function CommentList({
  comments,
  onCommentUpdated,
  onCommentDeleted,
}: CommentListProps) {
  if (!comments || comments.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border py-8 text-center">
        <MessageSquare className="h-6 w-6 text-muted-foreground" />
        <p className="text-sm font-medium text-foreground">No comments yet</p>
        <p className="text-xs text-muted-foreground">Be the first to share your thoughts!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <CommentItem
          key={comment.id}
          comment={comment}
          onCommentUpdated={onCommentUpdated}
          onCommentDeleted={onCommentDeleted}
        />
      ))}
    </div>
  );
}
