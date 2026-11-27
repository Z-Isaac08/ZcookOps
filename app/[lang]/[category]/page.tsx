import { FolderCard } from '@/components/FolderCard';
import { WriteupCard } from '@/components/WriteupCard';
import { CATEGORY_IDS, categoryLabel } from '@/lib/categories';
import { getAllWriteups, getWriteupsByCategory } from '@/lib/content';
import { Locale, defaultLocale, getDictionary } from '@/lib/i18n';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  const used = new Set(getAllWriteups(defaultLocale).map(w => w.category));
  return CATEGORY_IDS.filter(id => used.has(id)).map(category => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; category: string }>;
}): Promise<Metadata> {
  const { lang, category } = (await params) as { lang: Locale; category: string };
  const dict = await getDictionary(lang);
  const info: Record<string, { title: string; description: string }> = {
    ctf: dict.home.categories.ctf,
    'pentest-labs': dict.home.categories.pentest,
    playbooks: dict.home.categories.playbooks,
    'off-log': dict.home.categories.offlog,
  };
  if (!info[category]) return {};
  return {
    title: info[category].title,
    description: info[category].description,
    alternates: { canonical: `/${lang}/${category}` },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ lang: string; category: string }>;
}) {
  const { lang, category } = (await params) as { lang: Locale; category: string };

  if (!CATEGORY_IDS.includes(category)) {
    notFound();
  }

  const items = getWriteupsByCategory(category, lang);

  return (
    <main className="container mx-auto px-4 py-12 grow max-w-7xl">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">{categoryLabel(category)}</h1>

        <p className="text-muted-foreground text-lg">
          {items.length} {lang === 'fr' ? 'éléments disponibles' : 'items available'}.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed rounded-xl">
          <p className="text-muted-foreground">
            {lang === 'fr'
              ? 'Aucun contenu trouvé dans cette catégorie.'
              : 'No content found in this category.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(item =>
            item.isFolder ? (
              <FolderCard key={item.slug} folder={item} lang={lang} />
            ) : (
              <WriteupCard key={item.slug} writeup={item} lang={lang} />
            )
          )}
        </div>
      )}
    </main>
  );
}

