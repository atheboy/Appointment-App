import React, { useState, useEffect } from 'react';
import styles from './Booking.module.css';
import { services, TIME_SLOTS, UNAVAILABLE_SLOTS } from './data';

export default function Booking({ preselectedService, onConfirm }) {
  const [selectedService, setSelectedService] = useState(preselectedService ? String(preselectedService.id) : '');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (preselectedService) setSelectedService(String(preselectedService.id));
  }, [preselectedService]);

  const service = services.find(s => String(s.id) === selectedService);
  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = () => {
    if (!selectedService || !name || !email || !date || !time) {
      setError('Please fill in all required fields and select a time slot.');
      return;
    }
    setError('');
    const ref = 'RES-' + Math.floor(100000 + Math.random() * 900000);
    onConfirm({
      id: ref,
      client: name,
      service: service.name,
      datetime: `${date} ${time}`,
      amount: service.price,
      status: 'confirmed',
      email,
      phone,
      notes,
    });
  };

  const formatDate = (d) => {
    if (!d) return '—';
    return new Date(d + 'T00:00:00').toLocaleDateString('en-NO', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <div className={`${styles.page} fade-in`}>
      <h1 className={styles.heading}>Book <span className={styles.accent}>Appointment</span></h1>
      <p className={styles.sub}>Fill in your details below</p>

      <div className={styles.wrapper}>
        <div className={styles.formCard}>
          <div className={styles.formTitle}>Appointment Details</div>

          {error && <div className={styles.error}>{error}</div>}

          <div className={styles.formGroup}>
            <label>Service *</label>
            <select value={selectedService} onChange={e => setSelectedService(e.target.value)}>
              <option value="">Select a service</option>
              {services.map(s => <option key={s.id} value={s.id}>{s.icon} {s.name} — kr {s.price}</option>)}
            </select>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Full Name *</label>
              <input type="text" placeholder="Your name" value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div className={styles.formGroup}>
              <label>Email *</label>
              <input type="email" placeholder="email@example.com" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Date *</label>
              <input type="date" min={today} value={date} onChange={e => setDate(e.target.value)} />
            </div>
            <div className={styles.formGroup}>
              <label>Phone (optional)</label>
              <input type="tel" placeholder="+47 000 00 000" value={phone} onChange={e => setPhone(e.target.value)} />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label>Select Time *</label>
            <div className={styles.timeSlots}>
              {TIME_SLOTS.map(slot => (
                <button
                  key={slot}
                  className={`${styles.slot} ${UNAVAILABLE_SLOTS.includes(slot) ? styles.unavailable : ''} ${time === slot ? styles.selected : ''}`}
                  onClick={() => !UNAVAILABLE_SLOTS.includes(slot) && setTime(slot)}
                  disabled={UNAVAILABLE_SLOTS.includes(slot)}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.formGroup}>
            <label>Notes (optional)</label>
            <textarea placeholder="Any special requests..." value={notes} onChange={e => setNotes(e.target.value)} />
          </div>

          <button className={`btn-gold ${styles.submitBtn}`} onClick={handleSubmit}>
            Confirm Booking
          </button>
        </div>

        <div className={styles.summary}>
          <div className={styles.summaryTitle}>Booking Summary</div>
          <div className={styles.row}><span>Service</span><span>{service ? service.name : '—'}</span></div>
          <div className={styles.row}><span>Date</span><span>{formatDate(date)}</span></div>
          <div className={styles.row}><span>Time</span><span>{time || '—'}</span></div>
          <div className={styles.row}><span>Duration</span><span>{service ? service.duration : '—'}</span></div>
          <div className={styles.row}><span>Client</span><span>{name || '—'}</span></div>
          <div className={styles.total}><span>Total</span><span>{service ? `kr ${service.price}` : '—'}</span></div>
        </div>
      </div>
    </div>
  );
}
