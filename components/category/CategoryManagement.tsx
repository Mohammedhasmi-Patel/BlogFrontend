"use client";

import React, { useCallback, useEffect, useState } from "react";
import { categoryService } from "@/services/category.service";
import {
  CategoryResponseDTO,
  PaginatedCategoriesResponseDTO,
} from "@/types/Category/category.type";
import CategoryTable from "@/components/category/CategoryTable";
import CategoryFormDialog from "@/components/category/CategoryFormDialog";
import CategoryDeleteDialog from "@/components/category/CategoryDeleteDialog";
import { toast } from "@/lib/toast";
import { Layers } from "lucide-react";

const INITIAL_CATEGORY_DATA: PaginatedCategoriesResponseDTO = {
  items: [],
  totalCount: 0,
  currentPage: 1,
  pageSize: 10,
  totalPages: 1,
  hasPreviousPage: false,
  hasNextPage: false,
};

export default function CategoryManagement() {
  const [categoryData, setCategoryData] = useState<PaginatedCategoriesResponseDTO>(INITIAL_CATEGORY_DATA);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryResponseDTO | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] =
    useState<CategoryResponseDTO | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const loadCategories = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await categoryService.getAll({
        pageNumber: page,
        pageSize: 10,
        search: debouncedSearch || undefined,
      });

      if (response.success && response.data) {
        setCategoryData(response.data);
      }
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string };
      toast.error(err.response?.data?.message || "Failed to load categories.");
    } finally {
      setIsLoading(false);
    }
  }, [page, debouncedSearch]);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const handleCreateOpen = () => {
    setSelectedCategory(null);
    setIsDialogOpen(true);
  };

  const handleEditOpen = (category: CategoryResponseDTO) => {
    setSelectedCategory(category);
    setIsDialogOpen(true);
  };

  const handleDeleteOpen = (category: CategoryResponseDTO) => {
    setCategoryToDelete(category);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!categoryToDelete) return;
    try {
      setIsDeleting(true);
      const response = await categoryService.delete(categoryToDelete.id);
      if (response.success) {
        toast.success(response.message || "Category deleted successfully.");
        setIsDeleteDialogOpen(false);
        setCategoryToDelete(null);
        loadCategories();
      }
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string };
      toast.error(err.response?.data?.message || "Failed to delete category.");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCreateCategory = async (data: {
    name: string;
    description?: string | null;
    icon?: File | null;
  }) => {
    try {
      setIsSubmitting(true);
      const formData = {
        name: data.name,
        description: data.description,
        icon: data.icon,
      };
      const response = await categoryService.create(formData);
      if (response.success) {
        toast.success(response.message || "Category created successfully.");
        setIsDialogOpen(false);
        loadCategories();
      }
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string };
      toast.error(err.response?.data?.message || "Failed to create category.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateCategory = async (data: {
    name: string;
    description?: string | null;
    icon?: File | null;
  }) => {
    if (!selectedCategory) return;
    try {
      setIsSubmitting(true);
      const formData = {
        id: selectedCategory.id,
        name: data.name,
        description: data.description,
        icon: data.icon,
      };
      const response = await categoryService.update(
        selectedCategory.id,
        formData
      );
      if (response.success) {
        toast.success(response.message || "Category updated successfully.");
        setIsDialogOpen(false);
        loadCategories();
      }
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string };
      toast.error(err.response?.data?.message || "Failed to update category.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Layers className="size-5" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Category Management
            </h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Create, view, and manage your article categories.
          </p>
        </div>
      </div>

      <CategoryTable
        data={categoryData.items}
        isLoading={isLoading}
        currentPage={categoryData.currentPage}
        totalPages={categoryData.totalPages}
        totalCount={categoryData.totalCount}
        hasPreviousPage={categoryData.hasPreviousPage}
        hasNextPage={categoryData.hasNextPage}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onPageChange={setPage}
        onEdit={handleEditOpen}
        onDelete={handleDeleteOpen}
        onCreate={handleCreateOpen}
      />

      <CategoryFormDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        category={selectedCategory}
        onSubmit={selectedCategory ? handleUpdateCategory : handleCreateCategory}
        isSubmitting={isSubmitting}
      />

      <CategoryDeleteDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        category={categoryToDelete}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
      />
    </div>
  );
}
