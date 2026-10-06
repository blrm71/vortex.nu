import { RichText } from './RichText'

export function Callout({ title, text }: { title: string; text: string }) {
  return (
    <aside className="callout">
      <p className="callout__title">{title}</p>
      <p>
        <RichText text={text} />
      </p>
    </aside>
  )
}
