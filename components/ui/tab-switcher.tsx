"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface TabOption<T extends string = string> {
  label: string;
  value: T;
}

export interface TabSwitcherProps<T extends string = string> {
  options: readonly TabOption<T>[] | TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

export function TabSwitcher<T extends string = string>({
  options,
  value,
  onChange,
  className,
}: TabSwitcherProps<T>) {
  return (
    <div
      className={cn(
        "flex h-8 w-full items-center gap-1.5 rounded-lg bg-muted p-1 text-muted-foreground",
        className
      )}
    >
      {options.map((option) => {
        const isSelected = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={cn(
              "flex flex-1 items-center justify-center rounded-md px-3 py-1 text-xs font-medium transition-all cursor-pointer",
              isSelected
                ? "bg-background text-foreground shadow-xs font-semibold"
                : "hover:text-foreground hover:bg-background/40"
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
