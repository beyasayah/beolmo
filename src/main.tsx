import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './App';
import AIStylist from './pages/AIStylist';
import Account from './pages/Account';
import Navbar from './components/navbar'; // Import de ta Navbar centralisée
import './App.css'; // Import global pour les styles de base
import JeansPage from './pages/jeans';
import RobesPage from './pages/robes';
import PullsPage from './pages/pulls';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ai-stylist" element={<AIStylist />} />
        <Route path="/account" element={<Account />} />
        <Route path="/jeans" element={<JeansPage />} />
        <Route path="/robes" element={<RobesPage />} />
        <Route path="/pulls" element={<PullsPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
