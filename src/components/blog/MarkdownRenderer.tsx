"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Check,
  Copy,
  Info,
  Lightbulb,
  AlertTriangle,
  Flame,
  ShieldAlert,
  ExternalLink,
  Link as LinkIcon,
  Maximize2,
  X,
} from "lucide-react";

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({
  content,
  className = "",
}) => {
  const [copiedCodeIndex, setCopiedCodeIndex] = useState<number | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);

  const handleCopyCode = (code: string, index: number) => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(code);
      setCopiedCodeIndex(index);
      setTimeout(() => setCopiedCodeIndex(null), 2000);
    }
  };

  // Pre-process and parse markdown into structured blocks
  const blocks = parseMarkdownBlocks(content);

  return (
    <div
      className={`w-full font-sans text-[#2D2A26] dark:text-[#E2DDD5] leading-relaxed space-y-6 ${className}`}
    >
      {blocks.map((block, idx) => (
        <React.Fragment key={idx}>
          {renderBlock(block, idx, {
            copiedCodeIndex,
            onCopyCode: handleCopyCode,
            onOpenLightbox: setLightboxImage,
          })}
        </React.Fragment>
      ))}

      {/* Image Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm cursor-zoom-out select-none"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-5xl max-h-[90vh] w-full h-full flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-2 right-2 p-2 bg-black/70 hover:bg-black text-white border border-white/20 rounded-full transition-colors z-10 cursor-pointer"
            >
              <X size={18} />
            </button>
            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src={lightboxImage.src}
                alt={lightboxImage.alt || "Lightbox image"}
                fill
                unoptimized
                className="object-contain"
              />
            </div>
            {lightboxImage.alt && (
              <p className="mt-2 text-center text-[12px] font-mono text-[#FAF8F5]/80 bg-black/60 px-4 py-1 border border-white/10">
                {lightboxImage.alt}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// ── Block Parsing Types & Logic ─────────────────────────────────

type MarkdownBlock =
  | { type: "h1"; text: string; id: string }
  | { type: "h2"; text: string; id: string }
  | { type: "h3"; text: string; id: string }
  | { type: "h4"; text: string; id: string }
  | { type: "code"; code: string; language: string }
  | { type: "alert"; alertType: "NOTE" | "TIP" | "IMPORTANT" | "WARNING" | "CAUTION"; text: string }
  | { type: "blockquote"; text: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "hr" }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "p"; text: string };

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function parseMarkdownBlocks(rawMarkdown: string): MarkdownBlock[] {
  if (!rawMarkdown) return [];

  const lines = rawMarkdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: MarkdownBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Skip empty lines
    if (line.trim() === "") {
      i++;
      continue;
    }

    // 1. Code block
    if (line.trim().startsWith("```")) {
      const language = line.trim().replace(/^```/, "").trim() || "plaintext";
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++; // skip closing ```
      blocks.push({
        type: "code",
        code: codeLines.join("\n"),
        language,
      });
      continue;
    }

    // 2. Horizontal Rule
    if (/^(\*\*\*|---|___)$/.test(line.trim())) {
      blocks.push({ type: "hr" });
      i++;
      continue;
    }

    // 3. Headings
    if (line.startsWith("#### ")) {
      const text = line.replace(/^####\s+/, "").trim();
      blocks.push({ type: "h4", text, id: slugify(text) });
      i++;
      continue;
    }
    if (line.startsWith("### ")) {
      const text = line.replace(/^###\s+/, "").trim();
      blocks.push({ type: "h3", text, id: slugify(text) });
      i++;
      continue;
    }
    if (line.startsWith("## ")) {
      const text = line.replace(/^##\s+/, "").trim();
      blocks.push({ type: "h2", text, id: slugify(text) });
      i++;
      continue;
    }
    if (line.startsWith("# ")) {
      const text = line.replace(/^#\s+/, "").trim();
      blocks.push({ type: "h1", text, id: slugify(text) });
      i++;
      continue;
    }

    // 4. GitHub Alert Callout (> [!NOTE])
    if (line.trim().startsWith("> [!")) {
      const match = line.trim().match(/^>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]/i);
      if (match) {
        const alertType = match[1].toUpperCase() as "NOTE" | "TIP" | "IMPORTANT" | "WARNING" | "CAUTION";
        const alertLines: string[] = [];
        i++;
        while (i < lines.length && lines[i].trim().startsWith(">")) {
          alertLines.push(lines[i].replace(/^>\s?/, ""));
          i++;
        }
        blocks.push({
          type: "alert",
          alertType,
          text: alertLines.join("\n").trim(),
        });
        continue;
      }
    }

    // 5. Blockquote
    if (line.trim().startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      blocks.push({
        type: "blockquote",
        text: quoteLines.join("\n").trim(),
      });
      continue;
    }

    // 6. Table
    if (line.includes("|") && line.trim().startsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].includes("|") && lines[i].trim().startsWith("|")) {
        tableLines.push(lines[i].trim());
        i++;
      }

      if (tableLines.length >= 2) {
        const parseRow = (r: string) =>
          r
            .split("|")
            .slice(1, -1)
            .map((c) => c.trim());

        const headers = parseRow(tableLines[0]);
        // line 1 is separator |---|---|
        const rows = tableLines.slice(2).map(parseRow);
        blocks.push({ type: "table", headers, rows });
        continue;
      }
    }

    // 7. Unordered List
    if (/^[-*+]\s+/.test(line.trim())) {
      const items: string[] = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*+]\s+/, ""));
        i++;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    // 8. Ordered List
    if (/^\d+\.\s+/.test(line.trim())) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    // 9. Image block: ![alt](url)
    const imgMatch = line.trim().match(/^!\[(.*?)\]\((.*?)\)$/);
    if (imgMatch) {
      blocks.push({
        type: "image",
        alt: imgMatch[1],
        src: imgMatch[2],
        caption: imgMatch[1],
      });
      i++;
      continue;
    }

    // 10. Normal Paragraph
    const pLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith(">") &&
      !lines[i].trim().startsWith("|") &&
      !/^[-*+]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^(\*\*\*|---|___)$/.test(lines[i].trim()) &&
      !/^!\[(.*?)\]\((.*?)\)$/.test(lines[i].trim())
    ) {
      pLines.push(lines[i].trim());
      i++;
    }

    if (pLines.length > 0) {
      blocks.push({
        type: "p",
        text: pLines.join(" "),
      });
    }
  }

  return blocks;
}

// ── Block Rendering ─────────────────────────────────────────────

interface RenderContext {
  copiedCodeIndex: number | null;
  onCopyCode: (code: string, idx: number) => void;
  onOpenLightbox: (img: { src: string; alt: string }) => void;
}

function renderBlock(block: MarkdownBlock, idx: number, ctx: RenderContext): React.ReactNode {
  switch (block.type) {
    case "h1":
      return (
        <h1
          id={block.id}
          className="group font-serif text-3xl sm:text-4xl font-bold text-[#121212] dark:text-[#FAF8F5] pt-6 pb-2 border-b border-[#121212]/15 dark:border-[#383530] flex items-center justify-between"
        >
          <span>{renderInlineText(block.text)}</span>
          <a
            href={`#${block.id}`}
            aria-label="Link to section"
            className="opacity-0 group-hover:opacity-100 text-[#B8860B] dark:text-[#D4AF37] transition-opacity"
          >
            <LinkIcon size={18} />
          </a>
        </h1>
      );

    case "h2":
      return (
        <h2
          id={block.id}
          className="group font-serif text-2xl sm:text-3xl font-bold text-[#121212] dark:text-[#FAF8F5] pt-6 pb-1.5 border-b border-[#121212]/10 dark:border-[#383530]/60 flex items-center justify-between"
        >
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#B8860B] dark:bg-[#D4AF37] rounded-full inline-block" />
            <span>{renderInlineText(block.text)}</span>
          </span>
          <a
            href={`#${block.id}`}
            aria-label="Link to section"
            className="opacity-0 group-hover:opacity-100 text-[#B8860B] dark:text-[#D4AF37] transition-opacity"
          >
            <LinkIcon size={16} />
          </a>
        </h2>
      );

    case "h3":
      return (
        <h3
          id={block.id}
          className="group font-serif text-xl sm:text-2xl font-bold text-[#121212] dark:text-[#FAF8F5] pt-4 flex items-center justify-between"
        >
          <span>{renderInlineText(block.text)}</span>
          <a
            href={`#${block.id}`}
            aria-label="Link to section"
            className="opacity-0 group-hover:opacity-100 text-[#B8860B] dark:text-[#D4AF37] transition-opacity"
          >
            <LinkIcon size={14} />
          </a>
        </h3>
      );

    case "h4":
      return (
        <h4
          id={block.id}
          className="font-mono text-[13px] sm:text-[14px] font-bold tracking-wider text-[#8B5A2B] dark:text-[#D4AF37] uppercase pt-2"
        >
          {renderInlineText(block.text)}
        </h4>
      );

    case "p":
      return (
        <p className="font-sans text-[15px] sm:text-[16px] text-[#332F2B] dark:text-[#D8D2C9] leading-[1.8]">
          {renderInlineText(block.text)}
        </p>
      );

    case "code": {
      const isCopied = ctx.copiedCodeIndex === idx;
      const lines = block.code.split("\n");

      return (
        <div className="relative my-6 rounded-xs border border-[#121212] dark:border-[#383530] bg-[#121214] text-[#FAF8F5] shadow-md overflow-hidden group">
          {/* Mac OS Window Header */}
          <div className="flex items-center justify-between px-4 py-2 bg-[#1A1A1E] border-b border-[#2D2D32] select-none">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
              <span className="ml-2 font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#9A9188]">
                {block.language}
              </span>
            </div>

            <button
              onClick={() => ctx.onCopyCode(block.code, idx)}
              className="flex items-center gap-1.5 px-2.5 py-1 bg-[#25252A] hover:bg-[#323238] border border-white/10 text-[10.5px] font-mono font-bold text-[#E5E0D8] transition-colors rounded-xs cursor-pointer"
              title="Copy code snippet"
            >
              {isCopied ? (
                <>
                  <Check size={12} className="text-[#4ADE80]" />
                  <span className="text-[#4ADE80]">COPIED</span>
                </>
              ) : (
                <>
                  <Copy size={12} />
                  <span>COPY</span>
                </>
              )}
            </button>
          </div>

          {/* Code Content with Line Numbers */}
          <div className="overflow-x-auto p-4 font-mono text-[12.5px] sm:text-[13px] leading-[1.7] text-[#EAE6DF]">
            <pre className="table w-full">
              {lines.map((line, lIdx) => (
                <div key={lIdx} className="table-row hover:bg-white/[0.03]">
                  <span className="table-cell pr-4 text-right select-none text-[#5A554E] text-[11px]">
                    {lIdx + 1}
                  </span>
                  <span className="table-cell whitespace-pre">{colorizeSyntax(line, block.language)}</span>
                </div>
              ))}
            </pre>
          </div>
        </div>
      );
    }

    case "alert": {
      const alertConfigs = {
        NOTE: {
          icon: Info,
          title: "NOTE",
          border: "border-blue-500/40 dark:border-blue-400/40",
          bg: "bg-blue-50/70 dark:bg-blue-950/20",
          text: "text-blue-900 dark:text-blue-200",
          badge: "bg-blue-600 text-white",
        },
        TIP: {
          icon: Lightbulb,
          title: "PRO TIP",
          border: "border-emerald-500/40 dark:border-emerald-400/40",
          bg: "bg-emerald-50/70 dark:bg-emerald-950/20",
          text: "text-emerald-900 dark:text-emerald-200",
          badge: "bg-emerald-600 text-white",
        },
        IMPORTANT: {
          icon: ShieldAlert,
          title: "IMPORTANT",
          border: "border-purple-500/40 dark:border-purple-400/40",
          bg: "bg-purple-50/70 dark:bg-purple-950/20",
          text: "text-purple-900 dark:text-purple-200",
          badge: "bg-purple-600 text-white",
        },
        WARNING: {
          icon: AlertTriangle,
          title: "WARNING",
          border: "border-amber-500/40 dark:border-amber-400/40",
          bg: "bg-amber-50/70 dark:bg-amber-950/20",
          text: "text-amber-900 dark:text-amber-200",
          badge: "bg-amber-600 text-white",
        },
        CAUTION: {
          icon: Flame,
          title: "CRITICAL CAUTION",
          border: "border-red-500/40 dark:border-red-400/40",
          bg: "bg-red-50/70 dark:bg-red-950/20",
          text: "text-red-900 dark:text-red-200",
          badge: "bg-red-600 text-white",
        },
      }[block.alertType];

      const IconComponent = alertConfigs.icon;

      return (
        <div
          className={`p-4 sm:p-5 border-l-4 ${alertConfigs.border} ${alertConfigs.bg} rounded-r-xs my-6 space-y-2 shadow-2xs`}
        >
          <div className="flex items-center gap-2">
            <span className={`px-2 py-0.5 font-mono text-[9.5px] font-bold tracking-widest uppercase rounded-xs ${alertConfigs.badge} flex items-center gap-1`}>
              <IconComponent size={12} />
              <span>{alertConfigs.title}</span>
            </span>
          </div>
          <div className={`font-sans text-[14px] sm:text-[14.5px] leading-relaxed ${alertConfigs.text}`}>
            {renderInlineText(block.text)}
          </div>
        </div>
      );
    }

    case "blockquote":
      return (
        <blockquote className="border-l-3 border-[#B8860B] dark:border-[#D4AF37] pl-5 py-2 my-5 italic font-serif text-[16px] sm:text-[18px] text-[#4A453E] dark:text-[#C5BEB4] bg-[#FAF8F5]/60 dark:bg-[#1C1C1F]/40">
          {renderInlineText(block.text)}
        </blockquote>
      );

    case "table":
      return (
        <div className="my-6 overflow-x-auto border border-[#121212]/20 dark:border-[#383530] rounded-xs shadow-2xs">
          <table className="w-full text-left font-sans text-[13.5px] sm:text-[14px]">
            <thead className="bg-[#EBE4DE] dark:bg-[#1E1E22] border-b border-[#121212]/20 dark:border-[#383530]">
              <tr>
                {block.headers.map((h, hIdx) => (
                  <th
                    key={hIdx}
                    className="px-4 py-3 font-mono font-bold text-[11px] sm:text-[12px] uppercase tracking-wider text-[#121212] dark:text-[#FAF8F5]"
                  >
                    {renderInlineText(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#121212]/10 dark:divide-[#383530]/60 bg-[#FAF8F5] dark:bg-[#141416]">
              {block.rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="hover:bg-[#EAE4D9]/40 dark:hover:bg-[#1E1E22]/60 transition-colors"
                >
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-3 text-[#2D2A26] dark:text-[#D8D2C9]">
                      {renderInlineText(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "ul":
      return (
        <ul className="space-y-2.5 my-4 pl-2 font-sans text-[15px] sm:text-[15.5px] text-[#332F2B] dark:text-[#D8D2C9]">
          {block.items.map((item, iIdx) => (
            <li key={iIdx} className="flex items-start gap-2.5">
              <span className="text-[#B8860B] dark:text-[#D4AF37] font-mono text-[14px] select-none mt-0.5">
                ✦
              </span>
              <span className="flex-1 leading-relaxed">{renderInlineText(item)}</span>
            </li>
          ))}
        </ul>
      );

    case "ol":
      return (
        <ol className="space-y-2.5 my-4 pl-2 font-sans text-[15px] sm:text-[15.5px] text-[#332F2B] dark:text-[#D8D2C9]">
          {block.items.map((item, iIdx) => (
            <li key={iIdx} className="flex items-start gap-2.5">
              <span className="font-mono text-[11.5px] font-bold text-[#8B5A2B] dark:text-[#D4AF37] bg-[#B8860B]/10 dark:bg-[#D4AF37]/15 px-1.5 py-0.5 rounded-xs mt-0.5 select-none">
                {String(iIdx + 1).padStart(2, "0")}.
              </span>
              <span className="flex-1 leading-relaxed">{renderInlineText(item)}</span>
            </li>
          ))}
        </ol>
      );

    case "image":
      return (
        <figure className="my-7 space-y-2">
          <div
            onClick={() => ctx.onOpenLightbox({ src: block.src, alt: block.alt })}
            className="relative w-full aspect-[16/9] border border-[#121212]/20 dark:border-[#383530] bg-black/5 dark:bg-black/30 overflow-hidden rounded-xs cursor-zoom-in group"
          >
            <Image
              src={block.src}
              alt={block.alt || "Article illustration"}
              fill
              unoptimized
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="px-3 py-1 bg-black/75 text-white font-mono text-[10.5px] font-bold tracking-widest uppercase flex items-center gap-1.5">
                <Maximize2 size={12} />
                <span>EXPAND IMAGE</span>
              </span>
            </div>
          </div>
          {block.caption && (
            <figcaption className="text-center font-mono text-[11px] text-[#6B655D] dark:text-[#9A9188] italic">
              Fig: {block.caption}
            </figcaption>
          )}
        </figure>
      );

    case "hr":
      return (
        <div className="relative py-6 flex items-center justify-center">
          <div className="w-full border-t border-[#121212]/15 dark:border-[#383530]" />
          <span className="absolute px-3 bg-[#FAF8F5] dark:bg-[#18181A] font-mono text-[10px] text-[#B8860B] dark:text-[#D4AF37]">
            ✦ ✦ ✦
          </span>
        </div>
      );

    default:
      return null;
  }
}

// ── Inline Text Parser (Bold, Italic, Code, Links) ──────────────

function renderInlineText(text: string): React.ReactNode {
  if (!text) return "";

  // Split by inline markdown tokens: `code`, **bold**, *italic*, [link](url)
  const tokens: React.ReactNode[] = [];
  const regex = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.substring(lastIndex, match.index));
    }

    const token = match[0];

    // Inline Code: `code`
    if (token.startsWith("`") && token.endsWith("`")) {
      tokens.push(
        <code
          key={match.index}
          className="px-1.5 py-0.5 bg-[#EAE4D9] dark:bg-[#252528] text-[#991B1B] dark:text-[#F87171] border border-[#121212]/15 dark:border-[#383530] font-mono text-[12.5px] rounded-xs font-semibold"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    // Bold: **text**
    else if (token.startsWith("**") && token.endsWith("**")) {
      tokens.push(
        <strong key={match.index} className="font-bold text-[#121212] dark:text-[#FAF8F5]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    // Italic: *text*
    else if (token.startsWith("*") && token.endsWith("*")) {
      tokens.push(
        <em key={match.index} className="italic font-serif">
          {token.slice(1, -1)}
        </em>
      );
    }
    // Link: [text](url)
    else if (token.startsWith("[") && token.includes("](")) {
      const linkMatch = token.match(/^\[(.*?)\]\((.*?)\)$/);
      if (linkMatch) {
        const linkText = linkMatch[1];
        const linkUrl = linkMatch[2];
        const isExternal = linkUrl.startsWith("http");

        tokens.push(
          <a
            key={match.index}
            href={linkUrl}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="inline-flex items-center gap-0.5 text-[#B8860B] dark:text-[#D4AF37] underline decoration-[#B8860B]/40 hover:decoration-[#B8860B] font-semibold transition-colors"
          >
            <span>{linkText}</span>
            {isExternal && <ExternalLink size={11} className="inline ml-0.5" />}
          </a>
        );
      }
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    tokens.push(text.substring(lastIndex));
  }

  return tokens.length > 0 ? tokens : text;
}

// ── Simple Syntax Token Highlighting ────────────────────────────

function colorizeSyntax(line: string, language: string): React.ReactNode {
  // Common keywords regex
  const keywordRegex = /\b(const|let|var|function|return|import|export|from|async|await|class|interface|type|extends|implements|if|else|switch|case|break|try|catch|finally|throw|new|typeof|instanceof|public|private|protected|readonly|SELECT|FROM|WHERE|JOIN|GROUP BY|ORDER BY|INSERT INTO|VALUES|UPDATE|SET|DELETE|BEGIN|COMMIT|ROLLBACK|TRANSACTION|ISOLATION LEVEL|FOR UPDATE)\b/g;
  const stringRegex = /(".*?"|'.*?'|`.*?`)/g;

  // Render comments in gray
  if (line.trim().startsWith("//") || line.trim().startsWith("--")) {
    return <span className="text-[#7A746B] italic">{line}</span>;
  }

  const tokens = line.split(/(\s+|[(),;{}[\]])/);

  return (
    <span>
      {tokens.map((token, i) => {
        if (token.match(keywordRegex)) {
          return (
            <span key={i} className="text-[#C084FC] dark:text-[#C084FC] font-semibold">
              {token}
            </span>
          );
        }
        if (token.match(stringRegex)) {
          return (
            <span key={i} className="text-[#4ADE80]">
              {token}
            </span>
          );
        }
        if (token.match(/^(true|false|null|undefined|\d+)$/)) {
          return (
            <span key={i} className="text-[#F59E0B]">
              {token}
            </span>
          );
        }
        if (token.startsWith("@") || token.match(/^[A-Z][a-zA-Z0-9]+$/)) {
          return (
            <span key={i} className="text-[#60A5FA]">
              {token}
            </span>
          );
        }
        return <span key={i}>{token}</span>;
      })}
    </span>
  );
}
