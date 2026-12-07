import { createFileRoute, useNavigate, useParams } from '@tanstack/react-router'

import { fetchEvents } from '#/API/events'
import { useQuery } from '@tanstack/react-query'

export const Route = createFileRoute('/__public/events/$eventId')({
  component: EventId,
})

function EventId() {
  // Data Loading
  const { eventId } = Route.useParams()
  const navigate = useNavigate()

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
    navigate({ to: `/checkout/${selectedEvent.id}` })
  }

  return (
    <>
      <header>
        <div
          className="hero min-h-[45svh] bg-cover bg-center sm:min-h-[50svh]"
          style={{
            backgroundImage: `url(${selectedEvent.imageUrl})`,
          }}
        >
          <div className="hero-overlay"></div>
          <div className="hero-content px-4 py-8 text-center text-white sm:px-6">
            <div className="max-w-md">
              <h1 className="mb-5 text-3xl font-bold sm:text-4xl lg:text-5xl">
                {selectedEvent.title}
              </h1>
              <div className="mb-5">
                <p className="font-semibold">📅 {selectedEvent.date}</p>
                <p className="font-semibold">📍 {selectedEvent.location}</p>
              </div>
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
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-start">
        <section className="min-w-0 flex-1">
          <p className="badge badge-outline badge-info">
            {selectedEvent.category}
          </p>
          <h2 className="font-bold text-xl my-4">About this event</h2>
          <p>{selectedEvent.description}</p>
        </section>
        <section className="w-full rounded-lg border border-[#DCE2EB] p-5 sm:p-6 lg:w-80 lg:shrink-0">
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
