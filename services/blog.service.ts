import axiosInstance from "@/lib/axios/axios";
import { API_ENDPOINTS } from "@/services/api-endpoints";
import {
  BlogResponseDTO,
  CreateBlogRequestDTO,
  GetBlogsRequestDTO,
  PaginatedBlogsResponseDTO,
  UploadBlogImageResponseDTO,
} from "@/types/Blog/blog.type";
import { ApiResponse } from "@/types/Common/api.type";

export const blogService = {
  getAll: async (
    params?: GetBlogsRequestDTO
  ): Promise<ApiResponse<PaginatedBlogsResponseDTO>> => {
    const response = await axiosInstance.get<
      ApiResponse<PaginatedBlogsResponseDTO>
    >(API_ENDPOINTS.BLOG.GET_ALL, { params });
    return response.data;
  },

  getBySlug: async (slug: string): Promise<ApiResponse<BlogResponseDTO>> => {
    const url = API_ENDPOINTS.BLOG.GET_BY_SLUG.replace("{slug}", slug).replace(
      ":slug",
      slug
    );
    const response = await axiosInstance.get<ApiResponse<BlogResponseDTO>>(url);
    return response.data;
  },

  create: async (
    data: CreateBlogRequestDTO
  ): Promise<ApiResponse<BlogResponseDTO>> => {
    const formData = new FormData();
    formData.append("Title", data.title);
    formData.append("Content", data.content);
    formData.append("Status", data.status);

    if (data.summary) {
      formData.append("Summary", data.summary);
    }
    if (data.seoJson) {
      formData.append("SeoJson", data.seoJson);
    }
    if (data.coverImage) {
      formData.append("CoverImage", data.coverImage);
    }
    if (data.categoryIds && data.categoryIds.length > 0) {
      data.categoryIds.forEach((id) => {
        formData.append("CategoryIds", id);
      });
    }

    const response = await axiosInstance.post<ApiResponse<BlogResponseDTO>>(
      API_ENDPOINTS.BLOG.CREATE,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  },

  uploadImage: async (
    file: File
  ): Promise<ApiResponse<UploadBlogImageResponseDTO>> => {
    const formData = new FormData();
    formData.append("File", file);

    const response = await axiosInstance.post<
      ApiResponse<UploadBlogImageResponseDTO>
    >(API_ENDPOINTS.BLOG.UPLOAD_IMAGE, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },
};
