import { Arrow, Button } from '../components/Button'
import symbol from '../assets/brand/symbol-dark.webp'

export function NotFound() {
  return (
    <section className="nosignal" aria-labelledby="nosignal-title">
      <div className="container">
        <img className="nosignal__art" src={symbol} alt="" width={960} height={924} />
        <p className="eyebrow">No signal</p>
        <h1 id="nosignal-title" className="sec-title">
          The page you tuned to isn’t broadcasting.
        </h1>
        <p>Check the address, or go back to the start and pick a channel from there.</p>
        <div className="section__foot">
          <Button to="/">
            Back to the overview <Arrow />
          </Button>
        </div>
      </div>
    </section>
  )
}
