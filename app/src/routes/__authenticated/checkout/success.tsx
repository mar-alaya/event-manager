import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/__authenticated/checkout/success')({
  component: Success,
})

function Success() {
  return (
    <>
      <header>
        <div className="hero min-h-[30vh] bg-[#3C5EED] px-4 py-8 text-center text-white">
          <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            🎉 Reservation confirmed 🎉
          </h1>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-2xl flex-col items-center gap-5 px-4 py-8 text-center sm:px-6 sm:py-12">
        <h2 className="text-xl font-bold sm:text-2xl">
          Your reservation is confirmed!
        </h2>
        <p>
          You will receive an email with your tickets and all the additional
          data.
        </p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center">
          <Link
            to="/dashboard"
            className="btn h-11 w-full rounded-md border-transparent bg-[#3C5EED] px-5 font-semibold text-white shadow-none hover:bg-[#2D49C7] sm:w-auto"
          >
            My Reservations
          </Link>
          <Link
            to="/events"
            className="btn h-11 w-full rounded-md border-transparent bg-[#3c5fedb8] px-5 font-semibold text-white shadow-none hover:bg-[#2D49C7] sm:w-auto"
          >
            Make another booking
          </Link>
        </div>
      </main>
    </>
  )
}
