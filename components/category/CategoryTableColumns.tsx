import React from "react";
import { ColumnDef } from "@tanstack/react-table";
import { CategoryResponseDTO } from "@/types/Category/category.type";
import { Button } from "@/components/ui/button";
import { Edit, Image as ImageIcon, Trash2 } from "lucide-react";

interface GetCategoryColumnsProps {
  onEdit: (category: CategoryResponseDTO) => void;
  onDelete: (category: CategoryResponseDTO) => void;
}

export function getCategoryColumns({
  onEdit,
  onDelete,
}: GetCategoryColumnsProps): ColumnDef<CategoryResponseDTO>[] {
  return [
    {
      accessorKey: "icon",
      header: "Icon",
      cell: ({ row }) => {
        const icon = row.original.icon;
        return (
          <div className="flex items-center justify-center size-10 rounded-lg border border-border bg-muted/40 overflow-hidden">
            {icon ? (
              <img
                src={icon}
                alt={row.original.name}
                className="size-full object-cover"
              />
            ) : (
              <ImageIcon className="size-5 text-muted-foreground/60" />
            )}
          </div>
        );
      },
    },
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }) => (
        <span className="font-semibold text-foreground">
          {row.original.name}
        </span>
      ),
    },
    {
      accessorKey: "slug",
      header: "Slug",
      cell: ({ row }) => (
        <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-muted text-muted-foreground border border-border">
          {row.original.slug}
        </span>
      ),
    },
    {
      accessorKey: "description",
      header: "Description",
      cell: ({ row }) => (
        <p className="max-w-xs truncate text-xs text-muted-foreground">
          {row.original.description || "No description"}
        </p>
      ),
    },
    {
      id: "actions",
      header: () => <span className="sr-only">Actions</span>,
      cell: ({ row }) => (
        <div className="flex items-center justify-end gap-1.5">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(row.original)}
            className="size-8 p-0 cursor-pointer text-muted-foreground hover:text-foreground"
          >
            <Edit className="size-4" />
            <span className="sr-only">Edit</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onDelete(row.original)}
            className="size-8 p-0 cursor-pointer text-muted-foreground hover:text-destructive hover:border-destructive/40"
          >
            <Trash2 className="size-4" />
            <span className="sr-only">Delete</span>
          </Button>
        </div>
      ),
    },
  ];
}
