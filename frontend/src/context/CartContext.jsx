import { createContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export const CartContext = createContext({});

const STORAGE_KEY = '@Aura:cart';

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setItems(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (item) => {
    setItems((current) => {
      const exists = current.find((entry) => entry.id === item.id && entry.type === item.type);
      if (exists) {
        toast.error('Esta peça já está nas suas reservas');
        return current;
      }
      toast.success(`${item.name} reservado`);
      return [...current, item];
    });
  };

  const removeItem = (id, type) => {
    setItems((current) => current.filter((entry) => !(entry.id === id && entry.type === type)));
    toast.success('Reserva removida');
  };

  const clearCart = () => setItems([]);

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, clearCart, total, count: items.length }}>
      {children}
    </CartContext.Provider>
  );
};
