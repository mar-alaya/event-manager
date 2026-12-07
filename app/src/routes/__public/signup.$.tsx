import { SignUp } from '@clerk/react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/__public/signup/$')({
  component: Signup,
})

function Signup() {
  return (
    <div className="mx-auto flex w-full max-w-md justify-center px-4 py-6 sm:px-6 sm:py-10">
      <SignUp
        path="/signup"
        signInUrl="/signin"
        fallbackRedirectUrl={'/dashboard'}
        signInFallbackRedirectUrl={'/dashboard'}
        fallback={'Loading...'}
      />
    </div>
  )
}
