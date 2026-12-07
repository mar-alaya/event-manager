# Eventora

## Description

Event booking platform based on Eventora developed as a React and TypeScript project at Digital Career Institute (DCI).

Visitors can browse conferences, workshops, seminars and networking events, search by title and open a detail page to see the date, location and ticket price. Attendees sign in with Clerk to book a place.

The booking form lets attendees choose how many tickets they want and see the total as the quantity changes. In **My account**, signed-in users can see their reservations and cancel a booking. Event and reservation data are stored locally through a REST API provided by JSON Server.

## Features

- Browse and search events.
- Create an account and sign in with Clerk.
- Enter attendee details.
- Create reservations through the local REST API.
- See personal reservations through "My Account".
- Cancel a reservation after confirming the action.

## Technologies

- React
- TypeScript
- Vite
- TanStack Router
- TanStack Query
- TanStack Form
- Clerk
- Tailwind CSS
- DaisyUI
- JSON Server

## Design

- Visual style inspired by the Eventora website, with royal blue (`#3C5EED`), light backgrounds and dark text.
- Event cards with photography, event details and a button to open each event.
- Booking form with a separate summary for the event, ticket quantity and total price.
- Reusable components for navigation, event cards, reservation cards and search.

## What I Learned

- Create file-based routes and read an event ID from a dynamic URL.
- Fetch API data with TanStack Query and handle loading and error states.
- Use Clerk to identify the signed-in user and associate a reservation with their account.
- Manage form values and submissions with TanStack Form.
- Calculate a total from the ticket quantity and unit price.
- Filter events by title and display a message when there are no matches.
- Use `map` and `find` to combine a user's reservations with the corresponding event data.
- Create and cancel reservations with `POST` and `DELETE` requests.

## Installation

You need Node.js 22.12 or later. Run the project root, which contains `app/` and `data/`.

Keep both terminals running. Open [http://localhost:3001](http://localhost:3001) to use the app. The API serves the [events](http://localhost:3000/events) and [reservations](http://localhost:3000/reservations).

## Storage

Eventora uses `data/db.json` as its local data store. JSON Server reads the sample events and writes reservation changes to that file, so reservations remain available after refreshing the page. Clerk manages sign-in, and each reservation stores the Clerk user ID and the event ID.

This setup is intended for a local project demo with sample data. Payments are due at the venue in the booking flow. The application does not process payments online.

## Author

**Mar Alaya Melia**  
Software Development project at Digital Career Institute (DCI).
