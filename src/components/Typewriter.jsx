import { useEffect, useState } from 'react'

export default function Typewriter({ words, speed = 90, pause = 1400 }) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[wordIndex]
    let delay = deleting ? speed / 2 : speed
    let nextStep

    if (!deleting && text === word) {
      delay = pause
      nextStep = () => setDeleting(true)
    } else if (deleting && text === '') {
      delay = 300
      nextStep = () => {
        setDeleting(false)
        setWordIndex((index) => (index + 1) % words.length)
      }
    } else {
      nextStep = () =>
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
    }

    const timer = setTimeout(nextStep, delay)
    return () => clearTimeout(timer)
  }, [text, deleting, wordIndex, words, speed, pause])

  return (
    <span>
      {text}
      <span className="ml-0.5 inline-block h-[1em] w-0.75 translate-y-[0.15em] animate-pulse bg-brand" />
    </span>
  )
}
