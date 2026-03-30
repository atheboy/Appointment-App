import React, { useState } from 'react';
import Nav from './Nav';
import Listings from './Listings';
import Booking from './Booking';
import Confirmation from './Confirmation';
import Admin from './Admin';
import { initialBookings } from './data';

export default function App() {
  const [page, setPage] = useState('listings');
  const [bookings, setBookings] = useState(initialBookings);
  const [preselectedService, setPreselectedService] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const handleSelectService = (service) => {
    setPreselectedService(service);
    setPage('booking');
  };

  const handleConfirmBooking = (booking) => {
    setBookings(prev => [booking, ...prev]);
    setConfirmedBooking(booking);
    setPage('confirmation');
  };

  const handleChangeStatus = (id, status) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
  };

  return (
    <div>
      <Nav page={page} setPage={setPage} />
      {page === 'listings' && <Listings onSelectService={handleSelectService} />}
      {page === 'booking' && (
        <Booking
          preselectedService={preselectedService}
          onConfirm={handleConfirmBooking}
          setPage={setPage}
        />
      )}
      {page === 'confirmation' && (
        <Confirmation
          booking={confirmedBooking}
          setPage={setPage}
        />
      )}
      {page === 'admin' && (
        <Admin
          bookings={bookings}
          onChangeStatus={handleChangeStatus}
          setPage={setPage}
        />
      )}
    </div>
  );
}
