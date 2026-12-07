import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { fetchEvents } from '#/API/events'
import { useState } from 'react'
import { useForm } from '@tanstack/react-form'
import { useUser } from '@clerk/react'
import { saveReservation } from '#/API/reservations'

export const Route = createFileRoute('/__authenticated/checkout/$eventId')({
  component: Checkout,
})

function Checkout() {
  // States & Settings
  const [tickets, setTickets] = useState(1)
  const { user } = useUser()
  const { eventId } = Route.useParams()
  const userID = user?.id
  const navigate = useNavigate()

  // Tickets Flow

  function handleAddTickets() {
    setTickets(tickets + 1)
  }

  function handleRemoveTickets() {
    setTickets(tickets - 1)
  }

  // Form Flow

  const form = useForm({
    defaultValues: {
      name: '',
      email: '',
      user: userID,
      event: eventId,
      tickets: null,
    },
    onSubmit: async ({ value }) => {
      const formInput = { ...value, tickets }
      saveReservation(formInput)
      navigate({ to: '/checkout/success' })
    },
  })

  // Data Loading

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

  return (
    <>
      <header>
        <div className="hero min-h-[30vh] bg-[#3C5EED] text-white">
          <h1 className="mb-5 text-5xl font-bold">Book your place</h1>
        </div>
      </header>
      <main className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-4 py-8 text-[#2C2E2F] sm:px-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <section className="rounded-lg border border-[#DCE2EB] bg-white p-5 sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">Attendee details</h2>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              form.handleSubmit()
            }}
            className="mt-6 space-y-4"
          >
            <form.Field name="name">
              {(field) => (
                <input
                  type="text"
                  className="input h-11 w-full rounded-md border-[#DCE2EB] bg-white px-3 text-base focus:border-[#3C5EED]"
                  placeholder="Max Mustermann"
                  required
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              )}
            </form.Field>

            <form.Field name="email">
              {(field) => (
                <input
                  type="email"
                  className="input h-11 w-full rounded-md border-[#DCE2EB] bg-white px-3 text-base focus:border-[#3C5EED]"
                  placeholder="max.mustermann@web.de"
                  required
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              )}
            </form.Field>

            <fieldset className="fieldset">
              <label className="label cursor-pointer items-start gap-3 text-sm leading-6 whitespace-normal text-[#2C2E2F]">
                <input
                  type="checkbox"
                  className="checkbox mt-0.5 size-5 shrink-0 rounded border-[#A9B5C8] checked:border-[#3C5EED] checked:bg-[#3C5EED] checked:text-white"
                  required
                />
                I agree to pay the full amount upon arrival at the venue.
              </label>
            </fieldset>

            <button
              type="submit"
              className={`btn h-11 w-full rounded-md border-transparent bg-[#3C5EED] px-5 font-semibold text-white shadow-none hover:bg-[#2D49C7] sm:w-auto ${tickets < 1 ? 'bg-gray-400' : ''}`}
              disabled={tickets < 1}
            >
              🔒︎ Confirm booking"
            </button>
          </form>
        </section>

        <section className="rounded-lg border border-[#DCE2EB] bg-white p-5 sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">Booking summary</h2>

          <div className="mt-6 grid items-start gap-x-4 gap-y-1.5 sm:grid-cols-[7rem_minmax(0,1fr)]">
            <img
              src={selectedEvent.imageUrl}
              className="mb-2 h-36 w-full rounded-md object-cover sm:row-span-4 sm:mb-0 sm:h-28"
            />
            <h3 className="text-base leading-snug font-semibold sm:col-start-2">
              {selectedEvent.title}
            </h3>
            <p className="text-sm text-[#5D6675] sm:col-start-2">
              {selectedEvent.date}
            </p>
            <p className="text-sm text-[#5D6675] sm:col-start-2">
              {selectedEvent.location}
            </p>
            <p className="badge badge-sm mt-1 h-auto justify-self-start rounded-md border-0 bg-[#EEF2FF] px-2.5 py-1 font-medium text-[#2D49C7] sm:col-start-2">
              {selectedEvent.availableSeats} tickets available
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#DCE2EB] py-5">
            <div>
              <p className="font-semibold">Tickets</p>
              <p className="mt-1 text-sm text-[#5D6675]">
                {selectedEvent.price} € per ticket
              </p>
            </div>

            <div className="flex shrink-0 items-center rounded-md border border-[#DCE2EB]">
              <button
                onClick={handleRemoveTickets}
                className={`btn btn-ghost size-10 rounded-none rounded-l-md p-0 text-lg text-[#3C5EED] hover:bg-[#EEF2FF] ${tickets < 1 ? 'bg-gray-200' : ''}`}
                disabled={tickets < 1}
              >
                -
              </button>
              <p className="flex h-10 w-10 items-center justify-center border-x border-[#DCE2EB] font-semibold tabular-nums">
                {tickets}
              </p>
              <button
                onClick={handleAddTickets}
                className="btn btn-ghost size-10 rounded-none rounded-r-md p-0 text-lg text-[#3C5EED] hover:bg-[#EEF2FF]"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-[#DCE2EB] pt-5 text-lg font-bold">
            <p>Total price</p>
            <p className="tabular-nums">{tickets * selectedEvent.price} €</p>
          </div>
        </section>
      </main>
    </>
  )
}
