// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import NewCustomer from './pages/NewCustomer';
import Customers from './pages/Customers';
import NewRecharge from './pages/NewRecharge';
import RechargeHistory from './pages/RechargeHistory';
import Commission from './pages/Commission';
import Float from './pages/Float';
import Profile from './pages/Profile';
import Layout from './components/Layout';
import './App.css';
import './styles/global.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Route */}
          <Route path="/login" element={<Login />} />
          
          {/* Protected Routes */}
          <Route path="/" element={<PrivateRoute />}>
            <Route element={<Layout />}>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="new-customer" element={<NewCustomer />} />
              <Route path="customers" element={<Customers />} />
              <Route path="new-recharge" element={<NewRecharge />} />
              <Route path="recharge-history" element={<RechargeHistory />} />
              <Route path="commission" element={<Commission />} />
              <Route path="float" element={<Float />} />
              <Route path="profile" element={<Profile />} />
            </Route>
          </Route>
          
          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;