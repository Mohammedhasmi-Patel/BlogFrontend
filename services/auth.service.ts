import axiosInstance from "@/lib/axios/axios";
import { API_ENDPOINTS } from "@/services/api-endpoints";
import { RegisterRequestDTO, RegisterResponseDTO } from "@/types/Auth/auth.type";
import { ApiResponse } from "@/types/Common/api.type";

export const authService = {
  register: async (data: RegisterRequestDTO): Promise<ApiResponse<RegisterResponseDTO>> => {
    const formData = new FormData();
    formData.append("Email", data.Email);
    formData.append("Password", data.Password);
    formData.append("ConfirmPassword", data.ConfirmPassword);
    formData.append("FirstName", data.FirstName);
    formData.append("LastName", data.LastName);
    formData.append("Role", data.Role || "User");
    
    if (data.Bio) {
      formData.append("Bio", data.Bio);
    }
    
    if (data.Avatar) {
      formData.append("Avatar", data.Avatar);
    }

    const response = await axiosInstance.post<ApiResponse<RegisterResponseDTO>>(
      API_ENDPOINTS.AUTH.REGISTER,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  },
};
