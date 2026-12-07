import { createFileRoute } from '@tanstack/react-router'
import { SignIn } from '@clerk/react'

export const Route = createFileRoute('/__public/signin/$')({
  component: Signin,
})

function Signin() {
  return (
    <div className="mx-auto flex w-full max-w-md justify-center px-4 py-6 sm:px-6 sm:py-10">
      <SignIn
        path="/signin"
        signUpUrl="/signup"
        fallbackRedirectUrl={'/dashboard'}
        signUpFallbackRedirectUrl={'/dashboard'}
        fallback={'Loading...'}
      />
    </div>
  )
}
