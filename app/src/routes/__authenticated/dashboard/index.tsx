import { fetchReservations } from '#/API/reservations'
import { fetchEvents } from '#/API/events'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'

import { ReservationCard } from '#/components/ReservationCard'
import { useUser } from '@clerk/react'

export const Route = createFileRoute('/__authenticated/dashboard/')({
  component: RouteComponent,
})

function RouteComponent() {
  // States & Settings
  const { user } = useUser()
  const userID = user?.id
  // Reservations Data Loading

  const {
    data: reservations,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ['reservations'],
    queryFn: fetchReservations,
  })

  const { data: events } = useQuery({
    queryKey: ['events'],
    queryFn: fetchEvents,
  })

  if (isPending) {
    return <p>Loading...</p>
  }

  if (isError) {
    return <p>Error: {error.message}</p>
  }

  const reservationsList = reservations.filter(
    (reservation) => reservation.user === userID,
  )

  const reservationsWithData = reservationsList.map((reservation) => {
    const event = events.find((event) => event.id === reservation.event)
    return { ...reservation, event }
  })

  return (
    <>
      <header>
        <div className="hero min-h-[30vh] bg-[#3C5EED] text-white">
          <h1 className="mb-5 text-5xl font-bold">My Account</h1>
        </div>
      </header>
      <main>
        <h2 className="text-center p-10 font-bold text-2xl">My Bookings</h2>
        <section className="mx-20">
          <div>
            <h3 className="text-center p-10 font-semibold text-xl">
              Upcoming Events
            </h3>
            {reservationsWithData.map((booking) => (
              <ReservationCard
                key={booking.id}
                imageUrl={booking.event?.imageUrl}
                title={booking.event?.title}
                date={booking.event?.date}
                location={booking.event?.location}
                tickets={booking.tickets}
              />
            ))}
          </div>
        </section>
      </main>
    </>
  )
}
