import { Link } from '@tanstack/react-router'

export function Hero() {
  return (
    <>
      <div
        className="hero min-h-screen"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1503428593586-e225b39bddfe?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D)',
        }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content text-left w-full max-w-none justify-start px-6 md:px-16 text-white">
          <div className="max-w-lg">
            <h1 className="mb-5 text-5xl font-bold">Find your next event</h1>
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
