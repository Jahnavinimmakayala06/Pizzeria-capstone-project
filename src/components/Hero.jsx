import React from 'react';

export default function Hero() {
  return (
    <section style={styles.hero}>
      <div style={styles.content}>
        <span style={styles.tag}>HAND-STRETCHED • STONE-BAKED • DELIVERED HOT</span>
        <h1 style={styles.title}>Good mood.<br/>Great pizza.</h1>
        <p style={styles.subtitle}>
          Honest ingredients, bold flavours and the softest crust in town.
        </p>
        <div style={styles.buttons}>
          <a href="#order" style={styles.primaryBtn}>Order now →</a>
          <a href="#build" style={styles.secondaryBtn}>Build your own</a>
        </div>
      </div>
    </section>
  );
}

const styles = {
  title: {
    fontSize: '3rem',     // Keep whatever existing styles you had here
    color: '#fff',
    lineHeight: '1.2',    // <-- The line height fix
    marginBottom: '1rem'
  },
  primaryBtn: {
    textDecoration: 'none',
    fontWeight: 'bold'
  },
  // ... rest of your styles
};