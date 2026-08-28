import axiosInstance from "@/lib/axios/axios";
import { API_ENDPOINTS } from "@/services/api-endpoints";
import { ApiResponse } from "@/types/Common/api.type";
import {
  CreateUserFollowRequestDTO,
  FollowAuthorResponseDTO,
} from "@/types/Follow/follow.type";

export const followService = {
  follow: async (
    data: CreateUserFollowRequestDTO
  ): Promise<ApiResponse<FollowAuthorResponseDTO>> => {
    const formData = {
      authorId: data.authorId,
    };
    const response = await axiosInstance.post<
      ApiResponse<FollowAuthorResponseDTO>
    >(API_ENDPOINTS.FOLLOW.CREATE, formData);
    return response.data;
  },

  unfollow: async (
    authorId: string
  ): Promise<ApiResponse<FollowAuthorResponseDTO>> => {
    const url = API_ENDPOINTS.FOLLOW.DELETE
      .replace("{authorId}", authorId)
      .replace("{id}", authorId)
      .replace(":authorId", authorId)
      .replace(":id", authorId);
    const response = await axiosInstance.delete<
      ApiResponse<FollowAuthorResponseDTO>
    >(url);
    return response.data;
  },
};
