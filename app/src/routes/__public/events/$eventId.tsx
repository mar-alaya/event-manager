import { createFileRoute, useNavigate, useParams } from '@tanstack/react-router'

import { fetchEvents } from '#/API/events'
import { useQuery } from '@tanstack/react-query'
import { useAuth } from '@clerk/react'

export const Route = createFileRoute('/__public/events/$eventId')({
  component: EventId,
})

function EventId() {
  // Data Loading
  const { eventId } = Route.useParams()
  const navigate = useNavigate()
  const { isLoaded, isSignedIn } = useAuth()

  const { data, isPending, isError, error } = useQuery({
    queryKey: ['events'],
    queryFn: fetchEvents,
  })

  if (isPending) {
    return <p>Loading Events...</p>
  }

  if (isError) {
    return <p>Error: {error.message}</p>
  }

  const selectedEvent = data.find((event) => event.id === eventId)

  if (!selectedEvent) {
    return <p>Event not found</p>
  }

  // Btn Handler

  function handleBookNow() {
    if (isSignedIn) {
      navigate({ to: `/checkout/${selectedEvent.id}` })
    } else {
      navigate({ to: '/signin/$' })
    }
  }

  return (
    <>
      <header>
        <div
          className="hero min-h-[50vh]"
          style={{
            backgroundImage: `url(${selectedEvent.imageUrl})`,
          }}
        >
          <div className="hero-overlay"></div>
          <div className="hero-content text-neutral-content text-center">
            <div className="max-w-md">
              <h1 className="mb-5 text-5xl font-bold">{selectedEvent.title}</h1>
              <p className="mb-5">
                <p className="font-semibold">📅 {selectedEvent.date}</p>
                <p className="font-semibold">📍 {selectedEvent.location}</p>
              </p>
              <button
                onClick={handleBookNow}
                className="btn bg-[#3C5EED] text-white"
              >
                Book now
              </button>
            </div>
          </div>
        </div>
      </header>
      <main className="flex m-10 justify-center gap-10">
        <section>
          <p className="badge badge-outline badge-info">
            {selectedEvent.category}
          </p>
          <h2 className="font-bold text-xl my-4">About this event</h2>
          <p>{selectedEvent.description}</p>
        </section>
        <section className="border-gray-400 border p-10">
          <h2 className="font-bold text-xl my-4">Event details</h2>
          <p className="text-2xl font-bold my-2">{selectedEvent.price} €</p>
          <p className="text-gray-600 font-semibold">
            {selectedEvent.availableSeats} places available
          </p>
          <p className="font-semibold text-gray-600 my-2">
            📅 {selectedEvent.date}
          </p>
        </section>
      </main>
    </>
  )
}
