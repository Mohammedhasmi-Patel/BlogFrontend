import axiosInstance from "@/lib/axios/axios";
import { API_ENDPOINTS } from "@/services/api-endpoints";
import { ApiResponse, PaginationResult } from "@/types/Common/api.type";
import {
  GetBookmarkRequestDTO,
  BookmarkBlogListingResponseDTO,
} from "@/types/Bookmark/bookmark.type";

export const bookmarkService = {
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
