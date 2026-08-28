"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CategoryResponseDTO } from "@/types/Category/category.type";
import { AlertTriangle, Loader2 } from "lucide-react";

interface CategoryDeleteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category: CategoryResponseDTO | null;
  onConfirm: () => Promise<void>;
  isDeleting: boolean;
}

export default function CategoryDeleteDialog({
  open,
  onOpenChange,
  category,
  onConfirm,
  isDeleting,
}: CategoryDeleteDialogProps) {
  if (!category) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2.5 text-destructive">
            <div className="flex size-9 items-center justify-center rounded-lg bg-destructive/10">
              <AlertTriangle className="size-5" />
            </div>
            <DialogTitle>Delete Category</DialogTitle>
          </div>
          <DialogDescription className="pt-2 text-sm">
            Are you sure you want to delete the category{" "}
            <span className="font-semibold text-foreground">
              &quot;{category.name}&quot;
            </span>
            ? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isDeleting}
            className="cursor-pointer"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={onConfirm}
            disabled={isDeleting}
            className="cursor-pointer gap-2"
          >
            {isDeleting && <Loader2 className="size-4 animate-spin" />}
            Delete Category
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
