# Reservé — Appointment Booking App

A full-featured React appointment booking application with a dark luxury aesthetic.

## Features

- **Services Listings** — searchable/filterable grid of services with category filters
- **Booking Form** — client details, date picker, time slot selection, live summary panel
- **Confirmation Screen** — auto-generated reference ID and full booking summary
- **Admin Panel** — stats dashboard, filter/search bookings, confirm/cancel actions

## Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Build for Production

```bash
npm run build
```

## Tech Stack

- React 18
- CSS Modules
- Google Fonts (Playfair Display + DM Sans)

## Project Structure

```
src/
├── App.js              # Root component, state management
├── data.js             # Services data and seed bookings
├── Nav.js              # Navigation bar
├── Listings.js         # Services search & grid
├── Booking.js          # Booking form + live summary
├── Confirmation.js     # Booking confirmation screen
├── Admin.js            # Admin dashboard
├── index.css           # Global styles & CSS variables
└── *.module.css        # Component-scoped styles
```
