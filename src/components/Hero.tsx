import { photos } from '../data'

export function Hero() {
  return (
    <section className="hero" id="top">
      <img
        className="hero__image"
        src={photos.hero}
        alt="Person working on a laptop in a dim room"
      />
      <h1 className="hero__title">Product &amp; craft.</h1>
    </section>
  )
}
