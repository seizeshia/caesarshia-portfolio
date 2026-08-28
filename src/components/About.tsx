import { photos } from '../data'

export function About() {
  return (
    <section id="about">
      <div className="split">
        <img
          className="split__photo"
          src={photos.facts}
          alt="Workspace with laptop and phone"
        />
        <div>
          <h2>A few notes.</h2>
          <p>
            I am a user-focused engineer, developer, product manager, and
            learner, driven by enthusiasm for products that make a difference
            in people&apos;s lives. Solving real pain points is what keeps me
            building.
          </p>
          <p>
            For the last ten years I have worked at Cigna, now as a technical
            lead. Before that: FabFitFun, Deluxe, Condé Nast International, and
            Public Outreach — product, credit analysis, marketing, and
            fundraising in different kinds of companies.
          </p>
          <p>Hell&apos;s Kitchen, New York is home. I still like shipping more than talking about shipping.</p>
        </div>
      </div>
      <div className="nutshell">
        <p className="eyebrow">This is me in a nutshell</p>
        <h2>
          I&apos;m a technical lead and product-minded engineer: ten years at
          Cigna, still obsessed with access to care and teams that ship.
        </h2>
      </div>
    </section>
  )
}
