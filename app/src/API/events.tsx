export async function fetchEvents() {
  const response = await fetch('http://localhost:3000/events')

  if (!response.ok) {
    throw new Error('Error by charging the events')
  }

  return response.json()
}
