import { codeToHtml } from 'shiki';
import { CodeBlockFrame, type CodeBlockKind } from './CodeBlockFrame';

// Composant serveur : la coloration Shiki est calculée au rendu serveur,
// le client ne reçoit que le HTML coloré (pas de moteur Shiki dans le navigateur).

// Langages de shell / commande
const COMMAND_LANGUAGES = new Set(['bash', 'sh', 'shell', 'zsh', 'powershell', 'pwsh', 'cmd']);

// Langages de programmation et de configuration (code source)
const CODE_LANGUAGES = new Set([
  'c', 'cpp', 'c++', 'csharp', 'c#', 'rust', 'rs', 'go', 'golang', 'asm', 'nasm', 'assembly',
  'python', 'py', 'javascript', 'js', 'typescript', 'ts', 'java', 'php', 'ruby', 'sql', 'cypher',
  'html', 'css', 'xml', 'yaml', 'yml', 'json', 'zig', 'nim', 'http',
]);

// Nom affiché dans l'en-tête
const DISPLAY_NAMES: Record<string, string> = {
  c: 'C', cpp: 'C++', 'c++': 'C++', csharp: 'C#', 'c#': 'C#', rust: 'Rust', rs: 'Rust',
  go: 'Go', golang: 'Go', asm: 'Assembleur', nasm: 'Assembleur (NASM)', assembly: 'Assembleur',
  python: 'Python', py: 'Python', javascript: 'JavaScript', js: 'JavaScript',
  typescript: 'TypeScript', ts: 'TypeScript', java: 'Java', php: 'PHP', ruby: 'Ruby',
  bash: 'Bash', sh: 'Shell', shell: 'Shell', zsh: 'Zsh', powershell: 'PowerShell',
  pwsh: 'PowerShell', cmd: 'CMD', sql: 'SQL', cypher: 'Cypher', html: 'HTML', css: 'CSS',
  xml: 'XML', json: 'JSON', yaml: 'YAML', yml: 'YAML', zig: 'Zig', nim: 'Nim', http: 'HTTP',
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

async function highlight(code: string, lang: string): Promise<string> {
  try {
    return await codeToHtml(code, { lang, theme: 'one-dark-pro' });
  } catch {
    // langage inconnu de Shiki : rendu en texte brut
    return codeToHtml(code, { lang: 'text', theme: 'one-dark-pro' });
  }
}

export async function CodeBlock({ children }: { children?: React.ReactNode }) {
  const language = findLanguage(children);
  const code = extractText(children).replace(/\n$/, '');

  const kind: CodeBlockKind =
    language && COMMAND_LANGUAGES.has(language)
      ? 'command'
      : language && CODE_LANGUAGES.has(language)
        ? 'code'
        : 'output';

  const html = await highlight(code, language ? (SHIKI_LANGUAGES[language] ?? language) : 'text');

  return (
    <CodeBlockFrame
      kind={kind}
      label={language ? (DISPLAY_NAMES[language] ?? language) : null}
      code={code}
      html={html}
    />
  );
}
