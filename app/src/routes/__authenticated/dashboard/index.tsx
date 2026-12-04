import { fetchReservations } from '#/API/reservations'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/__authenticated/dashboard/')({
  component: RouteComponent,
})

function RouteComponent() {
  // Data Loading

  const { data, isPending, isError, error } = useQuery({
    queryKey: ['reservations'],
    queryFn: fetchReservations,
  })

  if (isPending) {
    return <p>Loading reservations...</p>
  }

  if (isError) {
    return <p>Error: {error.message}</p>
  }

  console.log(data)
  return (
    <>
      <header>
        <div className="hero min-h-[30vh] bg-[#3C5EED] text-white">
          <h1 className="mb-5 text-5xl font-bold">My Account</h1>
        </div>
      </header>
      <main>
        <section>
          <h2>My Bookings</h2>
          <div>
            <h3>Upcoming Events</h3>
          </div>
          <div>
            <h3>Past Events</h3>
          </div>
        </section>
      </main>
    </>
  )
}
