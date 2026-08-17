/**
 * A tiny, dependency-free tokenizer for TS/TSX snippets. It returns typed
 * tokens that CodeBlock renders as React <span>s — never as raw HTML — so
 * there is no dangerouslySetInnerHTML and no XSS surface, even if a snippet
 * ever contained hostile text. It is intentionally approximate: good enough
 * to read, not a full parser (a full grammar would be the wrong dependency
 * to ship for a portfolio).
 */
export type TokenType = 'keyword' | 'string' | 'comment' | 'number' | 'punct' | 'text' | 'type'

export interface Token {
  type: TokenType
  value: string
}

const KEYWORDS = new Set([
  'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'switch', 'case',
  'break', 'default', 'import', 'export', 'from', 'as', 'type', 'interface', 'extends', 'implements',
  'class', 'new', 'this', 'async', 'await', 'try', 'catch', 'finally', 'throw', 'typeof', 'instanceof',
  'in', 'of', 'void', 'null', 'undefined', 'true', 'false', 'public', 'private', 'readonly', 'static',
])

// Order matters: comments and strings first so their contents aren't re-tokenized.
const PATTERN = new RegExp(
  [
    '(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)', // comments
    "('(?:[^'\\\\]|\\\\.)*'|\"(?:[^\"\\\\]|\\\\.)*\"|`(?:[^`\\\\]|\\\\.)*`)", // strings
    '(\\b\\d+(?:\\.\\d+)?\\b)', // numbers
    '([A-Za-z_$][A-Za-z0-9_$]*)', // identifiers
    '([{}()\\[\\].,;:<>=+\\-*/%!&|?]+)', // punctuation
    '(\\s+)', // whitespace
  ].join('|'),
  'g',
)

export function tokenize(code: string): Token[] {
  const tokens: Token[] = []
  let match: RegExpExecArray | null
  PATTERN.lastIndex = 0
  while ((match = PATTERN.exec(code)) !== null) {
    const [, comment, str, num, ident, punct, ws] = match
    if (comment) tokens.push({ type: 'comment', value: comment })
    else if (str) tokens.push({ type: 'string', value: str })
    else if (num) tokens.push({ type: 'number', value: num })
    else if (ident) {
      if (KEYWORDS.has(ident)) tokens.push({ type: 'keyword', value: ident })
      else if (/^[A-Z]/.test(ident)) tokens.push({ type: 'type', value: ident })
      else tokens.push({ type: 'text', value: ident })
    } else if (punct) tokens.push({ type: 'punct', value: punct })
    else if (ws) tokens.push({ type: 'text', value: ws })
  }
  return tokens
}
