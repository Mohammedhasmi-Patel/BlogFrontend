import axiosInstance from "@/lib/axios/axios";
import { API_ENDPOINTS } from "@/services/api-endpoints";
import { CreateLikeRequestDTO, LikeResponseDTO } from "@/types/Like/like.type";
import { ApiResponse } from "@/types/Common/api.type";

export const likeService = {
  create: async (
    data: CreateLikeRequestDTO
  ): Promise<ApiResponse<LikeResponseDTO>> => {
    const formData = {
      blogId: data.blogId,
    };
    const response = await axiosInstance.post<ApiResponse<LikeResponseDTO>>(
      API_ENDPOINTS.LIKE.CREATE,
      formData
    );
    return response.data;
  },

  remove: async (
    blogId: string
  ): Promise<ApiResponse<LikeResponseDTO>> => {
    const url = API_ENDPOINTS.LIKE.REMOVE
      .replace("{blogId}", blogId)
      .replace("{likeId}", blogId)
      .replace("{id}", blogId)
      .replace(":blogId", blogId)
      .replace(":likeId", blogId)
      .replace(":id", blogId);
    const response = await axiosInstance.delete<ApiResponse<LikeResponseDTO>>(url);
    return response.data;
  },
};
