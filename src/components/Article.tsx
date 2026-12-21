import type { ReactNode } from 'react'

export interface ArticlePart {
  id: string
  title: string
  body: ReactNode
}

/** A long page of text with its contents beside it. */
export function Article({ parts, label }: { parts: readonly ArticlePart[]; label: string }) {
  return (
    <div className="wrap article">
      <nav className="contents" aria-label={label}>
        <h2>On this page</h2>
        <ul>
          {parts.map((part) => (
            <li key={part.id}>
              <a href={`#${part.id}`}>{part.title}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="article-body">
        {parts.map((part) => (
          <section key={part.id} id={part.id}>
            <h2>{part.title}</h2>
            {part.body}
          </section>
        ))}
      </div>
    </div>
  )
}
