import { Show, UserButton } from '@clerk/react'
import { Link } from '@tanstack/react-router'

export function NavBar() {
  return (
    <nav className="bg-[#3C5EED] text-white shadow-sm">
      <div className="mx-auto flex min-h-14 w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:px-6">
        <Link to="/" className="shrink-0 text-lg sm:text-xl">
          Eventora
        </Link>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm sm:gap-x-5 sm:text-base">
          <Link to="/events">Events</Link>

          <Show when="signed-out">
            <Link to="/signin/$">Login</Link>
          </Show>

          <Show when="signed-in">
            <Link to="/dashboard">My Account</Link>
            <UserButton />
          </Show>
        </div>
      </div>
    </nav>
  )
}
