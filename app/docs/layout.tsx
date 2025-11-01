import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import { title } from 'process';

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <DocsLayout tree={{ name: '', children: [] }} {...baseOptions()} nav={{ title: "ESYT" }} >
      {children}
    </DocsLayout>
  );
}
