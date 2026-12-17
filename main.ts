// Entrypoint for the judged-text contest: writes the entry program
// (a short Node main.mjs) as one text to /output/entry.txt.
// The program itself is the entry; this wrapper only delivers it.
import { mkdirSync, writeFileSync } from 'node:fs';

const entry = [
  "import { readdirSync, readFileSync, writeFileSync } from 'node:fs';",
  '// Whole lines, no CSV parsing; latin1 is a 1:1 byte map: UTF-8 exact, no decode.',
  "const id = readdirSync('/input').find((f) => f.endsWith('.in')).slice(0, -3);",
  "const text = readFileSync(`/input/${id}.in`, 'latin1');",
  'const seen = new Set(), out = [];',
  "let start = text.indexOf('\\n');",
  'if (start < 0) start = text.length;',
  'if (text.length) out.push(text.slice(0, start)); // header once, unchanged, never in seen',
  'start++;',
  'while (start < text.length) { // a trailing empty line starts no row',
  "  let end = text.indexOf('\\n', start);",
  '  if (end < 0) end = text.length;',
  '  const row = text.slice(start, end);',
  '  const before = seen.size;',
  '  if (seen.add(row).size > before) out.push(row); // one lookup; grows only first time',
  '  start = end + 1;',
  '}',
  "writeFileSync(`/output/${id}.out`, out.length ? out.join('\\n') + '\\n' : '', 'latin1');",
  '',
].join('\n');

const dir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, entry, 'utf8');
