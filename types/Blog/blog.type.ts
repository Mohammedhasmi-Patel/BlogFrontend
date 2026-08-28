import { PaginationResult } from "@/types/Common/api.type";
import { CategoryResponseDTO } from "@/types/Category/category.type";

export type BlogStatus = "Draft" | "Published";

export interface GetBlogsRequestDTO {
  pageNumber?: number;
  pageSize?: number;
  search?: string | null;
  categoryId?: string | null;
  authorId?: string | null;
  sortBy?: string | null;
  sortOrder?: string | null;
}

export interface BlogCategoryResponseDTO {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  icon?: string | null;
}

export interface BlogCommentResponseDTO {
  id: string;
  content: string;
  userId: string;
  userName?: string | null;
  userAvatar?: string | null;
  createdAt: string;
  updatedAt?: string | null;
}

export interface BlogResponseDTO {
  id: string;
  title: string;
  content: string;
  slug: string;
  summary?: string | null;
  status: string;
  seoJson?: string | null;
  viewCount: number;
  readingTimeMinutes: number;
  authorId: string;
  authorName?: string | null;
  likeCount?: number;
  isLike?: boolean;
  authorAvatar?: string | null;
  coverImage?: string | null;
  publishedAt?: string | null;
  createdAt: string;
  isLiked?: boolean;
  isBookmarked?: boolean;
  categories: (BlogCategoryResponseDTO | CategoryResponseDTO)[];
  comments: BlogCommentResponseDTO[];
}

export interface CreateBlogRequestDTO {
  title: string;
  content: string;
  summary?: string | null;
  status: string;
  seoJson?: string | null;
  coverImage?: File | null;
  categoryIds: string[];
}

export interface UpdateBlogRequestDTO {
  id: string;
  title: string;
  content: string;
  summary?: string | null;
  status: string;
  seoJson?: string | null;
  coverImage?: File | null;
  categoryIds: string[];
}

export interface UploadBlogImageResponseDTO {
  fileUrl: string;
  fullUrl: string | null;
  fileName: string;
  originalFileName: string | null;
  fileSize: number;
}

export type PaginatedBlogsResponseDTO = PaginationResult<BlogResponseDTO>;