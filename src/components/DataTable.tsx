import { RichText } from './RichText'

interface Props {
  columns: string[]
  rows: string[][]
  /** Renders the first column's values as priority badges (Core, Next, High…). */
  badges?: boolean
  caption?: string
}

export function DataTable({ columns, rows, badges, caption }: Props) {
  return (
    <div className="table-wrap">
      <table className="data">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row">
                    {badges ? <Badge value={cell} /> : <RichText text={cell} />}
                  </th>
                ) : (
                  <td key={i}>
                    <RichText text={cell} />
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Badge({ value }: { value: string }) {
  return <span className={`badge badge--${value.toLowerCase()}`}>{value}</span>
}
