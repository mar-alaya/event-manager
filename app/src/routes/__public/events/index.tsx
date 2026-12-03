import { createFileRoute } from '@tanstack/react-router'

import { useQuery } from '@tanstack/react-query'
import { fetchEvents } from '#/API/events'

export const Route = createFileRoute('/__public/events/')({
  component: Events,
})

function Events() {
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

  console.log(data)

  return <div>Hello "/events/"!</div>
}
