import { useState, type FormEvent } from 'react'
import { profile } from '../data'
import { sendContactMessage } from '../lib/sendContactMessage'

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'unconfigured'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const payload = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      message: String(data.get('message') ?? ''),
    }

    setStatus('sending')

    try {
      await sendContactMessage(payload)
      form.reset()
      setStatus('sent')
    } catch (error) {
      const message = error instanceof Error ? error.message : ''
      setStatus(message.includes('No email service') ? 'unconfigured' : 'error')
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>
        Full name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Message
        <textarea name="message" required minLength={8} />
      </label>
      <button type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending' : 'Send'}
      </button>
      {status === 'sent' ? (
        <p className="form__status">Sent. I will get back to you.</p>
      ) : null}
      {status === 'unconfigured' ? (
        <p className="form__status">
          The inbox is not wired yet. Email me at{' '}
          <a href={`mailto:${profile.email}`}>{profile.email}</a>.
        </p>
      ) : null}
      {status === 'error' ? (
        <p className="form__status">
          Could not send just now. Email me at{' '}
          <a href={`mailto:${profile.email}`}>{profile.email}</a>.
        </p>
      ) : null}
    </form>
  )
}
