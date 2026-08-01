import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PizzaList from './components/PizzaList';
import CartDrawer from './components/CartDrawer';
import {Toaster} from 'react-hot-toast';

export default function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Add to cart
  const handleAddToCart = (pizza) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === pizza.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === pizza.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...pizza, quantity: 1 }];
    });
  };

  // Update item quantity (+ or -)
  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(id);
    } else {
      setCart((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item))
      );
    }
  };

  // Remove single item
  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
  <div style={{ backgroundColor: '#121212', minHeight: '100vh', color: '#fff' }}>
    <Toaster position="top-right" reverseOrder={false} />

    {/* 1. Navbar goes right here at the top */}
    <Navbar 
      cartCount={totalCartCount} 
      onOpenCart={() => setIsCartOpen(true)} 
    />

    {/* 2. Page Content */}
    <Hero />
    <PizzaList onAddToCart={handleAddToCart} />

    {/* 3. Cart Drawer Overlay */}
    <CartDrawer
      isOpen={isCartOpen}
      onClose={() => setIsCartOpen(false)}
      cart={cart}
      onUpdateQuantity={handleUpdateQuantity}
      onRemove={handleRemoveItem}
    />
  </div>
);
}