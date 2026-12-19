import React from 'react';

export interface LexicalNode {
  type?: string;
  text?: string;
  format?: number;
  tag?: string;
  listType?: string;
  fields?: {
    url?: string;
    newTab?: boolean;
  };
  children?: LexicalNode[];
}

export interface LexicalContent {
  root?: {
    children?: LexicalNode[];
  };
}

const TextNode = ({ node }: { node: LexicalNode }) => {
  let text: React.ReactNode = node.text ?? '';
  const fmt = node.format ?? 0;
  if (fmt & 1) text = <strong>{text}</strong>;
  if (fmt & 2) text = <em>{text}</em>;
  if (fmt & 8) text = <u>{text}</u>;
  if (fmt & 16) text = <code>{text}</code>;
  return <>{text}</>;
};

const NodeRenderer = ({ node }: { node: LexicalNode }) => {
  if (node.type === 'text') return <TextNode node={node} />;

  const children = node.children?.map((child, i) => <NodeRenderer key={i} node={child} />);

  switch (node.type) {
    case 'paragraph':
      if (!children || children.length === 0) return <br />;
      return <p className="mb-4 text-gray-700 leading-relaxed">{children}</p>;
    case 'heading': {
      const rawTag = (node.tag as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6') || 'h2';
      // Map Lexical h1 to h2 so pages retain a single top-level <h1>
      const Tag: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' = rawTag === 'h1' ? 'h2' : rawTag;
      const classes: Record<'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6', string> = {
        h1: 'text-2xl font-bold mb-5 mt-8 text-apple-ink',
        h2: 'text-2xl font-bold mb-4 mt-6 text-apple-ink',
        h3: 'text-xl font-bold mb-4 mt-6 text-apple-ink',
        h4: 'text-lg font-bold mb-2 mt-4 text-apple-ink',
        h5: 'text-base font-bold mb-2 mt-4 text-apple-ink',
        h6: 'text-sm font-bold mb-2 mt-4 text-apple-ink',
      };
      return <Tag className={classes[Tag] || classes.h2}>{children}</Tag>;
    }
    case 'quote':
      return (
        <blockquote className="border-l-4 border-[#0055CC] pl-4 py-2 italic my-6 text-apple-ink-muted-80 bg-gray-50">
          {children}
        </blockquote>
      );
    case 'list':
      if (node.listType === 'number') {
        return <ol className="list-decimal list-outside ml-6 mb-6 space-y-2">{children}</ol>;
      }
      return <ul className="list-disc list-outside ml-6 mb-6 space-y-2">{children}</ul>;
    case 'listitem':
      return <li className="text-gray-700 leading-relaxed">{children}</li>;
    case 'link':
      return (
        <a
          href={node.fields?.url}
          className="text-[#0055CC] hover:underline"
          target={node.fields?.newTab ? '_blank' : undefined}
          rel={node.fields?.newTab ? 'noopener noreferrer' : undefined}
        >
          {children}
          {node.fields?.newTab && <span className="sr-only"> (새 창 열림)</span>}
        </a>
      );
    default:
      return <>{children}</>;
  }
};

export const RichTextRenderer = ({ content }: { content: unknown }) => {
  const lexical = content as LexicalContent | null | undefined;
  if (!lexical?.root?.children) {
    if (typeof content === 'string') {
      return <p className="mb-4 text-gray-700 leading-relaxed whitespace-pre-wrap">{content}</p>;
    }
    return null;
  }

  return (
    <div className="w-full break-words">
      {lexical.root.children.map((child, i) => (
        <NodeRenderer key={i} node={child} />
      ))}
    </div>
  );
};
