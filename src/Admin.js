import React, { useState } from 'react';
import styles from './Admin.module.css';

const STATUS_FILTERS = ['all', 'confirmed', 'pending', 'cancelled'];

export default function Admin({ bookings, onChangeStatus, setPage }) {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const total = bookings.length;
  const confirmed = bookings.filter(b => b.status === 'confirmed').length;
  const pending = bookings.filter(b => b.status === 'pending').length;
  const revenue = bookings.filter(b => b.status !== 'cancelled').reduce((a, b) => a + b.amount, 0);

  const filtered = bookings.filter(b => {
    const matchFilter = filter === 'all' || b.status === filter;
    const matchSearch = !search ||
      b.client.toLowerCase().includes(search.toLowerCase()) ||
      b.service.toLowerCase().includes(search.toLowerCase()) ||
      b.id.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <div className={`${styles.page} fade-in`}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.heading}>Admin <span className={styles.accent}>Panel</span></h1>
          <p className={styles.sub}>Manage all appointments</p>
        </div>
        <button className="btn-gold" onClick={() => setPage('booking')}>+ New Booking</button>
      </div>

      <div className={styles.stats}>
        <div className={styles.statCard}>
          <div className={styles.statVal}>{total}</div>
          <div className={styles.statLabel}>Total Bookings</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statVal}>{confirmed}</div>
          <div className={styles.statLabel}>Confirmed</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statVal}>{pending}</div>
          <div className={styles.statLabel}>Pending</div>
        </div>
        <div className={styles.statCard}>
          <div className={`${styles.statVal} ${styles.gold}`}>kr {revenue.toLocaleString()}</div>
          <div className={styles.statLabel}>Revenue</div>
        </div>
      </div>

      <div className={styles.controls}>
        <div className={styles.filters}>
          {STATUS_FILTERS.map(f => (
            <button
              key={f}
              className={`${styles.filterBtn} ${filter === f ? styles.active : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <input
          className={styles.searchInput}
          type="text"
          placeholder="Search by name, service, or ref..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className={styles.tableWrap}>
        {filtered.length === 0 ? (
          <div className={styles.empty}>No bookings match your filters.</div>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Ref</th>
                <th>Client</th>
                <th>Service</th>
                <th>Date & Time</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(b => (
                <tr key={b.id}>
                  <td className={styles.ref}>{b.id}</td>
                  <td className={styles.clientName}>{b.client}</td>
                  <td>{b.service}</td>
                  <td>{b.datetime}</td>
                  <td>kr {b.amount.toLocaleString()}</td>
                  <td>
                    <span className={`${styles.statusBadge} ${styles[b.status]}`}>
                      {b.status.charAt(0).toUpperCase() + b.status.slice(1)}
                    </span>
                  </td>
                  <td>
                    {b.status !== 'confirmed' && (
                      <button className={styles.actionBtn} onClick={() => onChangeStatus(b.id, 'confirmed')}>
                        Confirm
                      </button>
                    )}
                    {b.status !== 'pending' && b.status !== 'cancelled' && (
                      <button className={styles.actionBtn} onClick={() => onChangeStatus(b.id, 'pending')}>
                        Pending
                      </button>
                    )}
                    {b.status !== 'cancelled' && (
                      <button className={`${styles.actionBtn} ${styles.danger}`} onClick={() => onChangeStatus(b.id, 'cancelled')}>
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
