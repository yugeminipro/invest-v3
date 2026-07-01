import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';

interface Props {
  content: string;
}

const MarkdownRenderer: React.FC<Props> = ({ content }) => {
  return (
    <div className="prose prose-sm dark:prose-invert max-w-none
      prose-headings:font-serif prose-headings:text-stone-800 dark:prose-headings:text-stone-100
      prose-p:text-stone-600 dark:prose-p:text-stone-300 prose-p:leading-relaxed
      prose-strong:text-amber-600 dark:prose-strong:text-amber-400
      prose-a:text-amber-600 dark:prose-a:text-amber-400 hover:prose-a:text-amber-500
      prose-blockquote:border-amber-500/30 prose-blockquote:text-stone-500 dark:prose-blockquote:text-stone-400
      prose-code:text-amber-700 dark:prose-code:text-amber-300 prose-code:bg-amber-50 dark:prose-code:bg-amber-950/30 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-xs
      prose-table:text-sm
      prose-th:bg-stone-100 dark:prose-th:bg-stone-800 prose-th:px-3 prose-th:py-2
      prose-td:px-3 prose-td:py-2
      prose-li:text-stone-600 dark:prose-li:text-stone-300
      prose-hr:border-stone-200 dark:prose-hr:border-stone-700
    ">
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;
