import { Outlet, createRootRoute } from '@tanstack/react-router'

import '../styles.css'
import { NavBar } from '#/components/Navbar'
import { Footer } from '#/components/Footer'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <>
      <div className="flex min-h-dvh flex-col">
        <NavBar />

        <div className="flex-1">
          <Outlet />
        </div>

        <Footer />
      </div>
    </>
  )
}
