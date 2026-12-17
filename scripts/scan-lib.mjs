import { createHash } from 'node:crypto';

export const BANNED_PHRASES = [
  'revolutionize',
  'supercharge',
  'cutting edge',
  'effortless',
  'transform your workflow',
  'take it to the next level',
  'harness the power',
  'world class',
];

/** Remove every element that carries the data-scan-skip attribute, nested tags included. */
export function removeSkipRegions(html) {
  let out = html;
  for (;;) {
    const attr = out.indexOf('data-scan-skip');
    if (attr === -1) return out;
    const start = out.lastIndexOf('<', attr);
    const tagMatch = /^<([a-zA-Z][a-zA-Z0-9]*)/.exec(out.slice(start));
    if (!tagMatch) throw new Error('data-scan-skip is not inside a tag');
    const tag = tagMatch[1];
    const open = new RegExp(`<${tag}[\\s>/]`, 'g');
    const close = new RegExp(`</${tag}\\s*>`, 'g');
    let depth = 0;
    let pos = start;
    let end = -1;
    const re = new RegExp(`<${tag}[\\s>/]|</${tag}\\s*>`, 'g');
    re.lastIndex = pos;
    let m;
    while ((m = re.exec(out))) {
      if (m[0].startsWith('</')) depth -= 1;
      else depth += 1;
      if (depth === 0) {
        end = m.index + m[0].length;
        break;
      }
    }
    void open;
    void close;
    if (end === -1) throw new Error(`Unclosed <${tag}> with data-scan-skip`);
    out = out.slice(0, start) + out.slice(end);
  }
}

function context(text, index, length) {
  return text
    .slice(Math.max(0, index - 30), index + length + 30)
    .replace(/\s+/g, ' ')
    .trim();
}

/** Return a list of { rule, context } for everything the scan rejects. */
export function scanHtml(html) {
  const text = removeSkipRegions(html);
  const hits = [];
  const add = (rule, re) => {
    for (const m of text.matchAll(re))
      hits.push({ rule, context: context(text, m.index, m[0].length) });
  };
  add('author marker', /\[\[author:/g);
  add('TODO', /\bTODO\b/g);
  add('lorem', /\blorem\b/gi);
  add('empty anchor', /href="#"/g);
  add('empty link', /href=""/g);
  for (const phrase of BANNED_PHRASES) {
    add(`banned phrase "${phrase}"`, new RegExp(`\\b${phrase.replace(/ /g, '\\s+')}\\b`, 'gi'));
  }
  return hits;
}

/** SHA-256 CSP source of each inline script that has no type attribute. */
export function inlineScriptHashes(html) {
  const hashes = [];
  for (const m of html.matchAll(/<script(?![^>]*\b(?:src|type)=)[^>]*>([\s\S]*?)<\/script>/g)) {
    hashes.push(`'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
  }
  return hashes;
}
