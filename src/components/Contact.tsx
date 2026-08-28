import { profile } from '../data'
import { ContactForm } from './ContactForm'
import { SiteMap } from './SiteMap'

export function Contact() {
  return (
    <section id="contact">
      <div className="section">
        <p className="eyebrow">Say hello</p>
        <div className="contact">
          <ContactForm />
          <aside className="contact-aside">
            <p>{profile.city}</p>
            <p>
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>
                {profile.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
            <p>
              <a href={profile.linkedIn} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              {' · '}
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </p>
          </aside>
        </div>
      </div>
      <SiteMap />
    </section>
  )
}
