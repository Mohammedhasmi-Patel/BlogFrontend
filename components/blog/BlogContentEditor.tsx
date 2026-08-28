"use client";

import React from "react";
import dynamic from "next/dynamic";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";

const BlockNoteEditor = dynamic(
  () => import("@/components/blog/BlockNoteEditor"),
  {
    ssr: false,
    loading: () => <Skeleton className="w-full h-[360px] rounded-xl" />,
  }
);

interface BlogContentEditorProps {
  initialContent?: string;
  onChange: (content: string) => void;
  error?: string;
}

export default function BlogContentEditor({
  initialContent,
  onChange,
  error,
}: BlogContentEditorProps) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-semibold">
        Article Content <span className="text-destructive">*</span>
      </Label>
      <BlockNoteEditor initialContent={initialContent} onChange={onChange} />
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
