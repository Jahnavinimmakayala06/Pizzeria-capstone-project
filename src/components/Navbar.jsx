import React from 'react';

export default function Navbar({ cartCount, onOpenCart }) {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>🍕 Pizzeria</div>
      <div style={styles.links}>
        <a href="#story" style={styles.link}>Our story</a>
        <a href="#order" style={styles.link}>Order Pizza</a>
        <a href="#build" style={styles.link}>Build Ur Pizza</a>
      </div>
      <button style={styles.cartBtn} onClick={onOpenCart}>
        Cart <span style={styles.badge}>{cartCount}</span>
      </button>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.2rem 2rem',
    backgroundColor: '#121212',
    color: '#fff',
    borderBottom: '1px solid #333'
  },
  logo: { fontSize: '1.5rem', fontWeight: 'bold' },
  links: { display: 'flex', gap: '1.5rem' },
  link: { color: '#ccc', textDecoration: 'none' },
  cartBtn: {
    backgroundColor: '#f39c12',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    fontWeight: 'bold',
    cursor: 'pointer'
  },
  badge: {
    backgroundColor: '#000',
    color: '#fff',
    borderRadius: '50%',
    padding: '2px 7px',
    marginLeft: '5px',
    fontSize: '0.8rem'
  }
};