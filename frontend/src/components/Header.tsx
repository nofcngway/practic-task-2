import { Link } from '@tanstack/react-router'

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          to="/"
          className="rounded-lg text-lg font-semibold tracking-tight text-slate-900 transition hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          Магазин
        </Link>

        <Link
          to="/about"
          className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          activeProps={{ className: 'bg-indigo-50 text-indigo-600' }}
        >
          О нас
        </Link>
      </nav>
    </header>
  )
}

export default Header
