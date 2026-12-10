export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-12 text-center">
      <h2 className="text-3xl font-extrabold sm:text-4xl">{title}</h2>
      <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-brand" />
      {subtitle && <p className="mt-4 text-slate-600 dark:text-slate-300">{subtitle}</p>}
    </div>
  )
}
