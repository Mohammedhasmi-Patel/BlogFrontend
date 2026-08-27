"use client";

import  { useState, useEffect } from "react";
import { Search, X } from "lucide-react";
import { InputWithIcon } from "@/components/ui/input-with-icon";

interface BlogFiltersProps {
  search: string;
  sortBy: string;
  sortOrder: string;
  onSearchChange: (search: string) => void;
  onSortChange: (sortBy: string, sortOrder: string) => void;
}

export default function BlogFilters({
  search,
  sortBy,
  sortOrder,
  onSearchChange,
  onSortChange,
}: BlogFiltersProps) {
  const [searchValue, setSearchValue] = useState(search);

  useEffect(() => {
    setSearchValue(search);
  }, [search]);

  useEffect(() => {
    if (searchValue === search) return;

    const timer = setTimeout(() => {
      onSearchChange(searchValue);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchValue, search, onSearchChange]);

  const handleClear = () => {
    setSearchValue("");
    if (search !== "") {
      onSearchChange("");
    }
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative flex-1 max-w-md">
        <InputWithIcon
          placeholder="Search blogs by title or content..."
          leftIcon={<Search className="h-4 w-4" />}
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
        {searchValue && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            title="Clear search"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex items-center">
          <select
            value={`${sortBy}_${sortOrder}`}
            onChange={(e) => {
              const [newSortBy, newSortOrder] = e.target.value.split("_");
              onSortChange(newSortBy, newSortOrder);
            }}
            className="h-8 rounded-lg border border-input bg-card px-3 text-xs font-medium text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 cursor-pointer"
          >
            <option value="createdAt_desc">Newest First</option>
            <option value="createdAt_asc">Oldest First</option>
            <option value="viewCount_desc">Most Viewed</option>
            <option value="readingTimeMinutes_asc">Shortest Read</option>
          </select>
        </div>
      </div>
    </div>
  );
}
