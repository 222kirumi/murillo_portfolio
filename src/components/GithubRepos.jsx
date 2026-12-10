import { useEffect, useState } from 'react'

export default function GithubRepos({ username }) {
  const [repos, setRepos] = useState([])
  const [status, setStatus] = useState('loading')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    if (!username || username.startsWith('YOUR_')) {
      setStatus('setup')
      return
    }

    const controller = new AbortController()

    async function loadRepos() {
      try {
        setStatus('loading')
        const response = await fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`,
          { signal: controller.signal },
        )
        if (!response.ok) {
          throw new Error(
            response.status === 404 ? 'GitHub user not found.' : `GitHub error (${response.status}).`,
          )
        }
        const data = await response.json()
        setRepos(data)
        setStatus('success')
      } catch (error) {
        if (error.name === 'AbortError') return
        setErrorMessage(error.message || 'Something went wrong.')
        setStatus('error')
      }
    }

    loadRepos()
    return () => controller.abort()
  }, [username])

  return (
    <div className="mt-20">
      <h3 className="mb-6 text-center text-2xl font-bold">Latest on GitHub</h3>

      {status === 'setup' && (
        <p className="text-center text-slate-600 dark:text-slate-300">
          Add your GitHub username in <code className="rounded bg-slate-100 px-1 dark:bg-white/10">src/data/profile.js</code> to show your latest repositories here.
        </p>
      )}

      {status === 'loading' && (
        <p className="text-center text-slate-600 dark:text-slate-300" role="status">
          <i className="fa-solid fa-spinner fa-spin mr-2" aria-hidden="true" />
          Loading repositories...
        </p>
      )}

      {status === 'error' && (
        <p className="text-center text-red-600 dark:text-red-400" role="alert">
          Could not load repositories: {errorMessage}
        </p>
      )}

      {status === 'success' && repos.length === 0 && (
        <p className="text-center text-slate-600 dark:text-slate-300">No public repositories yet.</p>
      )}

      {status === 'success' && repos.length > 0 && (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map(({ id, name, description, html_url, language, stargazers_count }) => (
            <li key={id}>
              <a
                href={html_url}
                target="_blank"
                rel="noreferrer"
                className="flex h-full flex-col rounded-xl border border-brand/30 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg dark:bg-panel"
              >
                <p className="font-bold text-brand-dark dark:text-brand-light">{name}</p>
                <p className="mt-1 grow text-sm text-slate-600 dark:text-slate-300">
                  {description || 'No description yet.'}
                </p>
                <p className="mt-3 flex gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {language && <span>{language}</span>}
                  <span>
                    <i className="fa-regular fa-star mr-1" aria-hidden="true" />
                    {stargazers_count}
                  </span>
                </p>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
