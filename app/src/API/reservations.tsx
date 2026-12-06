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

export async function fetchReservations() {
  const response = await fetch('http://localhost:3000/reservations')

  if (!response.ok) {
    throw new Error('Error by charging the reservations')
  }

  return response.json()
}

export async function cancelReservation(reservationId: string) {
  const response = await fetch(
    `http://localhost:3000/reservations/${reservationId}`,
    {
      method: 'DELETE',
      headers: {
        'Content-type': 'application/json',
      },
      body: JSON.stringify(reservationId),
    },
  )

  if (!response.ok) {
    throw new Error('Error by cancelling the reservation')
  }

  return response.json()
}
