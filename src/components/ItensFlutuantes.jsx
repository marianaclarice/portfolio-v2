import { useEffect, useRef } from 'react'
import { Asterisk } from 'lucide-react'

const itens = [
  { chave: 'analise', angulo: 233, raio: 1.06 },
  { chave: 'desenvolvimento', angulo: 309, raio: 1 },
  { chave: 'design', angulo: 92, raio: 0.82 },
]

const SEGUNDOS_POR_VOLTA = 100

export default function ItensFlutuantes({ t }) {
  const refs = useRef([])

  useEffect(() => {
    const parado = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let quadro

    function animar(ms) {
      const s = parado ? 0 : ms / 1000
      itens.forEach((item, i) => {
        const el = refs.current[i]
        if (!el) return
        const a = (item.angulo * Math.PI) / 180 + (s / SEGUNDOS_POR_VOLTA) * 2 * Math.PI
        const onda = item.raio * (1 + 0.06 * Math.sin(3 * a + i * 2))
        const sobeDesce = Math.sin(s * 1.6 + i * 2.1) * 8
        el.style.left = `${50 + Math.cos(a) * 60 * onda}%`
        el.style.top = `${50 + Math.sin(a) * 40 * onda}%`
        el.style.transform = `translate(-50%, -50%) translateY(${sobeDesce}px)`
      })
      if (!parado) quadro = requestAnimationFrame(animar)
    }

    quadro = requestAnimationFrame(animar)
    return () => cancelAnimationFrame(quadro)
  }, [])

  return itens.map((item, i) => (
    <span
      key={item.chave}
      ref={(el) => (refs.current[i] = el)}
      className="absolute z-10 flex items-center gap-1 whitespace-nowrap rounded-full bg-slate-50/90 px-2 py-1 text-[clamp(10px,1.3vw,25px)] text-slate-700 dark:bg-slate-900/90 dark:text-slate-200"
    >
      <Asterisk className="size-[1.2em] text-[#F48FCD]" strokeWidth={3} />
      {t[item.chave]}
    </span>
  ))
}
