export default function Footer({ name, socials }) {
  return (
    <footer className="border-t border-brand/20 px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          &copy; {new Date().getFullYear()} {name}. Built with React, Vite and Tailwind CSS.
        </p>

        <ul className="flex items-center gap-4">
          {socials.map(({ id, label, icon, url }) => (
            <li key={id}>
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="text-xl text-brand-dark transition hover:text-brand dark:text-brand-light"
              >
                <i className={icon} aria-hidden="true" />
              </a>
            </li>
          ))}
          <li>
            <a
              href="#home"
              aria-label="Back to top"
              className="text-xl text-brand-dark transition hover:text-brand dark:text-brand-light"
            >
              <i className="fa-solid fa-arrow-up" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
