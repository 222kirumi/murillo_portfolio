import { useState } from 'react'
import Typewriter from './Typewriter'

export default function Hero({ name, typedWords, tagline, socials }) {
  const [imageOk, setImageOk] = useState(true)
  const initials = name
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('')

  return (
    <section id="home" className="scroll-mt-20 px-4 pt-28 pb-16 sm:px-6 md:pt-36 md:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div className="order-2 md:order-1">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand-dark dark:text-brand-light">
            Hello, I&apos;m
          </p>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">{name}</h1>
          <h2 className="mt-3 min-h-10 text-xl font-semibold sm:text-2xl lg:text-3xl">
            I&apos;m a{' '}min-h-10
            <span className="text-brand">
              <Typewriter words={typedWords} />
            </span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">{tagline}</p>

          {/* Call to action buttons */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-brand px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-brand-dark"
            >
              View my projects
            </a>
            <a
              href="#contact"
              className="rounded-full border-2 border-brand px-6 py-3 font-semibold text-brand-dark transition hover:bg-brand hover:text-white dark:text-brand-light dark:hover:text-white"
            >
              Contact me
            </a>
          </div>

          <ul className="mt-8 flex gap-3">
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

        <div className="order-1 flex justify-center md:order-2">
          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-brand/30 blur-2xl" aria-hidden="true" />
            {imageOk ? (
              <img
                src={`${import.meta.env.BASE_URL}profile.png`}
                alt={`Portrait of ${name}`}
                onError={() => setImageOk(false)}
                className="relative h-56 w-56 rounded-full object-cover shadow-2xl ring-4 ring-brand sm:h-72 sm:w-72"
              />
            ) : (
              <div className="relative grid h-56 w-56 place-items-center rounded-full bg-brand text-6xl font-extrabold text-white shadow-2xl sm:h-72 sm:w-72">
                {initials}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
