import { Button } from '../components/Button'

export function NotFound() {
  return (
    <section className="page-head page-alone">
      <div className="wrap">
        <h1>No signal</h1>
        <p className="lead">There’s nothing at this address. The page may have moved, or the link may have a typo.</p>
        <div className="actions">
          <Button to="/">Go to the home page</Button>
          <Button to="/support" kind="secondary">
            Get help
          </Button>
        </div>
      </div>
    </section>
  )
}
