import { quote } from '../data'

export function Quote() {
  return (
    <figure className="quote">
      <p>&ldquo;{quote.text}&rdquo;</p>
      <cite>— {quote.by}</cite>
    </figure>
  )
}
