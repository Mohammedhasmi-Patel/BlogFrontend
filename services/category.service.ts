import axiosInstance from "@/lib/axios/axios";
import { API_ENDPOINTS } from "@/services/api-endpoints";
import {
  CategoryDropdownDTO,
  CategoryResponseDTO,
  CreateCategoryRequestDTO,
  GetCategoriesRequestDTO,
  PaginatedCategoriesResponseDTO,
  UpdateCategoryRequestDTO,
} from "@/types/Category/category.type";
import { ApiResponse } from "@/types/Common/api.type";

export const categoryService = {
  getAll: async (
    params?: GetCategoriesRequestDTO
  ): Promise<ApiResponse<PaginatedCategoriesResponseDTO>> => {
    const queryParams: Record<string, string | number> = {};
    if (params?.pageNumber) queryParams.PageNumber = params.pageNumber;
    if (params?.pageSize) queryParams.PageSize = params.pageSize;
    if (params?.search) queryParams.Search = params.search;

    const response = await axiosInstance.get<
      ApiResponse<PaginatedCategoriesResponseDTO>
    >(API_ENDPOINTS.CATEGORY.GET_ALL, { params: queryParams });
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<CategoryResponseDTO>> => {
    const url = API_ENDPOINTS.CATEGORY.GET_BY_ID.replace("{id}", id).replace(":id", id);
    const response = await axiosInstance.get<ApiResponse<CategoryResponseDTO>>(url);
    return response.data;
  },

  create: async (
    data: CreateCategoryRequestDTO
  ): Promise<ApiResponse<CategoryResponseDTO>> => {
    const formData = new FormData();
    formData.append("Name", data.name);
    if (data.description) {
      formData.append("Description", data.description);
    }
    if (data.icon) {
      formData.append("Icon", data.icon);
    }

    const response = await axiosInstance.post<ApiResponse<CategoryResponseDTO>>(
      API_ENDPOINTS.CATEGORY.CREATE,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  },

  update: async (
    id: string,
    data: UpdateCategoryRequestDTO
  ): Promise<ApiResponse<CategoryResponseDTO>> => {
    const formData = new FormData();
    formData.append("Id", id);
    formData.append("Name", data.name);
    if (data.description !== undefined && data.description !== null) {
      formData.append("Description", data.description);
    }
    if (data.icon) {
      formData.append("Icon", data.icon);
    }

    const url = API_ENDPOINTS.CATEGORY.UPDATE.replace("{id}", id).replace(":id", id);
    const response = await axiosInstance.put<ApiResponse<CategoryResponseDTO>>(
      url,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  },

  delete: async (id: string): Promise<ApiResponse<unknown>> => {
    const url = API_ENDPOINTS.CATEGORY.DELETE.replace("{id}", id).replace(":id", id);
    const response = await axiosInstance.delete<ApiResponse<unknown>>(url);
    return response.data;
  },

  getDropdown: async (): Promise<ApiResponse<PaginatedCategoriesResponseDTO>> => {
    const response = await axiosInstance.get<ApiResponse<PaginatedCategoriesResponseDTO>>(
      API_ENDPOINTS.DROPDOWN.CATEGORY
    );
    return response.data;
  },
};
