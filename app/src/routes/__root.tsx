import { Outlet, createRootRoute } from '@tanstack/react-router'

import '../styles.css'
import { NavBar } from '#/components/Navbar'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <>
      <NavBar />
      <Outlet />
    </>
  )
}
