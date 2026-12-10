import { useEffect, useRef } from 'react'

export default function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null)
  const { title, category, details, features, tags, liveUrl, repoUrl } = project

  useEffect(() => {
    closeButtonRef.current?.focus()

    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)

    // stop the page behind the pop-up from scrolling
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-60 grid place-items-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-panel"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="rounded-full bg-brand/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-dark dark:text-brand-light">
              {category}
            </span>
            <h3 id="modal-title" className="mt-3 text-2xl font-extrabold">
              {title}
            </h3>
          </div>
          <button
            type="button"
            ref={closeButtonRef}
            onClick={onClose}
            aria-label="Close details"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-brand text-brand-dark hover:bg-brand hover:text-white dark:text-brand-light dark:hover:text-white"
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">{details}</p>

        <h4 className="mt-5 font-bold">Highlights</h4>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-600 dark:text-slate-300">
          {features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium dark:bg-white/10">
              {tag}
            </li>
          ))}
        </ul>

        {/* Links only show if you filled them in projects.js */}
        {(liveUrl || repoUrl) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
              >
                Live demo
              </a>
            )}
            {repoUrl && (
              <a
                href={repoUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border-2 border-brand px-5 py-2 text-sm font-semibold text-brand-dark hover:bg-brand hover:text-white dark:text-brand-light dark:hover:text-white"
              >
                Source code
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
