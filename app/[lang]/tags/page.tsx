import { tagHref } from '@/components/TagList';
import { getAllTags } from '@/lib/content';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Techniques',
  description: 'Toutes les techniques, outils et plateformes couverts par les writeups ZNote.',
};

export default async function TagsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const tags = getAllTags(lang);

  return (
    <main className="container mx-auto px-4 py-12 grow max-w-5xl">
      <h1 className="text-4xl font-bold mb-4">Techniques</h1>
      <p className="text-muted-foreground text-lg mb-10">
        {tags.length} techniques, outils et plateformes, classés par nombre de contenus.
      </p>

      <div className="flex flex-wrap gap-2">
        {tags.map(({ tag, count }) => (
          <Link
            key={tag}
            href={tagHref(lang, tag)}
            className="flex items-center gap-2 rounded-full border border-border/60 bg-muted/40 px-3 py-1.5 text-sm hover:border-primary/50 hover:text-foreground text-muted-foreground transition-colors"
          >
            {tag}
            <span className="font-mono text-xs text-muted-foreground/70">{count}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
