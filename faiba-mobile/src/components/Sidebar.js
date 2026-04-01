// src/components/Sidebar.js
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Faiba Mobile</h2>
      </div>
      
      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className={({ isActive }) => 
          isActive ? 'nav-link active' : 'nav-link'
        }>
          <span className="nav-icon">🏠</span>
          <span className="nav-text">Home</span>
        </NavLink>
        
        <div className="nav-group">
          <div className="nav-group-title">REGISTRATION</div>
          <NavLink to="/new-customer" className={({ isActive }) => 
            isActive ? 'nav-link sub-link active' : 'nav-link sub-link'
          }>
            <span className="nav-icon">➕</span>
            <span className="nav-text">New Customer</span>
          </NavLink>
          <NavLink to="/customers" className={({ isActive }) => 
            isActive ? 'nav-link sub-link active' : 'nav-link sub-link'
          }>
            <span className="nav-icon">👥</span>
            <span className="nav-text">Customers</span>
          </NavLink>
        </div>
        
        <div className="nav-group">
          <div className="nav-group-title">RECHARGE</div>
          <NavLink to="/new-recharge" className={({ isActive }) => 
            isActive ? 'nav-link sub-link active' : 'nav-link sub-link'
          }>
            <span className="nav-icon">💸</span>
            <span className="nav-text">New Recharge</span>
          </NavLink>
          <NavLink to="/recharge-history" className={({ isActive }) => 
            isActive ? 'nav-link sub-link active' : 'nav-link sub-link'
          }>
            <span className="nav-icon">📊</span>
            <span className="nav-text">Recharge History</span>
          </NavLink>
        </div>
        
        <div className="nav-group">
          <div className="nav-group-title">COMMISSION</div>
          <NavLink to="/commission" className={({ isActive }) => 
            isActive ? 'nav-link sub-link active' : 'nav-link sub-link'
          }>
            <span className="nav-icon">💰</span>
            <span className="nav-text">Commission</span>
          </NavLink>
          <NavLink to="/float" className={({ isActive }) => 
            isActive ? 'nav-link sub-link active' : 'nav-link sub-link'
          }>
            <span className="nav-icon">⚡</span>
            <span className="nav-text">Float</span>
          </NavLink>
        </div>
        
        <NavLink to="/profile" className={({ isActive }) => 
          isActive ? 'nav-link active' : 'nav-link'
        }>
          <span className="nav-icon">👤</span>
          <span className="nav-text">Profile</span>
        </NavLink>
        
        <button onClick={handleLogout} className="logout-btn">
          <span className="nav-icon">🚪</span>
          <span className="nav-text">Logout</span>
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;