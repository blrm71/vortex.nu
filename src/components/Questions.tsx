import type { ReactNode } from 'react'
import { PlusIcon } from './Icons'

export interface Question {
  ask: string
  answer: ReactNode
}

export function Questions({ items }: { items: readonly Question[] }) {
  return (
    <div className="questions">
      {items.map((item) => (
        <details key={item.ask}>
          <summary>
            <span>{item.ask}</span>
            <PlusIcon />
          </summary>
          <div className="answer">{item.answer}</div>
        </details>
      ))}
    </div>
  )
}
