"use client";

import React from "react";
import { UseFormRegister, UseFormSetValue } from "react-hook-form";
import { CreateBlogFormData } from "@/validations/Blog/blog.validation";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Upload, X } from "lucide-react";

interface BlogCoverImageUploaderProps {
  preview: string | null;
  onClearPreview: () => void;
  register: UseFormRegister<CreateBlogFormData>;
  setValue: UseFormSetValue<CreateBlogFormData>;
  error?: string;
}

export default function BlogCoverImageUploader({
  preview,
  onClearPreview,
  register,
  setValue,
  error,
}: BlogCoverImageUploaderProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="coverImage" className="text-sm font-semibold">
        Cover Image (Optional)
      </Label>
      {preview ? (
        <div className="relative rounded-xl overflow-hidden border border-border bg-muted/20 aspect-video max-h-64 flex items-center justify-center">
          <img
            src={preview}
            alt="Cover Preview"
            className="size-full object-cover"
          />
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={() => {
              onClearPreview();
              setValue("coverImage", undefined);
            }}
            className="absolute top-3 right-3 size-8 p-0 rounded-full cursor-pointer shadow-md"
          >
            <X className="size-4" />
          </Button>
        </div>
      ) : (
        <label
          htmlFor="coverImage"
          className="flex flex-col items-center justify-center border-2 border-dashed border-border hover:border-primary/50 rounded-xl p-6 cursor-pointer transition-colors bg-muted/20"
        >
          <Upload className="size-6 text-muted-foreground mb-2" />
          <p className="text-sm font-medium text-foreground">
            Upload article cover image
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            PNG, JPG, or WEBP (Max 5MB)
          </p>
          <input
            id="coverImage"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="sr-only"
            {...register("coverImage")}
          />
        </label>
      )}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
