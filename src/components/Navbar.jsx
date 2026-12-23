import { Moon, Sun } from 'lucide-react'

const botao =
  'rounded-lg border border-slate-200 px-3 py-1.5 cursor-pointer hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800'

export default function Navbar({ t, idioma, trocarIdioma, escuro, trocarTema }) {
  return (
    <header className="absolute inset-x-0 top-0 z-20 bg-transparent">
      <nav className="flex h-14 items-center justify-end gap-3 px-4 text-xs font-semibold uppercase sm:gap-10 sm:px-[8vw] sm:text-sm">
        <a href="#sobre">{t.sobre}</a>
        <a href="#projetos">{t.projetos}</a>
        <a href="#contato">{t.contato}</a>

        <div className="flex items-center gap-2">
          <button type="button" onClick={trocarIdioma} className={botao} aria-label="Trocar idioma">
            <span className={idioma === 'en' ? 'underline underline-offset-4' : ''}>EN</span>/
            <span className={idioma === 'pt' ? 'underline underline-offset-4' : ''}>PT</span>
          </button>
          <button type="button" onClick={trocarTema} className={botao} aria-label="Trocar tema">
            {escuro ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </nav>
      <div className="h-[2px] bg-linear-to-r from-white via-slate-700 to-white dark:from-slate-950 dark:via-white dark:to-slate-950" />
    </header>
  )
}
