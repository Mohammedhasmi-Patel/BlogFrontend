"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  if (!content) return null;

  // If content is already rich HTML (e.g. from rich text editor)
  if (content.startsWith("<") && content.includes("</")) {
    return (
      <div
        className="prose prose-neutral dark:prose-invert max-w-none text-foreground leading-relaxed space-y-4"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }

  // Parse Markdown into structured blocks
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];

  let inCodeBlock = false;
  let codeBlockLanguage = "";
  let codeBlockLines: string[] = [];
  let currentKey = 0;

  const flushCodeBlock = () => {
    if (codeBlockLines.length > 0 || inCodeBlock) {
      const codeText = codeBlockLines.join("\n");
      const lang = codeBlockLanguage || "code";
      elements.push(
        <CodeBlock key={`code-${currentKey++}`} language={lang} code={codeText} />
      );
      codeBlockLines = [];
      codeBlockLanguage = "";
      inCodeBlock = false;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Code block fences
    if (line.trim().startsWith("```")) {
      if (inCodeBlock) {
        flushCodeBlock();
      } else {
        inCodeBlock = true;
        codeBlockLanguage = line.trim().replace(/^```/, "").trim();
      }
      continue;
    }

    if (inCodeBlock) {
      codeBlockLines.push(line);
      continue;
    }

    if (line.trim() === "---" || line.trim() === "***" || line.trim() === "___") {
      elements.push(<hr key={`hr-${currentKey++}`} className="my-6 border-border" />);
      continue;
    }

    if (line.startsWith("### ")) {
      elements.push(
        <h3 key={`h3-${currentKey++}`} className="text-xl font-bold text-foreground mt-6 mb-2">
          {formatInline(line.replace(/^###\s+/, ""))}
        </h3>
      );
      continue;
    }

    if (line.startsWith("## ")) {
      elements.push(
        <h2 key={`h2-${currentKey++}`} className="text-2xl font-bold text-foreground mt-8 mb-3 pb-1 border-b border-border/50">
          {formatInline(line.replace(/^##\s+/, ""))}
        </h2>
      );
      continue;
    }

    if (line.startsWith("# ")) {
      elements.push(
        <h1 key={`h1-${currentKey++}`} className="text-3xl font-extrabold text-foreground mt-8 mb-4">
          {formatInline(line.replace(/^#\s+/, ""))}
        </h1>
      );
      continue;
    }

    // Blockquotes
    if (line.startsWith("> ")) {
      elements.push(
        <blockquote
          key={`quote-${currentKey++}`}
          className="border-l-4 border-primary pl-4 py-1 italic text-muted-foreground my-4 bg-muted/30 rounded-r-md"
        >
          {formatInline(line.replace(/^>\s+/, ""))}
        </blockquote>
      );
      continue;
    }

    // Unordered lists
    if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
      elements.push(
        <li key={`li-${currentKey++}`} className="ml-6 list-disc text-foreground/90 my-1 leading-relaxed">
          {formatInline(line.trim().replace(/^[-*]\s+/, ""))}
        </li>
      );
      continue;
    }

    // Empty lines
    if (line.trim() === "") {
      continue;
    }

    // Standard paragraph
    elements.push(
      <p key={`p-${currentKey++}`} className="text-foreground/90 leading-relaxed my-3">
        {formatInline(line)}
      </p>
    );
  }

  // Flush any trailing code block
  if (inCodeBlock) {
    flushCodeBlock();
  }

  return <div className="space-y-2 text-foreground">{elements}</div>;
}

function CodeBlock({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-5 overflow-hidden rounded-xl border border-border bg-zinc-950 text-zinc-50 shadow-sm">
      <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/80 px-4 py-1.5 text-xs text-zinc-400">
        <span className="font-mono font-medium">{language || "plaintext"}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1 text-xs text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-zinc-100">
        <code>{code}</code>
      </pre>
    </div>
  );
}

// Format inline markdown (bold, italic, inline code, links)
function formatInline(text: string): React.ReactNode {
  // Regex to match inline markdown patterns: `code`, **bold**, *italic*, [link](url)
  const parts: React.ReactNode[] = [];
  const regex = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith("`") && token.endsWith("`")) {
      parts.push(
        <code
          key={`inline-code-${match.index}`}
          className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-primary font-semibold border border-border/50"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(
        <strong key={`bold-${match.index}`} className="font-semibold text-foreground">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("*") && token.endsWith("*")) {
      parts.push(
        <em key={`italic-${match.index}`} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith("[") && token.includes("](")) {
      const linkText = token.substring(1, token.indexOf("]("));
      const linkUrl = token.substring(token.indexOf("](") + 2, token.length - 1);
      parts.push(
        <a
          key={`link-${match.index}`}
          href={linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline hover:opacity-80 transition-opacity"
        >
          {linkText}
        </a>
      );
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return parts.length > 0 ? parts : text;
}
