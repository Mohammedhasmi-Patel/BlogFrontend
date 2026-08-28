export interface CreateUserFollowRequestDTO {
  authorId: string;
}

export interface FollowAuthorResponseDTO {
  authorId: string;
  isFollowing: boolean;
  totalFollowers: number;
}
