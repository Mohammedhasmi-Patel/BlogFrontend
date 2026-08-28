"use client";

import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import { blogService } from "@/services/blog.service";
import "@blocknote/core/fonts/inter.css";
import "@blocknote/mantine/style.css";

interface BlockNoteEditorProps {
  onChange: (content: string) => void;
}

export default function BlockNoteEditor({ onChange }: BlockNoteEditorProps) {
  const editor = useCreateBlockNote({
    uploadFile: async (file: File) => {
      const response = await blogService.uploadImage(file);
      if (response.success && response.data) {
        return response.data.fullUrl || response.data.fileUrl;
      }
      throw new Error(response.message || "Failed to upload image");
    },
  });

  return (
    <div className="rounded-xl border border-border bg-card p-2 min-h-[360px] shadow-xs">
      <BlockNoteView
        editor={editor}
        onChange={async () => {
          const html = await editor.blocksToHTMLLossy(editor.document);
          onChange(html);
        }}
      />
    </div>
  );
}
