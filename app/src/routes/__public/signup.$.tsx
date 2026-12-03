import { SignUp } from '@clerk/react'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/__public/signup/$')({
  component: Signup,
})

function Signup() {
  return (
    <div className="flex justify-center m-5">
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
