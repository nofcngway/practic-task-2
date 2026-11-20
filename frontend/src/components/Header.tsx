import { Link } from '@tanstack/react-router'

function Header() {
  return (
    <header className="flex justify-center items-center h-20 w-auto mx-20 rounded-2xl shadow-lg">
      <nav className="container flex justify-between text-cyan-500 ">
        <Link to="/">Магазин</Link>
        <Link to="/about" className='hover:text-cyan-300 transition ease-in-out duration-300'>О нас</Link>
      </nav>
    </header>
  )
}

export default Header
