import { Tag } from 'lucide-react';
import Link from 'next/link';

export function tagHref(lang: string, tag: string) {
  return `/${lang}/tags/${encodeURIComponent(tag)}`;
}

// Tags d'un article ou d'un dossier, chacun menant à la page qui liste
// tous les contenus partageant ce tag.
export function TagList({ tags, lang }: { tags: string[]; lang: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map(tag => (
        <Link
          key={tag}
          href={tagHref(lang, tag)}
          className="flex items-center text-xs bg-muted px-3 py-1.5 rounded-full text-muted-foreground border border-border/40 hover:text-foreground hover:border-primary/40 transition-colors"
        >
          <Tag className="w-3 h-3 mr-2 text-primary/60" />
          {tag}
        </Link>
      ))}
    </div>
  );
}
