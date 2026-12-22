/** Split a changelog line into plain text and `code` spans. Emphasis marks are dropped. */
export function changelogParts(text: string) {
  return text
    .replace(/\*([^*]+)\*/g, '$1')
    .split(/(`[^`]+`)/)
    .filter(Boolean)
    .map((t) =>
      t.startsWith('`') ? { code: true, text: t.slice(1, -1) } : { code: false, text: t },
    );
}

/** The same line as plain text, for the llms files. */
export function changelogPlain(text: string) {
  return text.replace(/\*([^*]+)\*/g, '$1').replace(/`([^`]+)`/g, '$1');
}
