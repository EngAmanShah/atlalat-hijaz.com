import Image from 'next/image'
import Link from 'next/link'
import { Fragment, type ReactNode } from 'react'
import type { RichTextData } from '../lib/types'
import { localUrl } from '../lib/links'

/**
 * Minimal, dependency-free renderer for Payload's Lexical JSON.
 * Supports headings, paragraphs, lists, quotes, links, images,
 * horizontal rules and inline formatting.
 */
type Node = {
  type: string
  tag?: string
  text?: string
  format?: number | string
  listType?: 'bullet' | 'number' | 'check'
  children?: Node[]
  fields?: { url?: string; newTab?: boolean; linkType?: string; doc?: { value?: { slug?: string } } }
  url?: string
  value?: { url?: string; alt?: string; width?: number; height?: number }
  direction?: string | null
}

function formatText(node: Node, key: number): ReactNode {
  let el: ReactNode = node.text ?? ''
  const f = typeof node.format === 'number' ? node.format : 0
  if (f & 16) el = <code>{el}</code>
  if (f & 1) el = <strong>{el}</strong>
  if (f & 2) el = <em>{el}</em>
  if (f & 8) el = <u>{el}</u>
  if (f & 4) el = <s>{el}</s>
  return <Fragment key={key}>{el}</Fragment>
}

function renderNodes(nodes: Node[] | undefined): ReactNode {
  return (nodes ?? []).map((node, i) => renderNode(node, i))
}

function renderNode(node: Node, key: number): ReactNode {
  switch (node.type) {
    case 'text':
      return formatText(node, key)
    case 'linebreak':
      return <br key={key} />
    case 'paragraph':
      return node.children?.length ? <p key={key}>{renderNodes(node.children)}</p> : null
    case 'heading': {
      const Tag = (['h2', 'h3', 'h4', 'h5', 'h6'].includes(node.tag ?? '') ? node.tag : 'h2') as 'h2'
      return <Tag key={key}>{renderNodes(node.children)}</Tag>
    }
    case 'list': {
      const Tag = node.listType === 'number' ? 'ol' : 'ul'
      return <Tag key={key}>{renderNodes(node.children)}</Tag>
    }
    case 'listitem':
      return <li key={key}>{renderNodes(node.children)}</li>
    case 'quote':
      return <blockquote key={key}>{renderNodes(node.children)}</blockquote>
    case 'horizontalrule':
      return <hr key={key} />
    case 'link':
    case 'autolink': {
      const url = node.fields?.url ?? node.url ?? '#'
      const external = /^https?:/i.test(url)
      return external || node.fields?.newTab ? (
        <a key={key} href={url} target="_blank" rel="noopener noreferrer">
          {renderNodes(node.children)}
        </a>
      ) : (
        <Link key={key} href={url}>
          {renderNodes(node.children)}
        </Link>
      )
    }
    case 'upload': {
      const v = node.value
      if (!v?.url) return null
      return (
        <figure key={key} className="rt-figure">
          <Image src={localUrl(v.url)} alt={v.alt ?? ''} width={v.width ?? 1600} height={v.height ?? 1000} sizes="(max-width: 900px) 100vw, 820px" />
        </figure>
      )
    }
    default:
      return node.children ? <Fragment key={key}>{renderNodes(node.children)}</Fragment> : null
  }
}

export function RichText({ data, className = 'prose' }: { data: RichTextData; className?: string }) {
  const children = (data?.root?.children ?? []) as Node[]
  if (!children.length) return null
  return <div className={className}>{renderNodes(children)}</div>
}

/** Plain text from Lexical JSON — used for reading time and meta fallbacks. */
export function richTextToPlain(data: RichTextData): string {
  const walk = (nodes: Node[] = []): string =>
    nodes.map((n) => (n.type === 'text' ? n.text ?? '' : walk(n.children)) + (n.type === 'paragraph' ? ' ' : '')).join('')
  return walk((data?.root?.children ?? []) as Node[]).replace(/\s+/g, ' ').trim()
}
