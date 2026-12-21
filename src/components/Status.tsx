import { site } from '../content/site'

/** A power light and where the apps stand, until they are out. */
export function Status({ detail }: { detail?: string }) {
  return (
    <p className="status">
      <span className="lamp" aria-hidden="true" />
      {site.status}
      {detail ? <span className="status-detail">{detail}</span> : null}
    </p>
  )
}
