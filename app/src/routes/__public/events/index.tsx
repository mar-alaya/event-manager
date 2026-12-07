import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import type { ChangeEvent } from 'react'

import { useQuery } from '@tanstack/react-query'
import { fetchEvents } from '#/API/events'

import { EventCard } from '#/components/EventCard'
import { SearchBar } from '#/components/SearchBar'

export const Route = createFileRoute('/__public/events/')({
  component: Events,
})

function Events() {
  // States & Settings
  const [input, setInput] = useState('')

  // Data Loading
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

  // Search Bar Flow

  function handleSearch(event: ChangeEvent<HTMLInputElement>) {
    setInput(event.target.value)
  }

  const search = input.trim().toLowerCase()
  const results = data.filter((event) =>
    event.title.toLowerCase().includes(search),
  )

  console.log(results)

  return (
    <>
      <section className="text-center mt-5">
        <SearchBar input={input} handler={handleSearch} />
      </section>
      <section className="p-10">
        <div className="flex flex-col gap-5 mx-auto max-w-6xl px-4">
          <p className="text-center">
            {results.length === 0 ? <p>0 events found</p> : ''}
          </p>
          {results.map((event) => {
            return (
              <>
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
              </>
            )
          })}
          <p>{results.lenght === 0 ? 'No events found' : ''}</p>
        </div>
      </section>
    </>
  )
}
