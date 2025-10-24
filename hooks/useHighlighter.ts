import { useMemo } from 'react';

// Escapes HTML special characters to prevent XSS attacks
const escapeHtml = (str: string): string => {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
};

// Escapes special characters in a string for use in a Regular Expression
const escapeRegExp = (string: string): string => {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // $& means the whole matched string
};

export const useHighlighter = (text: string, wordsString: string) => {
  const highlightedHtml = useMemo(() => {
    if (!wordsString.trim() || !text.trim()) {
      return { __html: escapeHtml(text) };
    }

    const words = wordsString
      .split(/[\s,;\n]+/)
      .map(w => w.trim())
      .filter(Boolean);

    if (words.length === 0) {
      return { __html: escapeHtml(text) };
    }

    // Use word boundaries (\b) to match whole words only
    const pattern = new RegExp(`\\b(${words.map(escapeRegExp).join('|')})\\b`, 'gi');
    
    const highlightedText = escapeHtml(text).replace(
      pattern,
      (match) => `<mark class="bg-yellow-300/80 text-black rounded-[3px] px-0.5">${match}</mark>`
    );

    return { __html: highlightedText };
  }, [text, wordsString]);

  return highlightedHtml;
};
