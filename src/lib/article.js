/**
 * Parses article source written in a light Markdown-style format into the
 * block objects rendered by app/blog/[slug]/page.js.
 *
 * Blocks are separated by a blank line:
 *   ## Heading            → { type: 'h2' }
 *   ### Heading           → { type: 'h3' }
 *   - item / - item       → { type: 'ul' }
 *   1. item / 2. item     → { type: 'ol' }
 *   | a | b |  (rows)     → { type: 'table' } — first row is the header
 *   :::callout Text       → { type: 'callout' }
 *   :::cta Text | /href/ | Label → { type: 'cta' }
 *   ![alt text](/images/…)        → { type: 'img' } (1200×800 figure)
 *   anything else         → { type: 'p' } (lines joined with spaces)
 * Inline: [label](/path/) links and **bold** are handled by <RichText>.
 */
export function parseArticle(source) {
  return source
    .trim()
    .split(/\n\s*\n/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => {
      const lines = chunk.split('\n').map((l) => l.trim());
      if (chunk.startsWith('### ')) return { type: 'h3', text: chunk.slice(4).trim() };
      if (chunk.startsWith('## ')) return { type: 'h2', text: chunk.slice(3).trim() };
      const img = chunk.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (img) return { type: 'img', alt: img[1], src: img[2] };
      if (chunk.startsWith(':::callout ')) return { type: 'callout', text: chunk.slice(11).replace(/\s*\n\s*/g, ' ').trim() };
      if (chunk.startsWith(':::cta ')) {
        const [text, href, label] = chunk.slice(7).split('|').map((s) => s.trim());
        return { type: 'cta', text, href, label };
      }
      if (lines.every((l) => l.startsWith('|'))) {
        const rows = lines.map((l) => l.replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
        return { type: 'table', head: rows[0], rows: rows.slice(1) };
      }
      if (lines.every((l) => l.startsWith('- '))) return { type: 'ul', items: lines.map((l) => l.slice(2)) };
      if (lines.every((l) => /^\d+\.\s/.test(l))) return { type: 'ol', items: lines.map((l) => l.replace(/^\d+\.\s/, '')) };
      return { type: 'p', text: lines.join(' ') };
    });
}

/** Visible word count of an article body (used for reading time and QA). */
export function countWords(blocks) {
  const text = blocks
    .flatMap((b) => [b.text, ...(b.items || []), ...(b.head || []), ...(b.rows || []).flat(), b.label])
    .filter(Boolean)
    .join(' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*/g, '');
  return text.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
}

export const readingMinutes = (blocks) => Math.max(1, Math.round(countWords(blocks) / 230));
