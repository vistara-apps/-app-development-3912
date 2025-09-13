import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import SubscriptionPage from './pages/SubscriptionPage';
import SuppliersPage from './pages/SuppliersPage';
import AboutPage from './pages/AboutPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/subscription" element={<SubscriptionPage />} />
      <Route path="/suppliers" element={<SuppliersPage />} />
      <Route path="/about" element={<AboutPage />} />
    </Routes>
  );
}

export default App;