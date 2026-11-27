// Site uniquement en français pour l'instant (aucun contenu traduit).
// dictionaries/en.json est conservé pour une future version anglaise :
// l'ajouter ici et dans `dictionaries` suffira à la réactiver.
export const locales = ['fr'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'fr';

const dictionaries = {
  fr: () => import('@/dictionaries/fr.json').then((module) => module.default),
};

export const getDictionary = async (locale: Locale) => {
  const loader = dictionaries[locale] ?? dictionaries[defaultLocale];
  return loader();
};
