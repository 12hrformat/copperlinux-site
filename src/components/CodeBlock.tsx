import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  label?: string;
  surface?: 'dark' | 'light';
}

export function CodeBlock({ code, label, surface = 'dark' }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const containerClass =
    surface === 'dark'
      ? 'border-[#262A35] bg-[#090B10] text-[#F1E8DC]'
      : 'border-[#C9BBA7] bg-[#14171F] text-[#F1E8DC]';

  return (
    <div className={`overflow-hidden rounded-sm border ${containerClass}`}>
      <div className="flex items-center justify-between border-b border-[#262A35] bg-[#12151D] px-4 py-2">
        <span className="font-mono text-xs text-[#89919D]">
          {label || 'Shell'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code to clipboard"
          className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-sm px-2 py-1 text-xs font-medium text-[#D6CFC5] transition-colors hover:bg-[#1F2330] hover:text-[#F1E8DC]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#54B6A6]" aria-hidden="true" />
              <span className="text-[#54B6A6]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-relaxed text-[#E9E2D7]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
