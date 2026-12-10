import { useCallback, useMemo, useState } from 'react'
import SectionHeading from './SectionHeading'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import GithubRepos from './GithubRepos'

export default function Projects({ projects, githubUsername }) {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [selectedProject, setSelectedProject] = useState(null)

  const categories = useMemo(
    () => ['All', ...new Set(projects.map((project) => project.category))],
    [projects],
  )

  const visibleProjects = useMemo(() => {
    const search = query.trim().toLowerCase()
    return projects.filter((project) => {
      const matchesCategory = category === 'All' || project.category === category
      const matchesSearch =
        search === '' ||
        project.title.toLowerCase().includes(search) ||
        project.description.toLowerCase().includes(search) ||
        project.tags.some((tag) => tag.toLowerCase().includes(search))
      return matchesCategory && matchesSearch
    })
  }, [projects, category, query])

  const closeModal = useCallback(() => setSelectedProject(null), [])

  return (
    <section id="projects" className="scroll-mt-20 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Projects" subtitle="Some of the things I've built in class" />

        {/* Filter + search */}
        <div className="mb-10 flex flex-col items-center gap-4 md:flex-row md:justify-between">
          <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter projects by category">
            {categories.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setCategory(name)}
                aria-pressed={category === name}
                className={`rounded-full border-2 border-brand px-4 py-1.5 text-sm font-semibold transition ${
                  category === name
                    ? 'bg-brand text-white'
                    : 'text-brand-dark hover:bg-brand/10 dark:text-brand-light'
                }`}
              >
                {name}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects or tags..."
            aria-label="Search projects"
            className="w-full rounded-full border-2 border-brand/50 bg-white px-5 py-2 text-sm focus:border-brand focus:outline-none md:w-72 dark:bg-panel"
          />
        </div>

        {visibleProjects.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={setSelectedProject} />
            ))}
          </div>
        ) : (
          <p className="text-center text-slate-600 dark:text-slate-300">
            No projects matches your search :‹
          </p>
        )}

        <GithubRepos username={githubUsername} />
      </div>

      {selectedProject && <ProjectModal project={selectedProject} onClose={closeModal} />}
    </section>
  )
}
