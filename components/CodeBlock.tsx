import { codeToHtml, type ShikiTransformer } from 'shiki';
import { CodeBlockFrame, type CodeBlockKind } from './CodeBlockFrame';

// Composant serveur : la coloration Shiki est calculée au rendu serveur,
// le client ne reçoit que le HTML coloré (pas de moteur Shiki dans le navigateur).

// Langages de shell / commande
const COMMAND_LANGUAGES = new Set([
  'bash', 'sh', 'shell', 'zsh', 'powershell', 'pwsh', 'cmd', 'mimikatz', 'meterpreter',
]);

// Langages de programmation et de configuration (code source)
const CODE_LANGUAGES = new Set([
  'c', 'cpp', 'c++', 'csharp', 'c#', 'rust', 'rs', 'go', 'golang', 'asm', 'nasm', 'assembly',
  'python', 'py', 'javascript', 'js', 'typescript', 'ts', 'java', 'php', 'ruby', 'sql', 'cypher',
  'html', 'css', 'xml', 'yaml', 'yml', 'json', 'zig', 'nim', 'http',
]);

// Schémas ASCII (kill chains, flux) : ni commande ni sortie, rien à copier
const DIAGRAM_LANGUAGES = new Set(['diagram', 'schema']);

// Contenu d'un fichier à écrire tel quel (/etc/hosts, .ini, .conf…)
const FILE_LANGUAGES = new Set(['ini', 'conf', 'cfg', 'toml', 'hosts', 'env', 'properties']);

// Nom affiché dans l'en-tête
const DISPLAY_NAMES: Record<string, string> = {
  c: 'C', cpp: 'C++', 'c++': 'C++', csharp: 'C#', 'c#': 'C#', rust: 'Rust', rs: 'Rust',
  go: 'Go', golang: 'Go', asm: 'Assembleur', nasm: 'Assembleur (NASM)', assembly: 'Assembleur',
  python: 'Python', py: 'Python', javascript: 'JavaScript', js: 'JavaScript',
  typescript: 'TypeScript', ts: 'TypeScript', java: 'Java', php: 'PHP', ruby: 'Ruby',
  bash: 'Bash', sh: 'Shell', shell: 'Shell', zsh: 'Zsh', powershell: 'PowerShell',
  pwsh: 'PowerShell', cmd: 'CMD', sql: 'SQL', cypher: 'Cypher', html: 'HTML', css: 'CSS',
  xml: 'XML', json: 'JSON', yaml: 'YAML', yml: 'YAML', zig: 'Zig', nim: 'Nim', http: 'HTTP',
  mimikatz: 'Mimikatz', meterpreter: 'Meterpreter', ini: 'INI', conf: 'Config', cfg: 'Config',
  toml: 'TOML', hosts: 'hosts', env: '.env', properties: 'Properties',
};

// Alias vers les noms de langage Shiki
const SHIKI_LANGUAGES: Record<string, string> = {
  sh: 'bash', shell: 'bash', zsh: 'bash', pwsh: 'powershell', cmd: 'powershell',
  py: 'python', js: 'javascript', ts: 'typescript', 'c++': 'cpp', 'c#': 'csharp',
  rs: 'rust', golang: 'go', yml: 'yaml', nasm: 'asm', assembly: 'asm',
};

// Trouve le premier <code className="language-xxx"> pour en extraire le langage.
function findLanguage(node: React.ReactNode): string | null {
  if (!node || typeof node !== 'object') return null;
  if (Array.isArray(node)) {
    for (const child of node) {
      const found = findLanguage(child);
      if (found) return found;
    }
    return null;
  }
  const element = node as any;
  const match = /language-([\w#+-]+)/.exec(element.props?.className ?? '');
  if (match) return match[1].toLowerCase();
  return element.props?.children ? findLanguage(element.props.children) : null;
}

function extractText(node: React.ReactNode): string {
  if (typeof node === 'string') return node;
  if (typeof node === 'number') return node.toString();
  if (Array.isArray(node)) return node.map(extractText).join('');
  if (node && typeof node === 'object' && 'props' in node) {
    return extractText((node as any).props?.children ?? '');
  }
  return '';
}

// Méta du bloc (texte après le langage, ex. ```python {3,5-7}), exposée par rehypeCodeMeta.
function findMeta(node: React.ReactNode): string {
  if (!node || typeof node !== 'object') return '';
  if (Array.isArray(node)) return node.map(findMeta).find(Boolean) ?? '';
  const element = node as any;
  if (element.props?.['data-meta']) return element.props['data-meta'];
  return element.props?.children ? findMeta(element.props.children) : '';
}

// "{3,5-7}" → lignes 3, 5, 6, 7 à surligner
function parseHighlightedLines(meta: string): Set<number> {
  const lines = new Set<number>();
  const match = /\{([\d,\s-]+)\}/.exec(meta);
  if (!match) return lines;
  for (const part of match[1].split(',')) {
    const [start, end] = part.trim().split('-').map(Number);
    if (!start) continue;
    for (let line = start; line <= (end || start); line++) lines.add(line);
  }
  return lines;
}

// prompt="[EVILWINRM] PS C:\Users\x>" : contexte d'exécution affiché devant chaque ligne,
// jamais copié (le bouton copier utilise le texte brut du bloc).
function parsePrompt(meta: string): string | null {
  return /prompt="([^"]*)"/.exec(meta)?.[1] ?? null;
}

// Prompt privilégié (root, SYSTEM, sa…) : affiché en couleur d'alerte.
// Forçable avec les mots-clés `priv` / `nopriv` dans la méta.
function isPrivilegedPrompt(prompt: string, meta: string): boolean {
  if (/\bnopriv\b/.test(meta)) return false;
  if (/\bpriv\b/.test(meta)) return true;
  if (/^(mimikatz|meterpreter)\b/i.test(prompt)) return false;
  return (
    /^root@/.test(prompt) ||
    /@[^\s]*#\s*$/.test(prompt) ||
    /NT AUTHORITY\\SYSTEM|\bSYSTEM\b/.test(prompt) ||
    /\bsa\b.*@|\(sa\s/.test(prompt) ||
    /\\Users\\Administra(tor|teur)(\\|>)/i.test(prompt)
  );
}

// Lignes qui ne reçoivent pas de prompt : vides, commentaires, suites de la ligne précédente.
function linesWithoutPrompt(code: string): Set<number> {
  const skip = new Set<number>();
  const lines = code.split(/\r?\n/);
  lines.forEach((text, index) => {
    const previous = lines[index - 1] ?? '';
    if (!text.trim() || /^\s*(#|::|REM\s|\/\/)/i.test(text) || /[\\`]\s*$/.test(previous)) {
      skip.add(index + 1);
    }
  });
  return skip;
}

async function highlight(
  code: string,
  lang: string,
  highlighted: Set<number>,
  prompt: { text: string; privileged: boolean } | null
): Promise<string> {
  const skipPrompt = prompt ? linesWithoutPrompt(code) : new Set<number>();
  const options = {
    theme: 'one-dark-pro',
    transformers: [
      {
        line(node: any, line: number) {
          if (highlighted.has(line)) this.addClassToHast(node, 'highlighted');
          if (prompt && !skipPrompt.has(line)) {
            node.children.unshift({
              type: 'element',
              tagName: 'span',
              properties: {
                class: prompt.privileged ? 'prompt prompt-privileged' : 'prompt',
                'aria-hidden': 'true',
              },
              // espace réel après le prompt : ne dépend pas du CSS et n'est jamais copié
              children: [{ type: 'text', value: `${prompt.text} ` }],
            });
          }
        },
      } as ShikiTransformer,
    ],
  };
  try {
    return await codeToHtml(code, { lang, ...options });
  } catch {
    // langage inconnu de Shiki : rendu en texte brut
    return codeToHtml(code, { lang: 'text', ...options });
  }
}

export async function CodeBlock({ children }: { children?: React.ReactNode }) {
  const language = findLanguage(children);
  const code = extractText(children).replace(/\n$/, '');
  const meta = findMeta(children);
  const highlighted = parseHighlightedLines(meta);
  const promptText = parsePrompt(meta);
  const prompt = promptText
    ? { text: promptText, privileged: isPrivilegedPrompt(promptText, meta) }
    : null;

  const kind: CodeBlockKind = !language
    ? 'output'
    : COMMAND_LANGUAGES.has(language)
      ? 'command'
      : CODE_LANGUAGES.has(language)
        ? 'code'
        : DIAGRAM_LANGUAGES.has(language)
          ? 'diagram'
          : FILE_LANGUAGES.has(language)
            ? 'file'
            : 'output';

  const shikiLanguage =
    !language || kind === 'diagram' ? 'text' : (SHIKI_LANGUAGES[language] ?? language);
  const html = await highlight(code, shikiLanguage, highlighted, prompt);

  return (
    <CodeBlockFrame
      kind={kind}
      label={
        language && kind !== 'diagram' && language !== 'text'
          ? (DISPLAY_NAMES[language] ?? language)
          : null
      }
      code={code}
      html={html}
    />
  );
}
