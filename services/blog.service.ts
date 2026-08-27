import axiosInstance from "@/lib/axios/axios";
import { API_ENDPOINTS } from "@/services/api-endpoints";
import { BlogResponseDTO, GetBlogsRequestDTO, PaginatedBlogsResponseDTO } from "@/types/Blog/blog.type";
import { ApiResponse } from "@/types/Common/api.type";

export const blogService = {
  getAll: async (params?: GetBlogsRequestDTO): Promise<ApiResponse<PaginatedBlogsResponseDTO>> => {
    const response = await axiosInstance.get<ApiResponse<PaginatedBlogsResponseDTO>>(
      API_ENDPOINTS.BLOG.GET_ALL,
      { params }
    );
    return response.data;
  },

  getBySlug: async (slug: string): Promise<ApiResponse<BlogResponseDTO>> => {
    const url = API_ENDPOINTS.BLOG.GET_BY_SLUG.replace("{slug}", slug).replace(":slug", slug);
    const response = await axiosInstance.get<ApiResponse<BlogResponseDTO>>(url);
    return response.data;
  },
};
