import { useEffect, useRef, useState } from 'react'

export default function Digitacao({ texto, className = '' }) {
  const ref = useRef(null)
  const [iniciou, setIniciou] = useState(false)
  const [tamanho, setTamanho] = useState(0)

  useEffect(() => {
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setIniciou(true)
          observador.disconnect()
        }
      },
      { threshold: 0.6 },
    )
    observador.observe(ref.current)
    return () => observador.disconnect()
  }, [])

  useEffect(() => {
    if (!iniciou || tamanho >= texto.length) return
    const espera = setTimeout(() => setTamanho(tamanho + 1), 75)
    return () => clearTimeout(espera)
  }, [iniciou, tamanho, texto])

  return (
    <h2 ref={ref} aria-label={texto} className={`relative whitespace-pre-wrap font-mono ${className}`}>
      <span aria-hidden="true" className="invisible">
        {texto}
      </span>
      <span aria-hidden="true" className="absolute inset-0">
        {texto.slice(0, tamanho)}
        <span className="inline-block h-[1em] w-[0.5ch] translate-y-[0.15em] animate-pulse bg-current" />
      </span>
    </h2>
  )
}
