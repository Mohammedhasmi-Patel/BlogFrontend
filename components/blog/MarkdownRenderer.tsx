"use client";

import React from "react";
import CodeBlock from "@/components/blog/CodeBlock";

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  if (!content) return null;

  if (content.startsWith("<") && content.includes("</")) {
    return (
      <div
        className="prose prose-neutral dark:prose-invert max-w-none text-foreground leading-relaxed space-y-4"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }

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
      elements.push(<CodeBlock key={`code-${currentKey++}`} language={lang} code={codeText} />);
      codeBlockLines = [];
      codeBlockLanguage = "";
      inCodeBlock = false;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.trim().startsWith("```")) {
      if (inCodeBlock) flushCodeBlock();
      else {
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

    if (line.startsWith("> ")) {
      elements.push(
        <blockquote key={`quote-${currentKey++}`} className="border-l-4 border-primary pl-4 py-1 italic text-muted-foreground my-4 bg-muted/30 rounded-r-md">
          {formatInline(line.replace(/^>\s+/, ""))}
        </blockquote>
      );
      continue;
    }

    if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
      elements.push(
        <li key={`li-${currentKey++}`} className="ml-6 list-disc text-foreground/90 my-1 leading-relaxed">
          {formatInline(line.trim().replace(/^[-*]\s+/, ""))}
        </li>
      );
      continue;
    }

    if (line.trim() === "") continue;

    elements.push(
      <p key={`p-${currentKey++}`} className="text-foreground/90 leading-relaxed my-3">
        {formatInline(line)}
      </p>
    );
  }

  if (inCodeBlock) flushCodeBlock();

  return <div className="space-y-2 text-foreground">{elements}</div>;
}

function formatInline(text: string): React.ReactNode {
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
        <code key={`inline-code-${match.index}`} className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-primary font-semibold border border-border/50">
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(<strong key={`bold-${match.index}`} className="font-semibold text-foreground">{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("*") && token.endsWith("*")) {
      parts.push(<em key={`italic-${match.index}`} className="italic">{token.slice(1, -1)}</em>);
    } else if (token.startsWith("[") && token.includes("](")) {
      const linkText = token.substring(1, token.indexOf("]("));
      const linkUrl = token.substring(token.indexOf("](") + 2, token.length - 1);
      parts.push(
        <a key={`link-${match.index}`} href={linkUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline hover:opacity-80 transition-opacity">
          {linkText}
        </a>
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) parts.push(text.substring(lastIndex));
  return parts.length > 0 ? parts : text;
}
