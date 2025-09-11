import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function ChatBubble({ role, content }) {
  return (
    <div className={`chat-bubble ${role}`}>
      <div className="bubble markdown-body">
        <ReactMarkdown 
          remarkPlugins={[remarkGfm]}
          components={{
            // Custom table styling
            table: ({ children, ...props }) => (
              <div className="table-wrapper">
                <table {...props}>{children}</table>
              </div>
            ),
            // Enhanced heading styling
            h1: ({ children, ...props }) => (
              <h1 className="markdown-h1" {...props}>{children}</h1>
            ),
            h2: ({ children, ...props }) => (
              <h2 className="markdown-h2" {...props}>{children}</h2>
            ),
            h3: ({ children, ...props }) => (
              <h3 className="markdown-h3" {...props}>{children}</h3>
            ),
            // Enhanced list styling
            ul: ({ children, ...props }) => (
              <ul className="markdown-ul" {...props}>{children}</ul>
            ),
            ol: ({ children, ...props }) => (
              <ol className="markdown-ol" {...props}>{children}</ol>
            ),
            // Enhanced blockquote styling
            blockquote: ({ children, ...props }) => (
              <blockquote className="markdown-blockquote" {...props}>{children}</blockquote>
            ),
            // Enhanced code styling
            code: ({ children, className, ...props }) => {
              const isInline = !className;
              return isInline ? (
                <code className="markdown-inline-code" {...props}>{children}</code>
              ) : (
                <code className={className} {...props}>{children}</code>
              );
            }
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
}
