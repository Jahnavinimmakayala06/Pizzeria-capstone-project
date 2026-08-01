import React from 'react';
import toast from 'react-hot-toast';

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQuantity, onRemove, setCart }) {
  if (!isOpen) return null;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // ADD THIS FUNCTION HERE (Around Line 8):
  const handleCheckout = () => {
    if (cart.length === 0) return;

    toast.success('🎉 Order placed successfully! Your pizza is on the way.', {
      duration: 4000,
      style: {
        background: '#333',
        color: '#fff',
      },
    });

    setCart([]); // Clear cart
    onClose();   // Close drawer
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.drawer}>
        {/* Drawer Header */}
        <div style={styles.header}>
          <h2 style={{ margin: 0 }}>Your Order 🛒</h2>
          <button style={styles.checkoutBtn} onClick={handleCheckout}>Checkout Now →</button>
        </div>

        {/* Cart Items List */}
        <div style={styles.itemList}>
          {cart.length === 0 ? (
            <p style={{ color: '#888', textAlign: 'center', marginTop: '2rem' }}>
              Your cart is empty. Add some delicious pizzas!
            </p>
          ) : (
            cart.map((item) => (
              <div key={item.id} style={styles.cartItem}>
                <div>
                  <h4 style={{ margin: '0 0 5px 0' }}>{item.name}</h4>
                  <span style={{ color: '#f39c12', fontWeight: 'bold' }}>
                    ₹{item.price * item.quantity}
                  </span>
                </div>

                <div style={styles.quantityControls}>
                  <button 
                    style={styles.qtyBtn} 
                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span style={{ margin: '0 8px' }}>{item.quantity}</span>
                  <button 
                    style={styles.qtyBtn} 
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                  <button 
                    style={styles.removeBtn} 
                    onClick={() => onRemove(item.id)}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer & Checkout */}
        {cart.length > 0 && (
          <div style={styles.footer}>
            <div style={styles.totalRow}>
              <span>Total Amount:</span>
              <span style={{ color: '#f39c12', fontSize: '1.2rem', fontWeight: 'bold' }}>
                ₹{total}
              </span>
            </div>
            <button 
              style={styles.checkoutBtn} 
              onClick={() => alert('Order Placed Successfully! 🍕')}
            >
              Checkout Now →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(0,0,0,0.7)',
    zIndex: 1000,
    display: 'flex',
    justifyContent: 'flex-end'
  },
  drawer: {
    width: '380px',
    height: '100%',
    backgroundColor: '#1e1e1e',
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    padding: '1.5rem',
    boxSizing: 'border-box'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #333',
    paddingBottom: '1rem'
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: '#fff',
    fontSize: '1.5rem',
    cursor: 'pointer'
  },
  itemList: {
    flexGrow: 1,
    overflowY: 'auto',
    margin: '1rem 0'
  },
  cartItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: '0.8rem',
    borderRadius: '6px',
    marginBottom: '0.8rem'
  },
  quantityControls: { display: 'flex', alignItems: 'center' },
  qtyBtn: {
    backgroundColor: '#333',
    color: '#fff',
    border: 'none',
    width: '26px',
    height: '26px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  removeBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    marginLeft: '10px'
  },
  footer: {
    borderTop: '1px solid #333',
    paddingTop: '1rem'
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '1rem',
    fontSize: '1.1rem'
  },
  checkoutBtn: {
    width: '100%',
    backgroundColor: '#e67e22',
    color: '#fff',
    border: 'none',
    padding: '0.8rem',
    borderRadius: '6px',
    fontSize: '1rem',
    fontWeight: 'bold',
    cursor: 'pointer'
  }
};