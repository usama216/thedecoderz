import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * Renders article Markdown. Raw HTML in the Markdown is ignored and unsafe
 * link protocols are stripped (react-markdown defaults), so editor input
 * cannot inject scripts. Used by the public article page and the editor preview.
 */

const components: Components = {
  a({ href, children }) {
    const external = href?.startsWith("http");
    return (
      <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  },
  img({ src, alt }) {
    if (typeof src !== "string" || !src) return null;
    return (
      // Article images come from many hosts, so a plain lazy <img> is used here.
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt ?? ""} loading="lazy" decoding="async" />
    );
  },
  // The page already has the <h1>; keep article headings below it.
  h1: ({ children }) => <h2>{children}</h2>,
  table: ({ children }) => (
    <div className="overflow-x-auto">
      <table>{children}</table>
    </div>
  ),
};

export function Markdown({ children }: { children: string }) {
  return (
    <div className="article-body">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
