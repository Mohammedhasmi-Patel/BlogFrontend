import axiosInstance from "@/lib/axios/axios";
import { API_ENDPOINTS } from "@/services/api-endpoints";
import { ApiResponse } from "@/types/Common/api.type";
import {
  AuthorPublicProfileRequestDTO,
  AuthorPublicProfileResponseDTO,
} from "@/types/Author/author.type";

export const authorService = {
  getPublicProfile: async (
    params: AuthorPublicProfileRequestDTO
  ): Promise<ApiResponse<AuthorPublicProfileResponseDTO>> => {
    const formData = {
      authorId: params.authorId,
    };
    const response = await axiosInstance.get<
      ApiResponse<AuthorPublicProfileResponseDTO>
    >(API_ENDPOINTS.AUTHOR.GET_PROFILE, {
      params: formData,
    });
    return response.data;
  },
};
