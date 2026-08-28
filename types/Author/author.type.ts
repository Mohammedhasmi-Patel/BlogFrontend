export interface AuthorPublicProfileRequestDTO {
  authorId: string;
}

export interface AuthorPublicProfileResponseDTO {
  id: string;
  fullName: string;
  avatarUrl: string;
  bio: string;
  totalFollowers: number;
  totalPosts: number;
  isFollowing?: boolean;
}
