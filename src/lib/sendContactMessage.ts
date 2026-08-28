import emailjs from '@emailjs/browser'
import { profile } from '../data'

export type ContactPayload = {
  name: string
  email: string
  message: string
}

function isConfigured(value: string | undefined): value is string {
  return Boolean(value?.trim())
}

/** Sends via EmailJS when keys exist, otherwise Formspree. */
export async function sendContactMessage(payload: ContactPayload): Promise<void> {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

  if (isConfigured(serviceId) && isConfigured(templateId) && isConfigured(publicKey)) {
    await emailjs.send(
      serviceId,
      templateId,
      {
        from_name: payload.name,
        reply_to: payload.email,
        message: payload.message,
        to_email: profile.email,
        title: `Message from ${payload.name} — caesarshia.com`,
      },
      { publicKey },
    )
    return
  }

  const formspreeId = import.meta.env.VITE_FORMSPREE_ID
  if (isConfigured(formspreeId)) {
    const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        message: payload.message,
        _subject: `Message from ${payload.name} — caesarshia.com`,
      }),
    })

    if (!response.ok) {
      throw new Error('Formspree request failed')
    }
    return
  }

  throw new Error('No email service configured')
}
