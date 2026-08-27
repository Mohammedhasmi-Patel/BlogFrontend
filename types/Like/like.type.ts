export interface CreateLikeRequestDTO {
  blogId: string;
}

export interface LikeResponseDTO {
  blogId: string;
  isLiked: boolean;
  likeCount: number;
  likeId?: string | null;
}
