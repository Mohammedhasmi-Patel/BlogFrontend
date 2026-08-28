import { PaginationResult } from "@/types/Common/api.type";

export interface CategoryResponseDTO {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
}

export interface CreateCategoryRequestDTO {
  name: string;
  description?: string | null;
  icon?: File | null;
}

export interface UpdateCategoryRequestDTO {
  id: string;
  name: string;
  description?: string | null;
  icon?: File | null;
}

export interface GetCategoriesRequestDTO {
  pageNumber?: number;
  pageSize?: number;
  search?: string;
}

export interface CategoryDropdownDTO {
  id: string;
  name: string;
}

export type PaginatedCategoriesResponseDTO = PaginationResult<CategoryResponseDTO>;