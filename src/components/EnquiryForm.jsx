import { useState } from 'react'
import { contact, whatsappLink } from '../data/content'

const occasions = ['Wedding', 'Pre-wedding shoot', 'Engagement', 'Traditional ceremony', 'Reception', 'Event', 'Something else']
const empty = { name: '', phone: '', occasion: occasions[0], date: '', place: '', message: '' }

/** No backend: the enquiry is composed on the device and handed to WhatsApp or email. */
export default function EnquiryForm() {
  const [form, setForm] = useState(empty)
  const [sent, setSent] = useState('')
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const compose = () =>
    [
      'Hello AIRAA, I would like to enquire.',
      ' ',
      `Name: ${form.name}`,
      form.phone && `Phone: ${form.phone}`,
      `Occasion: ${form.occasion}`,
      form.date && `Date: ${form.date}`,
      form.place && `Location: ${form.place}`,
      form.message && `\n${form.message}`,
    ]
      .filter(Boolean)
      .join('\n')

  const submit = (e) => {
    e.preventDefault()
    const via = e.nativeEvent.submitter?.value === 'email' ? 'email' : 'whatsapp'
    if (via === 'email') {
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`${form.occasion} enquiry — ${form.name}`)}&body=${encodeURIComponent(compose())}`
    } else {
      window.open(whatsappLink(compose()), '_blank', 'noopener')
    }
    setSent(via === 'email' ? 'your email app' : 'WhatsApp')
  }

  return (
    <form onSubmit={submit} className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
      <label className="field">
        <span>Your name</span>
        <input required autoComplete="name" value={form.name} onChange={set('name')} />
      </label>
      <label className="field">
        <span>Phone (optional)</span>
        <input type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} />
      </label>
      <label className="field">
        <span>Occasion</span>
        <select value={form.occasion} onChange={set('occasion')}>
          {occasions.map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
      <label className="field">
        <span>Date (optional)</span>
        <input type="date" value={form.date} onChange={set('date')} />
      </label>
      <label className="field sm:col-span-2">
        <span>Venue or town (optional)</span>
        <input value={form.place} onChange={set('place')} />
      </label>
      <label className="field sm:col-span-2">
        <span>Tell us your story</span>
        <textarea rows="3" value={form.message} onChange={set('message')} />
      </label>

      <div className="flex flex-wrap gap-4 sm:col-span-2">
        <button type="submit" value="whatsapp" className="btn btn--solid">Send on WhatsApp</button>
        <button type="submit" value="email" className="btn">Send by email</button>
      </div>
      <p className="text-sm opacity-60 sm:col-span-2" role="status">
        {sent
          ? `Your message is ready in ${sent} — press send there to reach us.`
          : 'Opens a ready-written message in WhatsApp or your email app. Nothing is stored on this site.'}
      </p>
    </form>
  )
}
