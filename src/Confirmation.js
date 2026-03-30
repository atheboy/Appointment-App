import React from 'react';
import styles from './Confirmation.module.css';

export default function Confirmation({ booking, setPage }) {
  if (!booking) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <p style={{ color: 'var(--text-muted)' }}>No booking found. Please make a booking first.</p>
          <button className="btn-gold" style={{ marginTop: 20 }} onClick={() => setPage('listings')}>Browse Services</button>
        </div>
      </div>
    );
  }

  const formatDate = (dt) => {
    const [date, time] = dt.split(' ');
    const d = new Date(date + 'T00:00:00');
    return `${d.toLocaleDateString('en-NO', { day: 'numeric', month: 'long', year: 'numeric' })} at ${time}`;
  };

  return (
    <div className={`${styles.page} fade-in`}>
      <div className={styles.container}>
        <div className={styles.icon}>✓</div>
        <h1 className={styles.heading}>Booking <span className={styles.accent}>Confirmed</span></h1>
        <p className={styles.sub}>Your appointment has been successfully booked.</p>

        <div className={styles.refCard}>
          <div className={styles.refId}>{booking.id}</div>
          <div className={styles.row}><span>Service</span><span>{booking.service}</span></div>
          <div className={styles.row}><span>Client</span><span>{booking.client}</span></div>
          <div className={styles.row}><span>Date & Time</span><span>{formatDate(booking.datetime)}</span></div>
          {booking.email && <div className={styles.row}><span>Email</span><span>{booking.email}</span></div>}
          <div className={`${styles.row} ${styles.last}`}><span>Total Paid</span><span className={styles.price}>kr {booking.amount.toLocaleString()}</span></div>
        </div>

        <div className={styles.actions}>
          <button className="btn-outline" onClick={() => setPage('listings')}>Book Another</button>
          <button className="btn-gold" onClick={() => setPage('admin')}>View in Admin</button>
        </div>
      </div>
    </div>
  );
}
