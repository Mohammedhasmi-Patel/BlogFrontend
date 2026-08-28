"use client";

import React, { useEffect, useRef, useState } from "react";
import { categoryService } from "@/services/category.service";
import { CategoryResponseDTO } from "@/types/Category/category.type";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface BlogCategorySelectorProps {
  selectedCategoryIds: string[];
  onToggleCategory: (id: string) => void;
  error?: string;
}

export default function BlogCategorySelector({
  selectedCategoryIds,
  onToggleCategory,
  error,
}: BlogCategorySelectorProps) {
  const [categories, setCategories] = useState<CategoryResponseDTO[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    async function loadDropdownCategories() {
      try {
        const response = await categoryService.getDropdown();
        if (response.success && response.data?.items) {
          setCategories(response.data.items);
        }
      } catch {
        // Fallback
      }
    }
    loadDropdownCategories();
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredCategories = categories.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase().trim())
  );

  const selectedCategories = categories.filter((c) =>
    selectedCategoryIds.includes(c.id)
  );

  return (
    <div className="space-y-2" ref={dropdownRef}>
      <Label className="text-sm font-semibold">
        Categories <span className="text-destructive">*</span>
      </Label>

      <div className="relative">
        <Button
          type="button"
          variant="outline"
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "w-full justify-between h-10 px-3 font-normal text-left cursor-pointer",
            !selectedCategoryIds.length && "text-muted-foreground",
            error && "border-destructive ring-destructive"
          )}
        >
          <span className="truncate">
            {selectedCategories.length > 0
              ? `${selectedCategories.length} category selected`
              : "Select categories..."}
          </span>
          <ChevronDown className={cn("size-4 opacity-50 transition-transform", isOpen && "rotate-180")} />
        </Button>

        {isOpen && (
          <div className="absolute z-50 mt-1 w-full rounded-xl border border-border bg-popover text-popover-foreground shadow-lg p-2 space-y-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
              <Input
                placeholder="Search categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-8 pl-8 text-xs"
                autoFocus
              />
            </div>

            <div className="max-h-48 overflow-y-auto space-y-1 pr-1">
              {filteredCategories.length > 0 ? (
                filteredCategories.map((category) => {
                  const isSelected = selectedCategoryIds.includes(category.id);
                  return (
                    <button
                      type="button"
                      key={category.id}
                      onClick={() => onToggleCategory(category.id)}
                      className={cn(
                        "flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer",
                        isSelected
                          ? "bg-primary/10 text-primary"
                          : "hover:bg-muted/60 text-foreground"
                      )}
                    >
                      <span>{category.name}</span>
                      {isSelected && <Check className="size-3.5 text-primary" />}
                    </button>
                  );
                })
              ) : (
                <p className="text-xs text-muted-foreground text-center py-3">
                  No categories found.
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {selectedCategories.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {selectedCategories.map((cat) => (
            <span
              key={cat.id}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20"
            >
              {cat.name}
              <button
                type="button"
                onClick={() => onToggleCategory(cat.id)}
                className="hover:text-destructive cursor-pointer"
              >
                <X className="size-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
