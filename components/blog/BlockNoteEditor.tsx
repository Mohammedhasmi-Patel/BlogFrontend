"use client";

import React, { useEffect, useRef } from "react";
import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import { blogService } from "@/services/blog.service";
import "@blocknote/core/fonts/inter.css";
import "@blocknote/mantine/style.css";

interface BlockNoteEditorProps {
  initialContent?: string;
  onChange: (content: string) => void;
}

export default function BlockNoteEditor({
  initialContent,
  onChange,
}: BlockNoteEditorProps) {
  const isInitializedRef = useRef(false);

  const editor = useCreateBlockNote({
    uploadFile: async (file: File) => {
      const response = await blogService.uploadImage(file);
      if (response.success && response.data) {
        return response.data.fullUrl || response.data.fileUrl;
      }
      throw new Error(response.message || "Failed to upload image");
    },
  });

  useEffect(() => {
    async function loadInitial() {
      if (editor && initialContent && !isInitializedRef.current) {
        isInitializedRef.current = true;
        try {
          const isHtml =
            initialContent.trim().startsWith("<") &&
            initialContent.includes("</");
          const blocks = isHtml
            ? await editor.tryParseHTMLToBlocks(initialContent)
            : await editor.tryParseMarkdownToBlocks(initialContent);

          if (blocks && blocks.length > 0) {
            editor.replaceBlocks(editor.document, blocks);
          }
        } catch {
          // Keep existing document if parsing fails
        }
      }
    }
    loadInitial();
  }, [editor, initialContent]);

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
