export default function ProjectCard({ project, onOpen }) {
  const { title, description, category, tags } = project

  return (
    <article className="flex flex-col rounded-2xl border border-brand/30 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:bg-panel">
      <span className="mb-3 w-fit rounded-full bg-brand/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-dark dark:text-brand-light">
        {category}
      </span>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{description}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li key={tag} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium dark:bg-white/10">
            {tag}
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => onOpen(project)}
        className="mt-6 w-fit rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark"
      >
        View details
      </button>
    </article>
  )
}
