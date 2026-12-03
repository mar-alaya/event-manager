type EventCardProps = {
  title: string
  description: string
  imageUrl: string
  date: string
  location: string
  category: string
  price: number
  availableSeats: number
  handler: () => void
}

export function EventCard({
  title,
  description,
  imageUrl,
  date,
  location,
  category,
  price,
  availableSeats,
  handler,
}: EventCardProps) {
  return (
    <>
      <div className="card card-side bg-[#f6f8f9] shadow-md mx-20 border-gray-200 border">
        <figure>
          <img src={imageUrl} alt={title} className="max-w-2xs" />
        </figure>
        <div className="flex-1 p-5 flex flex-col gap-5">
          <p className="badge badge-outline badge-info">{category}</p>
          <h2 className="text-xl font-bold tracking-wide">{title}</h2>
          <p>{description}</p>
          <div className="flex gap-5 flex-wrap font-semibold text-gray-600">
            <p>📅 {date}</p>
            <p>📍 {location}</p>
          </div>
        </div>
        <div className="border-l border-gray-200 flex flex-col items-center justify-center gap-5 p-5">
          <div className=" flex flex-col gap-2">
            <p className="text-2xl font-bold">{price} €</p>
            <p className="text-gray-600 font-semibold">
              {availableSeats} places available
            </p>
            <button
              className="mt-5 btn bg-[#3C5EED] text-white"
              onClick={handler}
            >
              + Info
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
