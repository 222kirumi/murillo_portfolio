import useTheme from './hooks/useTheme'
import { profile, techStack } from './data/profile'
import { skillGroups } from './data/skills'
import { projects } from './data/projects'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen bg-white text-slate-800 transition-colors dark:bg-ink dark:text-slate-100">
      <Navbar name={profile.name} theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero
          name={profile.name}
          typedWords={profile.typedWords}
          tagline={profile.tagline}
          socials={profile.socials}
        />
        <About
          paragraphs={profile.about}
          education={profile.education}
          techStack={techStack}
          skillGroups={skillGroups}
        />
        <Projects projects={projects} githubUsername={profile.githubUsername} />
        <Contact email={profile.email} socials={profile.socials} />
      </main>

      <Footer name={profile.name} socials={profile.socials} />
    </div>
  )
}
