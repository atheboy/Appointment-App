import React from 'react';
import styles from './Nav.module.css';

const tabs = [
  { id: 'listings', label: 'Services' },
  { id: 'booking', label: 'Book' },
  { id: 'confirmation', label: 'Confirmation' },
  { id: 'admin', label: 'Admin' },
];

export default function Nav({ page, setPage }) {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>Reservé<span>.</span></div>
      <div className={styles.tabs}>
        {tabs.map(t => (
          <button
            key={t.id}
            className={`${styles.tab} ${page === t.id ? styles.active : ''}`}
            onClick={() => setPage(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
