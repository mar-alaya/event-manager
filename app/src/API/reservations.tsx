export async function saveReservation(formInput: unknown) {
  const response = await fetch('http://localhost:3000/reservations', {
    method: 'POST',
    headers: {
      'Content-type': 'application/json',
    },
    body: JSON.stringify(formInput),
  })

  if (!response.ok) {
    throw new Error('Error by saving the reservation')
  }

  return response.json()
}
