const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const contentDir = path.join(__dirname, '../content');
const categories = ['ctf', 'pentest-labs', 'playbooks', 'off-log'];


function parseCustomDate(dateString) {
  const [day, month, year] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function compareByDate(a, b, ascending = false) {
  try {
    const timeA = parseCustomDate(a.date).getTime();
    const timeB = parseCustomDate(b.date).getTime();
    if (Number.isNaN(timeA) || Number.isNaN(timeB)) return 0;
    return ascending ? timeA - timeB : timeB - timeA;
  } catch (e) {
    return 0;
  }
}

function estimateReadingTime(text) {
  const wordsPerMinute = 200;
  // Strip Markdown links, inline formatting, etc. to estimate word count cleanly
  const cleanText = text
    .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1') // replace markdown links with text
    .replace(/<\/?[^>]+(>|$)/g, '')            // remove HTML tags
    .replace(/[_`*~#\-]/g, '');                // remove markdown characters
  const words = cleanText.split(/\s+/).filter(word => word.length > 0);
  return Math.max(1, Math.ceil(words.length / wordsPerMinute));
}

function generateIndex() {
  const allWriteups = [];

  for (const category of categories) {
    const categoryPath = path.join(contentDir, category);
    if (!fs.existsSync(categoryPath)) continue;

    const entries = fs.readdirSync(categoryPath, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory()) {
        const folderSlug = entry.name;
        const folderDirPath = path.join(categoryPath, folderSlug);
        const folderJsonPath = path.join(folderDirPath, 'folder.json');

        if (!fs.existsSync(folderJsonPath)) continue;

        let folderData = {};
        try {
          folderData = JSON.parse(fs.readFileSync(folderJsonPath, 'utf8'));
        } catch (err) {
          console.error(`Error reading ${folderJsonPath}:`, err);
          continue;
        }

        const childFiles = fs.readdirSync(folderDirPath).filter(f => f.endsWith('.mdx'));

        let folderTotalReadingTime = 0;
        const items = [];

        for (const file of childFiles) {
          const childSlug = file.replace(/\.mdx$/, '');
          const childFilePath = path.join(folderDirPath, file);
          const fileContents = fs.readFileSync(childFilePath, 'utf8');
          const { data, content } = matter(fileContents);
          const readingTime = estimateReadingTime(content);
          folderTotalReadingTime += readingTime;

          items.push({
            slug: childSlug,
            folderSlug,
            title: data.title || childSlug,
            date: data.date || folderData.date || '',
            tags: data.tags || folderData.tags || [],
            category,
            lang: data.lang || folderData.lang || 'fr',
            description: data.description || '',
            difficulty: data.difficulty || folderData.difficulty,
            platform: data.platform || folderData.platform,
            readingTime,
          });
        }

        // Un dossier sans chapitre n'est pas publié
        if (items.length === 0) continue;

        // Sort folder items chronologically (oldest first, so Chapter 1 is the beginning)
        items.sort((a, b) => compareByDate(a, b, true));

        allWriteups.push({
          isFolder: true,
          slug: folderSlug,
          title: folderData.title || folderSlug,
          date: folderData.date || '',
          tags: folderData.tags || [],
          category,
          lang: folderData.lang || 'fr',
          description: folderData.description || '',
          difficulty: folderData.difficulty,
          platform: folderData.platform,
          image: folderData.image || undefined,
          readingTime: folderTotalReadingTime,
          items,
        });
      } else if (entry.isFile() && entry.name.endsWith('.mdx')) {
        const file = entry.name;
        const filePath = path.join(categoryPath, file);
        const fileContents = fs.readFileSync(filePath, 'utf8');
        const { data, content } = matter(fileContents);
        const slug = file.replace(/\.mdx$/, '');

        const readingTime = estimateReadingTime(content);

        allWriteups.push({
          isFolder: false,
          slug,
          title: data.title || '',
          date: data.date || '',
          tags: data.tags || [],
          category,
          lang: data.lang || 'fr',
          description: data.description || '',
          difficulty: data.difficulty || undefined,
          platform: data.platform || undefined,
          image: data.image || undefined,
          readingTime,
        });
      }

    }
  }

  // Sort by date descending
  allWriteups.sort((a, b) => compareByDate(a, b, false));

  const outputPath = path.join(contentDir, 'index.json');
  fs.writeFileSync(outputPath, JSON.stringify(allWriteups, null, 2), 'utf8');
  console.log(`Successfully generated index with ${allWriteups.length} items (writeups & folders).`);
  return allWriteups;
}

// Vérifie les liens de tous les MDX : liens internes vers un contenu publié,
// fichiers de public/ existants, URLs externes bien formées. Échoue le build sinon.
function checkLinks(allWriteups) {
  const publicDir = path.join(__dirname, '../public');
  const validPaths = new Set(['/fr', '/fr/tags']);
  for (const w of allWriteups) {
    validPaths.add(`/fr/${w.category}`);
    validPaths.add(`/fr/${w.category}/${w.slug}`);
    for (const t of w.tags) validPaths.add(`/fr/tags/${encodeURIComponent(t)}`);
    for (const item of w.items || []) {
      validPaths.add(`/fr/${w.category}/${w.slug}/${item.slug}`);
      for (const t of item.tags) validPaths.add(`/fr/tags/${encodeURIComponent(t)}`);
    }
  }

  const isValidUrl = value => {
    try {
      return ['http:', 'https:'].includes(new URL(value).protocol);
    } catch {
      return false;
    }
  };

  // Existence sensible à la casse : Windows et macOS ignorent la casse des noms de fichiers,
  // mais le serveur de production (Linux) la respecte.
  const existsExactCase = target => {
    let current = publicDir;
    for (const part of target.split('/').filter(Boolean)) {
      if (!fs.existsSync(current) || !fs.readdirSync(current).includes(part)) return false;
      current = path.join(current, part);
    }
    return true;
  };

  const errors = [];
  const walk = dir => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(file);
      if (!entry.isFile() || !entry.name.endsWith('.mdx')) continue;

      const rel = path.relative(contentDir, file);
      const { data, content } = matter(fs.readFileSync(file, 'utf8'));
      if (data.challenge_url && !isValidUrl(data.challenge_url)) {
        errors.push(`${rel}: challenge_url invalide "${data.challenge_url}"`);
      }

      const prose = content.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
      for (const [, target] of prose.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
        if (target.startsWith('#') || target.startsWith('mailto:')) continue;
        if (/^https?:/.test(target)) {
          if (!isValidUrl(target)) errors.push(`${rel}: URL invalide "${target}"`);
        } else if (target.startsWith('/fr')) {
          const route = decodeURI(target.split(/[#?]/)[0]).replace(/\/$/, '');
          if (!validPaths.has(route)) errors.push(`${rel}: lien interne mort "${target}"`);
        } else if (target.startsWith('/')) {
          if (!existsExactCase(decodeURI(target))) {
            errors.push(`${rel}: fichier introuvable dans public/ (casse comprise) "${target}"`);
          }
        } else {
          errors.push(`${rel}: lien mal formé "${target}"`);
        }
      }
    }
  };
  for (const category of categories) {
    const dir = path.join(contentDir, category);
    if (fs.existsSync(dir)) walk(dir);
  }

  if (errors.length > 0) {
    console.error(`\n${errors.length} lien(s) cassé(s) :\n- ${errors.join('\n- ')}\n`);
    process.exit(1);
  }
  console.log('Links OK.');
}

checkLinks(generateIndex());

