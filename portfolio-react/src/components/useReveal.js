import { useEffect, useRef } from 'react'

/**
 * Attaches an IntersectionObserver to all .reveal elements inside the
 * container returned by the ref, adding the .visible class when they enter
 * the viewport.  Returns the ref to attach to the section wrapper.
 */
export default function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const els = ref.current ? ref.current.querySelectorAll('.reveal') : []
    if (!els.length) return

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 100)
          obs.unobserve(entry.target)
        }
      })
    }, { threshold: 0.1 })

    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return ref
}
