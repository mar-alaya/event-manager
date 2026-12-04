import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/__authenticated/checkout/success')({
  component: Success,
})

function Success() {
  return (
    <>
      <header>
        <div className="hero min-h-[30vh] bg-[#3C5EED] text-white">
          <h1 className="mb-5 text-5xl font-bold">
            🎉 Reservation confirmed 🎉
          </h1>
        </div>
      </header>
      <main className="flex flex-col justify-center items-center m-20 gap-5">
        <h2 className="text-xl font-bold sm:text-2xl">
          Your reservation is confirmed!
        </h2>
        <p>
          You will receive an email with your tickets and all the additional
          data.
        </p>
        <div className="flex gap-5">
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
