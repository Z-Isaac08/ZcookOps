'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

export type CodeBlockKind = 'command' | 'code' | 'output' | 'diagram' | 'file';

const KIND_STYLES: Record<CodeBlockKind, { title: string; header: string }> = {
  command: { title: 'Commande', header: 'bg-emerald-950/40 border-emerald-900/40 text-emerald-400' },
  code: { title: 'Code', header: 'bg-sky-950/40 border-sky-900/40 text-sky-400' },
  output: { title: 'Sortie', header: 'bg-slate-900/60 border-slate-800 text-slate-500' },
  diagram: { title: 'Schéma', header: 'bg-violet-950/30 border-violet-900/40 text-violet-400' },
  file: { title: 'Fichier', header: 'bg-amber-950/30 border-amber-900/40 text-amber-400' },
};

// Seules les sorties longues sont repliées : une commande ou un code doit rester lisible en entier.
const COLLAPSE_AFTER_LINES = 14;

export function CodeBlockFrame({
  kind,
  label,
  code,
  html,
}: {
  kind: CodeBlockKind;
  label: string | null;
  code: string;
  html: string;
}) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const collapsible = kind === 'output' && code.split(/\r?\n/).length > COLLAPSE_AFTER_LINES;
  const collapsed = collapsible && !expanded;
  const style = KIND_STYLES[kind];

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="not-prose relative group my-6 overflow-hidden rounded-lg border border-slate-800 bg-slate-950">
      <div
        className={`flex items-center justify-between border-b px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider ${style.header}`}
      >
        <span>{style.title}</span>
        <div className="flex items-center gap-3">
          {label && <span className="opacity-75 font-mono text-[10px]">{label}</span>}
          {kind !== 'diagram' && (
            <button
              onClick={handleCopy}
              className="p-1 rounded-sm hover:bg-white/10 transition-colors duration-150"
              title="Copier"
              aria-label="Copier le contenu du bloc"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-green-400" />
              ) : (
                <Copy className="w-3.5 h-3.5 opacity-70 hover:opacity-100" />
              )}
            </button>
          )}
        </div>
      </div>

      <div
        className={`w-full overflow-x-auto text-sm leading-6 ${collapsed ? 'max-h-72 overflow-y-hidden' : ''}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />

      {collapsed && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-slate-950 via-slate-950/80 to-transparent" />
      )}

      {collapsible && (
        <button
          type="button"
          onClick={() => setExpanded(prev => !prev)}
          className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-border/60 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-slate-200 shadow-lg backdrop-blur transition hover:bg-slate-800"
        >
          {expanded ? 'Afficher moins' : 'Afficher plus'}
        </button>
      )}
    </div>
  );
}
