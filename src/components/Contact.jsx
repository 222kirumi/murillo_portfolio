import { useState } from 'react'
import SectionHeading from './SectionHeading'

const emptyForm = { name: '', email: '', message: '' }

function validate({ name, email, message }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = 'Please enter a valid email address.'
  if (message.trim().length < 10) errors.message = 'Your message should be at least 10 characters.'
  return errors
}

const inputClass =
  'w-full rounded-xl border-2 bg-white px-4 py-3 focus:border-brand focus:outline-none dark:bg-panel'

export default function Contact({ email, socials }) {
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => ({ ...previous, [name]: undefined }))
    setSent(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const foundErrors = validate(values)
    setErrors(foundErrors)
    if (Object.keys(foundErrors).length > 0) return

    const subject = encodeURIComponent(`Portfolio message from ${values.name}`)
    const body = encodeURIComponent(`${values.message}\n\nFrom: ${values.name} (${values.email})`)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`

    setSent(true)
    setValues(emptyForm)
  }

  return (
    <section id="contact" className="scroll-mt-20 bg-slate-50 px-4 py-20 sm:px-6 dark:bg-panel/50">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Contact Me" subtitle="Have a question or want to work together? Send me a message." />

        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="flex items-center gap-3 text-lg">
              <i className="fa-solid fa-envelope text-brand" aria-hidden="true" />
              <a href={`mailto:${email}`} className="font-medium hover:text-brand">
                {email}
              </a>
            </p>

            <ul className="mt-6 flex gap-3">
              {socials.map(({ id, label, icon, url }) => (
                <li key={id}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center rounded-full border-2 border-brand text-lg text-brand-dark transition hover:scale-110 hover:bg-brand hover:text-white dark:text-brand-light dark:hover:text-white"
                  >
                    <i className={icon} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-semibold">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={values.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                className={`${inputClass} ${errors.name ? 'border-red-500' : 'border-brand/40'}`}
              />
              {errors.name && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-semibold">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                className={`${inputClass} ${errors.email ? 'border-red-500' : 'border-brand/40'}`}
              />
              {errors.email && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="message" className="mb-1 block text-sm font-semibold">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={values.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                className={`${inputClass} ${errors.message ? 'border-red-500' : 'border-brand/40'}`}
              />
              {errors.message && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="rounded-full bg-brand px-8 py-3 font-semibold text-white shadow-lg transition hover:bg-brand-dark"
            >
              Send message
            </button>

            {sent && (
              <p className="text-sm font-medium text-green-700 dark:text-green-400" role="status">
                Thank you! Your email app should open so you can send the message.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
