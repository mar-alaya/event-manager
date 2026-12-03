import { createFileRoute, useNavigate } from '@tanstack/react-router'

import { useQuery } from '@tanstack/react-query'
import { fetchEvents } from '#/API/events'

import { EventCard } from '#/components/EventCard'

export const Route = createFileRoute('/__public/events/')({
  component: Events,
})

function Events() {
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

  return (
    <>
      <section className="p-10">
        <div className="flex flex-col gap-5">
          {data.map((event) => {
            return (
              <EventCard
                key={event.id}
                title={event.title}
                description={event.description}
                imageUrl={event.imageUrl}
                date={event.date}
                location={event.location}
                category={event.category}
                price={event.price}
                availableSeats={event.availableSeats}
                handler={() => navigate({ to: `/events/${event.id}` })}
              />
            )
          })}
        </div>
      </section>
    </>
  )
}
