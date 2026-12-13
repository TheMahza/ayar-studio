import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
export function Prose({ text }: { text: string }) {
  return (
    <div className="prose">
      <Markdown
        remarkPlugins={[remarkGfm]}
        skipHtml
        components={{
          img: ({ src, alt }) =>
            typeof src === "string" &&
            /^\/(api\/pictures|stills)\//.test(src) ? (
              <img src={src} alt={alt || ""} loading="lazy" />
            ) : (
              <em>{alt || "تصویر پیوست نشده"}</em>
            ),
        }}
      >
        {text}
      </Markdown>
    </div>
  );
}
