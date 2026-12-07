import { fetchReservations, cancelReservation } from '#/API/reservations'
import { fetchEvents } from '#/API/events'
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query'
import { createFileRoute, Link } from '@tanstack/react-router'

import { ReservationCard } from '#/components/ReservationCard'
import { useUser } from '@clerk/react'

export const Route = createFileRoute('/__authenticated/dashboard/')({
  component: RouteComponent,
})

function RouteComponent() {
  // States & Settings
  const { user } = useUser()
  const userID = user?.id
  const queryClient = useQueryClient()

  const cancelBooking = useMutation({
    mutationFn: cancelReservation,
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: ['reservations'] })
    },
  })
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

  // Reservation Cards
  const reservationsList = reservations.filter(
    (reservation) => reservation.user === userID,
  )

  const reservationsWithData = reservationsList.map((reservation) => {
    const event = events.find((event) => event.id === reservation.event)
    return { ...reservation, event }
  })

  // Cancel Booking

  function handleCancelClick(reservationId: string) {
    const confirmed = window.confirm(
      'Are you sure you want to cancel this booking?',
    )

    if (!confirmed) return

    cancelBooking.mutate(reservationId)
  }

  return (
    <>
      <header>
        <div className="hero min-h-[30vh] bg-[#3C5EED] px-4 py-8 text-center text-white">
          <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            My Account
          </h1>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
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
                cancelHandler={() => handleCancelClick(booking.id)}
              />
            ))}
            {reservationsWithData.length < 1 ? (
              <div className="text-center bg-gray-100 p-10 rounded-md">
                <p>No Reservations Found</p>
                <Link to="/events" className="mt-5 btn bg-[#3C5EED] text-white">
                  Browse Events
                </Link>
              </div>
            ) : null}
          </div>
        </section>
      </main>
    </>
  )
}
