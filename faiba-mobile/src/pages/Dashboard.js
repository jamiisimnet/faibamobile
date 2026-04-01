import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalRecharges: 0,
    floatBalance: 0
  });
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    loadData();
  }, [user, navigate]);

  const loadData = async () => {
    try {
      console.log('Loading dashboard data...');
      const customers = await api.getCustomers();
      const recharges = await api.getRecharges();
      const floatData = await api.getFloatBalance();
      
      setStats({
        totalCustomers: customers.length,
        totalRecharges: recharges.reduce((sum, r) => sum + r.amount, 0),
        floatBalance: floatData.balance
      });
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Loading...</div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Welcome back, {user?.name}!</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginTop: '20px' }}>
        <div style={{ padding: '20px', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h3>Total Customers</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{stats.totalCustomers}</p>
        </div>
        <div style={{ padding: '20px', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h3>Total Airtime Sold</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold' }}>KSh {stats.totalRecharges.toLocaleString()}</p>
        </div>
        <div style={{ padding: '20px', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h3>Float Balance</h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold' }}>KSh {stats.floatBalance.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;