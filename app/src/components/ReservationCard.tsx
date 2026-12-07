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
      <div className="card sm:card-side bg-[#f6f8f9] shadow-md border-gray-200 border my-5">
        <figure>
          <img src={imageUrl} alt={title} className="max-w-3xs" />
        </figure>
        <div className="flex-1 p-5 flex flex-col gap-5">
          <h2 className="text-xl font-bold tracking-wide">{title}</h2>
          <div className="flex gap-5 flex-wrap font-semibold text-gray-600">
            <p>📅 {date}</p>
            <p>📍 {location}</p>
          </div>
        </div>
        <div className="border-l border-gray-200 flex flex-col items-center justify-center gap-5 p-5">
          <div className=" flex flex-col gap-2">
            <p className="text-xl font-bold">𖤘 {tickets} ticket(s)</p>
            <button className="mt-5 btn bg-[#3C5EED] text-white">
              ⌕ View Booking
            </button>
            <button
              onClick={cancelHandler}
              className="mt-5 btn bg-[#c52921] text-white"
            >
              ❌️ Cancel Booking
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
