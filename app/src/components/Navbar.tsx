import { Show, UserButton } from '@clerk/react'
import { Link } from '@tanstack/react-router'

export function NavBar() {
  return (
    <div className="navbar shadow-sm bg-[#3C5EED] text-white font-semibold">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              aria-label="Menu"
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {' '}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{' '}
            </svg>
          </div>
          <ul
            tabIndex={-1}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <Link to="/events">Events</Link>
            </li>
          </ul>
        </div>
        <Link to="/" className="text-xl">
          Eventora
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <Link to="/events">Events</Link>
          </li>
        </ul>
      </div>
      <div className="navbar-end">
        <Show when={'signed-out'}>
          <Link to="/signin/$" className="btn btn-ghost text-white">
            Login
          </Link>
        </Show>
        <Show when={'signed-in'}>
          <UserButton />
        </Show>
      </div>
    </div>
  )
}
