/**
 * Parse markdown file and extract flashcards
 *
 * Card format:
 * - Cards are separated by empty lines (two newlines)
 * - Front and back are separated by "?" on its own line
 * - Hashtags (e.g., #word) are ignored, but markdown headings (# word, ## word) are kept
 * - Lines with <!-- --> (HTML comments/metadata) are ignored
 */

export interface ParsedCard {
  front: string;
  back: string;
}

/**
 * Parse markdown content and extract cards
 */
export function parseMarkdownCards(content: string): ParsedCard[] {
  const cards: ParsedCard[] = [];

  // Split by double newlines to get card blocks
  const blocks = content.split(/\n\s*\n/);

  for (const block of blocks) {
    // Skip empty blocks
    if (!block.trim()) continue;

    // Filter out hashtag lines and metadata comments
    const lines = block.split('\n').filter((line) => {
      const trimmed = line.trim();
      // Skip hashtags (but keep markdown headings)
      if (isHashtag(trimmed)) return false;
      // Skip HTML comments (metadata)
      if (trimmed.startsWith('<!--') || trimmed.includes('<!--SR:')) return false;
      return true;
    });

    const cleanBlock = lines.join('\n').trim();
    if (!cleanBlock) continue;

    // Split by "?" on its own line (followed by newline)
    // This ensures we only split on ? that appears as a separator, not within content
    const separatorIndex = cleanBlock.search(/\?\s*\n/);

    if (separatorIndex !== -1) {
      const front = cleanBlock.substring(0, separatorIndex).trim();
      const back = cleanBlock.substring(separatorIndex + 1).trim(); // Skip the ? and newline

      // Only add if both front and back are non-empty
      if (front && back) {
        cards.push({ front, back });
      }
    }
  }

  return cards;
}

/**
 * Validate if a file has .md extension
 */
export function isMarkdownFile(filename: string): boolean {
  return filename.toLowerCase().endsWith('.md');
}

/**
 * Check if a line is a hashtag (not a markdown heading)
 * Hashtag: #word (no space after #)
 * Heading: # word (space after #)
 */
function isHashtag(line: string): boolean {
  const trimmed = line.trim();
  // Match lines starting with # but not followed by space (hashtags)
  // Markdown headings have space after #, like "# Heading" or "## Heading"
  return /^#[^\s#]/.test(trimmed);
}
