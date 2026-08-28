"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  categorySchema,
  CategoryFormData,
} from "@/validations/Category/category.validation";
import { CategoryResponseDTO } from "@/types/Category/category.type";
import { Image as ImageIcon, Loader2, Upload, X } from "lucide-react";

interface CategoryFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category: CategoryResponseDTO | null;
  onSubmit: (formData: {
    name: string;
    description?: string | null;
    icon?: File | null;
  }) => Promise<void>;
  isSubmitting: boolean;
}

export default function CategoryFormDialog({
  open,
  onOpenChange,
  category,
  onSubmit,
  isSubmitting,
}: CategoryFormDialogProps) {
  const isEditing = Boolean(category);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  const iconFiles = watch("icon");

  useEffect(() => {
    if (open) {
      if (category) {
        reset({
          name: category.name,
          description: category.description || "",
        });
        setImagePreview(category.icon || null);
      } else {
        reset({
          name: "",
          description: "",
        });
        setImagePreview(null);
      }
    }
  }, [open, category, reset]);

  useEffect(() => {
    if (iconFiles && iconFiles.length > 0) {
      const file = iconFiles[0];
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
      return () => URL.revokeObjectURL(previewUrl);
    }
  }, [iconFiles]);

  const handleFormSubmit = async (data: CategoryFormData) => {
    const iconFile = data.icon && data.icon.length > 0 ? data.icon[0] : null;
    const formData = {
      name: data.name.trim(),
      description: data.description?.trim() || null,
      icon: iconFile,
    };
    await onSubmit(formData);
  };

  const handleRemoveIcon = () => {
    setImagePreview(null);
    setValue("icon", undefined);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit Category" : "Create New Category"}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Update category details and icon."
              : "Add a new category for organizing your articles."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label htmlFor="name">
              Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="name"
              placeholder="e.g. Artificial Intelligence"
              {...register("name")}
              aria-invalid={!!errors.name}
            />
            {errors.name && (
              <p className="text-xs text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              placeholder="Brief summary of this category (10-255 characters)..."
              rows={3}
              {...register("description")}
              aria-invalid={!!errors.description}
            />
            {errors.description && (
              <p className="text-xs text-destructive">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="icon">Category Icon (Optional)</Label>
            {imagePreview ? (
              <div className="relative flex items-center gap-3 p-2 rounded-lg border border-border bg-muted/30">
                <div className="size-14 rounded-md overflow-hidden bg-background border border-border flex items-center justify-center">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="size-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium truncate text-foreground">
                    {iconFiles && iconFiles.length > 0
                      ? iconFiles[0].name
                      : "Current Icon"}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    Image uploaded
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleRemoveIcon}
                  className="size-7 p-0 text-muted-foreground hover:text-destructive cursor-pointer"
                >
                  <X className="size-4" />
                </Button>
              </div>
            ) : (
              <label
                htmlFor="icon-upload"
                className="flex flex-col items-center justify-center border-2 border-dashed border-border hover:border-primary/50 rounded-lg p-4 cursor-pointer transition-colors bg-muted/20"
              >
                <div className="flex size-9 items-center justify-center rounded-full bg-muted text-muted-foreground mb-1.5">
                  <Upload className="size-4" />
                </div>
                <p className="text-xs font-medium text-foreground">
                  Click to upload icon
                </p>
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  SVG, PNG, JPG, or WEBP (Max 5MB)
                </p>
                <input
                  id="icon-upload"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  className="sr-only"
                  {...register("icon")}
                />
              </label>
            )}
            {errors.icon && (
              <p className="text-xs text-destructive">{errors.icon.message}</p>
            )}
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
              className="cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="cursor-pointer gap-2"
            >
              {isSubmitting && <Loader2 className="size-4 animate-spin" />}
              {isEditing ? "Save Changes" : "Create Category"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
