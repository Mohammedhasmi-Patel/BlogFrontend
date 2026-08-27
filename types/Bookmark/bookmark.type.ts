import { PaginationResult } from "@/types/Common/api.type";

export interface CreateBookmarkRequestDTO {
  blogId: string;
}

export interface GetBookmarkRequestDTO {
  pageNumber?: number;
  pageSize?: number;
}

export interface BookmarkBlogListingResponseDTO {
  id: string;
  title: string;
  slug: string;
  summary: string;
  coverImage: string;
  authorName: string;
  likeCount: number;
  isLiked: boolean;
  isBookmarked: boolean;
  createdAt: string;
}

export type PaginatedBookmarksResponseDTO = PaginationResult<BookmarkBlogListingResponseDTO>;
