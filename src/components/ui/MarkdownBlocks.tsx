import React from "react";

interface MarkdownBlocksProps {
  content: string;
}

function renderInlineCode(text: string): React.ReactNode[] {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={idx}
          className="rounded-[6px] border border-[#2c2c30] bg-[#161618]/90 px-1.5 py-0.5 font-mono text-[12.5px] text-[#ededed]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

export function MarkdownBlocks({ content }: MarkdownBlocksProps) {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();

    if (!line) {
      i += 1;
      continue;
    }

    const imageMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imageMatch) {
      const alt = imageMatch[1].trim();
      const rawSrc = imageMatch[2].trim();
      const isSafe =
        (rawSrc.startsWith("/images/blogs/") && !rawSrc.includes("..")) ||
        rawSrc.startsWith("https://") ||
        rawSrc.startsWith("http://");
      if (isSafe) {
        blocks.push(
          <figure key={`img-${i}`} className="my-6 overflow-hidden rounded-[12px] border border-[#262626]">
            <img
              src={rawSrc}
              alt={alt}
              loading="lazy"
              className="block max-h-[420px] w-full object-cover"
            />
            {alt && (
              <figcaption className="border-t border-[#262626] bg-[#111112]/88 px-3.5 py-2 font-mono text-[11px] text-[#8a8a8a]">
                {alt}
              </figcaption>
            )}
          </figure>
        );
      }
      i += 1;
      continue;
    }

    if (line.startsWith("```")) {
      const lang = line.slice(3).trim().toLowerCase() || "code";
      const isDiagram = lang === "diagram" || lang === "ascii" || lang === "flow";
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push(
        <div
          key={`code-${i}`}
          className={`surface-card my-6 overflow-hidden rounded-[12px] border ${
            isDiagram ? "border-[#34343a]" : "border-[#262626]"
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#262626]/80 px-3.5 py-2 font-mono text-[11px] text-[#8a8a8a]">
            <span className="uppercase tracking-wider">
              {isDiagram ? "diagram" : lang}
            </span>
            <span className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3a3a40]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#3a3a40]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#52525b]" />
            </span>
          </div>
          <pre
            className={`overflow-x-auto p-4 font-mono text-[12px] ${
              isDiagram
                ? "leading-[1.55] tracking-normal text-[#f4f1ea]"
                : "leading-relaxed text-[#ededed]"
            }`}
          >
            <code>{codeLines.join("\n")}</code>
          </pre>
        </div>
      );
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push(
        <h3 key={`h3-${i}`} className="mt-7 mb-2.5 text-[17px] font-semibold tracking-tight text-[#ededed]">
          {renderInlineCode(line.slice(4))}
        </h3>
      );
      i += 1;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push(
        <h2 key={`h2-${i}`} className="mt-8 mb-3 text-[20px] font-semibold tracking-tight text-[#ededed]">
          {renderInlineCode(line.slice(3))}
        </h2>
      );
      i += 1;
      continue;
    }

    if (line.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quoteLines.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push(
        <blockquote
          key={`bq-${i}`}
          className="surface-card my-6 rounded-[10px] border border-[#262626] border-l-2 border-l-[#ededed] px-4 py-3 font-mono text-[12.5px] leading-relaxed text-[#c4c4c4]"
        >
          {renderInlineCode(quoteLines.join(" "))}
        </blockquote>
      );
      continue;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      const items: string[] = [];
      while (i < lines.length && (lines[i].trim().startsWith("- ") || lines[i].trim().startsWith("* "))) {
        items.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push(
        <ul key={`ul-${i}`} className="my-4 list-disc space-y-2 pl-5 text-[14.5px] leading-relaxed text-[#a1a1a1]">
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineCode(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s/, ""));
        i += 1;
      }
      blocks.push(
        <ol key={`ol-${i}`} className="my-4 list-decimal space-y-2 pl-5 text-[14.5px] leading-relaxed text-[#a1a1a1]">
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineCode(item)}</li>
          ))}
        </ol>
      );
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("> ") &&
      !lines[i].trim().startsWith("- ") &&
      !lines[i].trim().startsWith("* ") &&
      !lines[i].trim().startsWith("```") &&
      !/^\d+\.\s/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    blocks.push(
      <p key={`p-${i}`} className="my-4 text-[14.5px] leading-[1.75] text-[#a1a1a1]">
        {renderInlineCode(paraLines.join(" "))}
      </p>
    );
  }

  return <div>{blocks}</div>;
}
