import { useEffect, useRef, useState } from 'react'

export default function Revelar({ children, className = '', atraso = 0 }) {
  const ref = useRef(null)
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisivel(true)
          observador.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    observador.observe(ref.current)
    return () => observador.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${atraso}ms` }}
      className={`transition duration-700 ease-out motion-reduce:transition-none ${
        visivel ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0 motion-reduce:opacity-100'
      } ${className}`}
    >
      {children}
    </div>
  )
}
