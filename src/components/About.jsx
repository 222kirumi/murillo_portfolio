import SectionHeading from './SectionHeading'

export default function About({ paragraphs, education, techStack, skillGroups }) {
  return (
    <section id="about" className="scroll-mt-20 bg-slate-50 px-4 py-20 sm:px-6 dark:bg-panel/50">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="About & Skills" subtitle="A little about me and what I work with" />

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Left: background */}
          <div>
            <h3 className="mb-4 text-xl font-bold">My background</h3>
            {paragraphs.map((text) => (
              <p key={text} className="mb-4 leading-relaxed text-slate-600 dark:text-slate-300">
                {text}
              </p>
            ))}

            <h3 className="mt-8 mb-4 text-xl font-bold">Education</h3>
            <ul className="space-y-3">
              {education.map(({ id, title, place, period }) => (
                <li
                  key={id}
                  className="rounded-xl border border-brand/30 bg-white p-4 shadow-sm dark:bg-panel"
                >
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{place}</p>
                  <p className="text-sm font-medium text-brand-dark dark:text-brand-light">{period}</p>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 mb-4 text-xl font-bold">Tech stack</h3>
            <ul className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-brand/40 bg-brand/10 px-4 py-1.5 text-sm font-medium text-brand-dark dark:text-brand-light"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: skill bars */}
          <div className="space-y-6">
            {skillGroups.map(({ id, title, skills }) => (
              <div key={id} className="rounded-2xl border border-brand/30 bg-white p-6 shadow-sm dark:bg-panel">
                <h3 className="mb-4 text-lg font-bold">{title}</h3>
                <ul className="space-y-4">
                  {skills.map(({ name, level }) => (
                    <li key={name}>
                      <div className="mb-1 flex justify-between text-sm font-medium">
                        <span>{name}</span>
                        <span className="text-slate-500 dark:text-slate-400">{level}%</span>
                      </div>
                      <div
                        className="h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10"
                        role="progressbar"
                        aria-label={name}
                        aria-valuenow={level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div className="h-full rounded-full bg-brand" style={{ width: `${level}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
