// Source unique des catégories de contenu (dossiers de content/).
// L'ordre est celui de la navigation. Garder la liste synchronisée avec
// `categories` dans scripts/generate-index.js.
export const CATEGORIES = [
  { id: 'ctf', label: 'CTF & Challenges' },
  { id: 'pentest-labs', label: 'Labs Pentest' },
  { id: 'playbooks', label: 'Playbooks' },
  { id: 'off-log', label: 'Off-Log' },
] as const;

export const CATEGORY_IDS: string[] = CATEGORIES.map(c => c.id);

export function categoryLabel(id: string): string {
  return CATEGORIES.find(c => c.id === id)?.label ?? id;
}
