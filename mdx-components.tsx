import defaultMdxComponents from 'fumadocs-ui/mdx';
import { CodeBlock } from '@/components/code-block';
import type { MDXComponents } from 'mdx/types';

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    pre: CodeBlock,
    ...components,
  };
}
