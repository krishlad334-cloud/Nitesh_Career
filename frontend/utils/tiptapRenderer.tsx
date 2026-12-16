import React from "react";
import { resolveAssetUrl } from "@/lib/api";

interface TiptapMark {
  type: string;
  attrs?: Record<string, unknown>;
}

interface TiptapNode {
  type: string;
  attrs?: Record<string, unknown>;
  content?: TiptapNode[];
  marks?: TiptapMark[];
  text?: string;
}

function renderTextWithMarks(node: TiptapNode, key: string): React.ReactNode {
  let content: React.ReactNode = node.text || "";
  if (!node.marks || node.marks.length === 0) return content;

  for (const mark of node.marks) {
    if (mark.type === "bold") {
      content = <strong key={`${key}-b`}>{content}</strong>;
    } else if (mark.type === "italic") {
      content = <em key={`${key}-i`}>{content}</em>;
    } else if (mark.type === "underline") {
      content = <u key={`${key}-u`}>{content}</u>;
    } else if (mark.type === "link") {
      const href = String(mark.attrs?.href || "#");
      content = (
        <a
          key={`${key}-a`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {content}
        </a>
      );
    }
  }
  return content;
}

function renderNode(node: TiptapNode, key: string): React.ReactNode {
  const children = node.content?.map((child, idx) =>
    renderNode(child, `${key}-${idx}`)
  );

  const textAlign = node.attrs?.textAlign as
    | "left"
    | "center"
    | "right"
    | "justify"
    | undefined;
  const style = textAlign ? { textAlign } : undefined;

  switch (node.type) {
    case "doc":
      return <>{children}</>;
    case "text":
      return renderTextWithMarks(node, key);
    case "paragraph":
      return (
        <p key={key} style={style}>
          {children && children.length > 0 ? children : <br />}
        </p>
      );
    case "heading": {
      const level = Number(node.attrs?.level || 2);
      if (level === 1) return <h1 key={key} style={style}>{children}</h1>;
      if (level === 3) return <h3 key={key} style={style}>{children}</h3>;
      return <h2 key={key} style={style}>{children}</h2>;
    }
    case "bulletList":
      return <ul key={key}>{children}</ul>;
    case "orderedList":
      return <ol key={key}>{children}</ol>;
    case "listItem":
      return <li key={key}>{children}</li>;
    case "blockquote":
      return <blockquote key={key}>{children}</blockquote>;
    case "hardBreak":
      return <br key={key} />;
    case "horizontalRule":
      return <hr key={key} className="my-8 border-[#E2E8F0]" />;
    case "image": {
      const src = resolveAssetUrl(String(node.attrs?.src || ""));
      const alt = String(node.attrs?.alt || "Article illustration");
      const title = node.attrs?.title ? String(node.attrs.title) : "";
      if (!src) return null;
      return (
        <figure key={key} className="my-6">
          <img src={src} alt={alt} className="w-full rounded-xl border border-[#E2E8F0]" />
          {(title || alt) && (
            <figcaption className="mt-2 text-center text-xs text-[#64748B]">
              {title || alt}
            </figcaption>
          )}
        </figure>
      );
    }
    default:
      return <div key={key}>{children}</div>;
  }
}

export function TiptapContentRenderer({
  contentJson,
}: {
  contentJson: Record<string, unknown> | null | undefined;
}) {
  if (!contentJson || typeof contentJson !== "object") {
    return null;
  }
  return (
    <div className="editorial-prose">
      {renderNode(contentJson as unknown as TiptapNode, "root")}
    </div>
  );
}
