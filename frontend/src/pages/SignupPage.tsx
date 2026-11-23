import { Link } from '@tanstack/react-router'

function SignupPage() {
  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-center text-2xl font-semibold tracking-tight text-slate-900">
          Регистрация
        </h1>

        <form action="" className="mt-6 space-y-4">
          <input
            type="email"
            placeholder="Mail"
            aria-label="Mail"
            className="block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <input
            type="password"
            placeholder="Password"
            aria-label="Password"
            className="block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <input
            type="password"
            placeholder="Confirm password"
            aria-label="Confirm password"
            className="block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Зарегистрироваться
          </button>
				</form>
				
				<p className="mt-6 text-center text-sm text-slate-600">
          Есть аккаунт?{' '}
          <Link
            to="/login"
            className="font-medium text-indigo-600 transition hover:text-indigo-700 hover:underline"
          >
            Войти
          </Link>
        </p>
      </div>
    </div>
  )
}

export default SignupPage