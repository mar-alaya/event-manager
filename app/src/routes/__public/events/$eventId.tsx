import { createFileRoute, useParams } from '@tanstack/react-router'

import { fetchEvents } from '#/API/events'
import { useQuery } from '@tanstack/react-query'

export const Route = createFileRoute('/__public/events/$eventId')({
  component: EventId,
})

function EventId() {
  const { eventId } = Route.useParams()

  const { data } = useQuery({
    queryKey: ['events'],
    queryFn: fetchEvents,
  })

  const selectedEvent = data.find((event) => event.id === eventId)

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
              <button className="btn bg-[#3C5EED] text-white">Book now</button>
            </div>
          </div>
        </div>
      </header>
      <main>
        <p>{selectedEvent.description}</p>
      </main>
    </>
  )
}
