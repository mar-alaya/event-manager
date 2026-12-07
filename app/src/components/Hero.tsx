import { Link } from '@tanstack/react-router'

export function Hero() {
  return (
    <>
      <div
        className="hero min-h-screen bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1503428593586-e225b39bddfe?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D)',
        }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content mx-auto w-full max-w-6xl justify-start px-4 py-10 text-left text-white sm:px-6">
          <div className="max-w-lg">
            <h1 className="mb-5 text-3xl font-bold sm:text-4xl lg:text-5xl">
              Find your next event
            </h1>
            <p className="mb-5">
              Discover conferences, hands-on workshops, and networking events.
              Find one that interests you and book your place.
            </p>
            <Link to="/events" className="btn bg-[#3C5EED] text-white">
              Browse events
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
