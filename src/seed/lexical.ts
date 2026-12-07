/** Tiny builders for Payload Lexical rich-text JSON used by the seed. */
type Dir = 'rtl' | 'ltr'

const text = (t: string, format = 0) => ({
  type: 'text',
  text: t,
  format,
  style: '',
  mode: 'normal',
  detail: 0,
  version: 1,
})

/** "**bold** rest" → inline nodes */
const inline = (s: string) =>
  s
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part) => (part.startsWith('**') ? text(part.slice(2, -2), 1) : text(part)))

const block = (type: string, children: unknown[], dir: Dir, extra: Record<string, unknown> = {}) => ({
  type,
  children,
  direction: dir,
  format: '',
  indent: 0,
  version: 1,
  ...extra,
})

export type RTNode =
  | { h2: string }
  | { h3: string }
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { quote: string }

export function rt(nodes: RTNode[], dir: Dir) {
  const children = nodes.map((n) => {
    if ('h2' in n) return block('heading', inline(n.h2), dir, { tag: 'h2' })
    if ('h3' in n) return block('heading', inline(n.h3), dir, { tag: 'h3' })
    if ('quote' in n) return block('quote', inline(n.quote), dir)
    if ('ul' in n || 'ol' in n) {
      const items = 'ul' in n ? n.ul : n.ol
      return block(
        'list',
        items.map((item, i) => block('listitem', inline(item), dir, { value: i + 1 })),
        dir,
        { listType: 'ul' in n ? 'bullet' : 'number', tag: 'ul' in n ? 'ul' : 'ol', start: 1 },
      )
    }
    return block('paragraph', inline(n.p), dir, { textFormat: 0, textStyle: '' })
  })
  return { root: { type: 'root', children, direction: dir, format: '', indent: 0, version: 1 } }
}

export const rtAr = (nodes: RTNode[]) => rt(nodes, 'rtl')
export const rtEn = (nodes: RTNode[]) => rt(nodes, 'ltr')
