import axiosInstance from "@/lib/axios/axios";
import { API_ENDPOINTS } from "@/services/api-endpoints";
import {
  CreateCommentRequestDTO,
  UpdateCommentRequestDTO,
  CommentResponseDTO,
} from "@/types/Comment/comment.type";
import { ApiResponse } from "@/types/Common/api.type";

export const commentService = {
  create: async (
    data: CreateCommentRequestDTO
  ): Promise<ApiResponse<CommentResponseDTO>> => {
    const response = await axiosInstance.post<ApiResponse<CommentResponseDTO>>(
      API_ENDPOINTS.COMMENT.CREATE,
      data
    );
    return response.data;
  },

  update: async (
    commentId: string,
    data: UpdateCommentRequestDTO
  ): Promise<ApiResponse<CommentResponseDTO>> => {
    const url = API_ENDPOINTS.COMMENT.UPDATE
      .replace("{commentId}", commentId)
      .replace("{id}", commentId)
      .replace(":commentId", commentId)
      .replace(":id", commentId);
    const response = await axiosInstance.put<ApiResponse<CommentResponseDTO>>(
      url,
      data
    );
    return response.data;
  },

  delete: async (commentId: string): Promise<ApiResponse<unknown>> => {
    const url = API_ENDPOINTS.COMMENT.DELETE
      .replace("{commentId}", commentId)
      .replace("{id}", commentId)
      .replace(":commentId", commentId)
      .replace(":id", commentId);
    const response = await axiosInstance.delete<ApiResponse<unknown>>(url);
    return response.data;
  },
};
