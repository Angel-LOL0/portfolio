import { useEffect, useState } from 'react'

interface Props {
  phrases: string[]
  typeSpeed?: number
  backSpeed?: number
  pause?: number
}

/** Reemplaza a typed.js (una dependencia menos) respetando prefers-reduced-motion. */
export default function Typewriter({
  phrases,
  typeSpeed = 55,
  backSpeed = 30,
  pause = 2000,
}: Props) {
  const [text, setText] = useState(phrases[0] ?? '')
  const [reduced, setReduced] = useState(true)

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  useEffect(() => {
    if (reduced || phrases.length === 0) return

    let index = 0
    let char = 0
    let deleting = false
    let timer: ReturnType<typeof setTimeout>

    const tick = () => {
      const phrase = phrases[index]
      char += deleting ? -1 : 1
      setText(phrase.slice(0, char))

      let delay = deleting ? backSpeed : typeSpeed
      if (!deleting && char === phrase.length) {
        deleting = true
        delay = pause
      } else if (deleting && char === 0) {
        deleting = false
        index = (index + 1) % phrases.length
        delay = 400
      }
      timer = setTimeout(tick, delay)
    }

    char = 0
    timer = setTimeout(tick, 600)
    return () => clearTimeout(timer)
  }, [phrases, reduced, typeSpeed, backSpeed, pause])

  return (
    <p
      className="text-ctp-subtext1 editor:justify-start terminal:justify-start flex min-h-8 items-center justify-center gap-2 font-mono text-base md:text-lg"
      aria-label={phrases.join('. ')}
    >
      <span className="text-accent" aria-hidden="true">
        {'>'}
      </span>
      <span aria-hidden="true">{text}</span>
      <span className="bg-accent animate-blink h-5 w-2" aria-hidden="true" />
    </p>
  )
}
