'use client';
import { CodeBlock as Base, Pre, type CodeBlockProps } from 'fumadocs-ui/components/codeblock';
import { Check, Clipboard } from 'lucide-react';
import { useEffect, useRef, useState, type MouseEvent } from 'react';

// Some browsers never settle the clipboard promise.
const COPY_TIMEOUT = 3000;

// The Fumadocs copy button reports success without waiting for the clipboard.
export function CodeBlock({ children, ...props }: CodeBlockProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const latestCopy = useRef(0);

  useEffect(() => {
    if (status !== 'copied') return;
    const timeout = setTimeout(() => setStatus('idle'), 1500);
    return () => clearTimeout(timeout);
  }, [status]);

  const copy = async (event: MouseEvent<HTMLButtonElement>) => {
    const text = event.currentTarget.closest('figure')?.querySelector('pre')?.textContent ?? '';
    const id = ++latestCopy.current;
    const showResult = (result: 'copied' | 'failed') => {
      if (id === latestCopy.current) setStatus(result);
    };

    setStatus('idle');
    const timeout = setTimeout(() => showResult('failed'), COPY_TIMEOUT);
    try {
      await navigator.clipboard.writeText(text);
      showResult('copied');
    } catch {
      showResult('failed');
    } finally {
      clearTimeout(timeout);
    }
  };

  return (
    <Base
      {...props}
      allowCopy={false}
      Actions={({ className }) => (
        <>
          <div className={className}>
            <button
              type="button"
              aria-label={status === 'copied' ? 'Copied Text' : 'Copy Text'}
              onClick={copy}
              className="inline-flex rounded-md p-1 transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current [&_svg]:size-4"
            >
              {status === 'copied' ? <Check /> : <Clipboard />}
            </button>
          </div>
          <p role="status" className="pl-4 pr-12 text-xs">
            {status === 'failed' && (
              <span className="block pt-3">Couldn’t copy. Select the command and copy it manually.</span>
            )}
          </p>
        </>
      )}
    >
      <Pre>{children}</Pre>
    </Base>
  );
}
