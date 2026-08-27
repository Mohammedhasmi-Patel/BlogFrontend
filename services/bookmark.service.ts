import axiosInstance from "@/lib/axios/axios";
import { API_ENDPOINTS } from "@/services/api-endpoints";
import { ApiResponse, PaginationResult } from "@/types/Common/api.type";
import {
  CreateBookmarkRequestDTO,
  GetBookmarkRequestDTO,
  BookmarkBlogListingResponseDTO,
} from "@/types/Bookmark/bookmark.type";

export const bookmarkService = {
  create: async (
    data: CreateBookmarkRequestDTO
  ): Promise<ApiResponse<null>> => {
    const formData = {
      blogId: data.blogId,
    };
    const response = await axiosInstance.post<ApiResponse<null>>(
      API_ENDPOINTS.BOOKMARK.CREATE,
      formData
    );
    return response.data;
  },

  remove: async (blogId: string): Promise<ApiResponse<null>> => {
    const url = API_ENDPOINTS.BOOKMARK.REMOVE
      .replace("{blogId}", blogId)
      .replace("{id}", blogId)
      .replace(":blogId", blogId)
      .replace(":id", blogId);
    const response = await axiosInstance.delete<ApiResponse<null>>(url);
    return response.data;
  },

  getAll: async (
    params?: GetBookmarkRequestDTO
  ): Promise<ApiResponse<PaginationResult<BookmarkBlogListingResponseDTO>>> => {
    const formData = {
      pageNumber: params?.pageNumber ?? 1,
      pageSize: params?.pageSize ?? 10,
    };
    const response = await axiosInstance.get<
      ApiResponse<PaginationResult<BookmarkBlogListingResponseDTO>>
    >(API_ENDPOINTS.BOOKMARK.GET_ALL, {
      params: formData,
    });
    return response.data;
  },
};
