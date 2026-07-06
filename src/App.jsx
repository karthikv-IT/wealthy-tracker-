import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Expenses from './pages/Expenses';
import Reports from './pages/Reports';
import Categories from './pages/Categories';
import Settings from './pages/Settings';

export default function App() {
  const [globalSearch, setGlobalSearch] = useState('');

  return (
    <Layout globalSearch={globalSearch} onGlobalSearch={setGlobalSearch}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/expenses" element={<Expenses globalSearch={globalSearch} />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Layout>
  );
}
