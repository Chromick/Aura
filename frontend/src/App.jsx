import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Cars from './pages/Cars';
import Motorcycles from './pages/Motorcycles';
import Clothing from './pages/Clothing';
import Cart from './pages/Cart';
import ProtectedRoute from './routes/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Toaster
            position="top-right"
          toastOptions={{
            style: {
              background: '#0a0a0a',
              color: '#f5f0e6',
              border: '1px solid rgba(201, 169, 98, 0.4)',
            },
          }}
          />
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/cars"
              element={
                <ProtectedRoute>
                  <Cars />
                </ProtectedRoute>
              }
            />

            <Route
              path="/motorcycles"
              element={
                <ProtectedRoute>
                  <Motorcycles />
                </ProtectedRoute>
              }
            />

            <Route
              path="/clothing"
              element={
                <ProtectedRoute>
                  <Clothing />
                </ProtectedRoute>
              }
            />

            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <Cart />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
