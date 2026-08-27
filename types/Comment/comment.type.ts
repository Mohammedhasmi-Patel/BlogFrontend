export interface CreateCommentRequestDTO {
  blogId: string;
  commentText: string;
}

export interface UpdateCommentRequestDTO {
  commentText: string;
}

export interface CommentResponseDTO {
  id: string;
  content: string;
  userId: string;
  userName?: string | null;
  userAvatar?: string | null;
  createdAt: string;
  updatedAt?: string | null;
}

export type CommentItemDTO = CommentResponseDTO;
