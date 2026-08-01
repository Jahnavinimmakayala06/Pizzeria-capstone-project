import React, { useState } from 'react';
import { pizzaMenu } from '../data/pizzas.js';

export default function PizzaList({ onAddToCart }) {
  // State to track which pizza's "What's inside" dropdown is open
  const [openIngredients, setOpenIngredients] = useState({});

  const toggleIngredients = (id) => {
    setOpenIngredients((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section id="order" style={styles.section}>
      <h2 style={styles.heading}>02 BROWSE THE PIZZA MENU</h2>
      <p style={styles.subheading}>Pizza details, prices and food-type indicators</p>

      <div style={styles.grid}>
        {pizzaMenu.map((pizza) => (
          <div key={pizza.id} style={styles.card}>
            {/* Food Type Indicator */}
            <div style={styles.badgeContainer}>
              <span style={pizza.type === 'veg' ? styles.vegBadge : styles.nonVegBadge}>
                {pizza.type === 'veg' ? '🟢 Veg' : '🔴 Non-Veg'}
              </span>
            </div>

            {/* Pizza Image */}
            <img src={pizza.image} alt={pizza.name} style={styles.image} />

            {/* Card Info */}
            <div style={styles.cardBody}>
              <div style={styles.headerRow}>
                <h3 style={styles.title}>{pizza.name}</h3>
                <span style={styles.price}>₹{pizza.price}</span>
              </div>

              <p style={styles.desc}>{pizza.description}</p>

              {/* Collapsible Ingredients */}
              <div style={styles.ingredientsSection}>
                <button 
                  style={styles.toggleBtn} 
                  onClick={() => toggleIngredients(pizza.id)}
                >
                  {openIngredients[pizza.id] ? '▲ Hide details' : '► What\'s inside'}
                </button>
                {openIngredients[pizza.id] && (
                  <p style={styles.ingredientsList}>{pizza.ingredients}</p>
                )}
              </div>

              {/* Add to Cart Button */}
                  <button style={styles.addBtn} onClick={() => onAddToCart(pizza)}>
                Add to cart +
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: { padding: '3rem 2rem', backgroundColor: '#181818', color: '#fff' },
  heading: { fontSize: '1.2rem', color: '#e67e22', margin: 0 },
  subheading: { color: '#888', marginBottom: '2rem', fontSize: '0.9rem' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem'
  },
  card: {
    backgroundColor: '#242424',
    borderRadius: '10px',
    overflow: 'hidden',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    border: '1px solid #333'
  },
  badgeContainer: { position: 'absolute', top: '10px', left: '10px', zIndex: 2 },
  vegBadge: { backgroundColor: 'rgba(0,128,0,0.8)', color: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold' },
  nonVegBadge: { backgroundColor: 'rgba(200,0,0,0.8)', color: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold' },
  image: { width: '100%', height: '200px', objectFit: 'cover' },
  cardBody: { padding: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.8rem', flexGrow: 1 },
  headerRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  title: { margin: 0, fontSize: '1.2rem' },
  price: { fontSize: '1.2rem', fontWeight: 'bold', color: '#f39c12' },
  desc: { color: '#aaa', fontSize: '0.85rem', margin: 0, lineHeight: '1.4' },
  ingredientsSection: { marginTop: 'auto' },
  toggleBtn: { background: 'none', border: 'none', color: '#e67e22', cursor: 'pointer', padding: 0, fontSize: '0.85rem' },
  ingredientsList: { color: '#ccc', fontSize: '0.8rem', backgroundColor: '#1a1a1a', padding: '0.5rem', borderRadius: '4px', marginTop: '0.5rem' },
  addBtn: {
    width: '100%',
    padding: '0.7rem',
    backgroundColor: '#000',
    color: '#fff',
    border: '1px solid #444',
    borderRadius: '5px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '0.5rem'
  }
};