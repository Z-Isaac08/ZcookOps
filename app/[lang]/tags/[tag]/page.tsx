import { WriteupCard } from '@/components/WriteupCard';
import { getAllTags, getItemsByTag } from '@/lib/content';
import { defaultLocale } from '@/lib/i18n';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

type Params = Promise<{ lang: string; tag: string }>;

export function generateStaticParams() {
  return getAllTags(defaultLocale).map(({ tag }) => ({ tag }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, tag } = await params;
  const name = decodeURIComponent(tag);
  return {
    title: name,
    description: `Tous les writeups et playbooks ZNote qui utilisent ${name}.`,
    alternates: { canonical: `/${lang}/tags/${tag}` },
  };
}

export default async function TagPage({ params }: { params: Params }) {
  const { lang, tag } = await params;
  const name = decodeURIComponent(tag);
  const items = getItemsByTag(lang, name);

  if (items.length === 0) notFound();

  return (
    <main className="container mx-auto px-4 py-12 grow max-w-7xl">
      <div className="mb-12">
        <Link href={`/${lang}/tags`} className="text-sm text-muted-foreground hover:text-foreground">
          ← Toutes les techniques
        </Link>
        <h1 className="text-4xl font-bold mt-4 mb-4">{name}</h1>
        <p className="text-muted-foreground text-lg">
          {items.length} {items.length > 1 ? 'contenus utilisent' : 'contenu utilise'} ce tag.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(item => (
          <WriteupCard key={`${item.folderSlug ?? ''}/${item.slug}`} writeup={item} lang={lang} />
        ))}
      </div>
    </main>
  );
}
