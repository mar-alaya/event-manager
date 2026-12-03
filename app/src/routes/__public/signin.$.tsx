import { createFileRoute } from '@tanstack/react-router'
import { SignIn } from '@clerk/react'

export const Route = createFileRoute('/__public/signin/$')({
  component: Signin,
})

function Signin() {
  return (
    <div className="flex justify-center m-5">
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
