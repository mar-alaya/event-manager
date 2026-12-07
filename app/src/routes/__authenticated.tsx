import { createFileRoute, Outlet } from '@tanstack/react-router'
import { useAuth, RedirectToSignIn } from '@clerk/react'

export const Route = createFileRoute('/__authenticated')({
  component: RouteComponent,
})

function RouteComponent() {
  const { isLoaded, isSignedIn } = useAuth()

  if (!isLoaded) {
    return <p>Loading account...</p>
  }

  if (!isSignedIn) {
    return <RedirectToSignIn />
  }

  return <Outlet />
}
