type ReservationCardProps = {
  title: string
  date: string
  location: string
  tickets: number
  imageUrl: string
  cancelHandler: () => void
}

export function ReservationCard({
  title,
  date,
  location,
  tickets,
  imageUrl,
  cancelHandler,
}: ReservationCardProps) {
  return (
    <>
      <div className="card my-4 w-full overflow-hidden border border-gray-200 bg-[#f6f8f9] shadow-md sm:card-side">
        <figure className="w-full shrink-0 sm:w-40 lg:w-56">
          <img
            src={imageUrl}
            alt={title}
            className="h-40 w-full object-cover sm:h-full sm:min-h-40"
          />
        </figure>
        <div className="flex min-w-0 flex-1 flex-col gap-3 p-4 sm:p-5">
          <h2 className="text-xl font-bold tracking-wide">{title}</h2>
          <div className="flex gap-5 flex-wrap font-semibold text-gray-600">
            <p>📅 {date}</p>
            <p>📍 {location}</p>
          </div>
        </div>
        <div className="border-l border-gray-200 flex flex-col items-center justify-center gap-5 p-5">
          <div className=" flex flex-col gap-2">
            <p className="text-lg font-semibold text-center">
              𖤘 {tickets} ticket(s)
            </p>
            <button className="btn w-full bg-[#3C5EED] text-white">
              ⌕ View Booking
            </button>
            <button
              onClick={cancelHandler}
              className="btn w-full bg-[#c52921] text-white"
            >
              ❌️ Cancel Booking
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
