import React, { useState } from 'react';
import styles from './Listings.module.css';
import { services } from './data';

export default function Listings({ onSelectService }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const filtered = services.filter(s =>
    (!search || s.name.toLowerCase().includes(search.toLowerCase()) || s.desc.toLowerCase().includes(search.toLowerCase())) &&
    (!category || s.category === category)
  );

  return (
    <div className={`${styles.page} fade-in`}>
      <h1 className={styles.heading}>Find Your <span className={styles.accent}>Service</span></h1>
      <p className={styles.sub}>Browse and book premium appointments</p>

      <div className={styles.searchBar}>
        <input
          type="text"
          placeholder="Search services..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">All categories</option>
          <option value="wellness">Wellness</option>
          <option value="beauty">Beauty</option>
          <option value="consulting">Consulting</option>
          <option value="fitness">Fitness</option>
        </select>
        <button className="btn-gold" onClick={() => {}}>Search</button>
      </div>

      {filtered.length === 0 && (
        <p className={styles.noResults}>No services match your search.</p>
      )}

      <div className={styles.grid}>
        {filtered.map(s => (
          <div key={s.id} className={styles.card} onClick={() => onSelectService(s)}>
            <div className={styles.cardBar} />
            <div className={styles.icon}>{s.icon}</div>
            <div className={styles.name}>{s.name}</div>
            <div className={styles.desc}>{s.desc}</div>
            <div className={styles.meta}>
              <div>
                <span className={styles.price}>kr {s.price}</span>
                <span className={styles.duration}>{s.duration}</span>
              </div>
              <span className={styles.available}>Available</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
