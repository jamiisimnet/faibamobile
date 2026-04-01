// pages/Float.js
import React, { useState, useEffect } from 'react';
import { getFloatBalance, updateFloatBalance, getRecharges } from '../utils/localStorage';

const Float = () => {
  const [floatBalance, setFloatBalance] = useState(0);
  const [addAmount, setAddAmount] = useState('');
  const [message, setMessage] = useState('');
  const [recentTransactions, setRecentTransactions] = useState([]);

  useEffect(() => {
    loadFloatData();
  }, []);

  const loadFloatData = () => {
    const balance = getFloatBalance();
    setFloatBalance(balance);
    
    const recharges = getRecharges();
    const recent = recharges.slice(-5).reverse();
    setRecentTransactions(recent);
  };

  const handleAddFloat = (e) => {
    e.preventDefault();
    const amount = parseFloat(addAmount);
    
    if (amount && amount > 0) {
      const newBalance = floatBalance + amount;
      updateFloatBalance(newBalance);
      setFloatBalance(newBalance);
      setMessage(`Successfully added KSh ${amount} to float!`);
      setAddAmount('');
      
      setTimeout(() => {
        setMessage('');
      }, 3000);
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Float Management</h1>
      
      {message && <div className="alert alert-success">{message}</div>}
      
      <div className="dashboard-cards">
        <div className="card">
          <h3>Current Float Balance</h3>
          <div className="card-value">KSh {floatBalance.toLocaleString()}</div>
        </div>
      </div>
      
      <form onSubmit={handleAddFloat} style={{ marginTop: '30px' }}>
        <h3>Add to Float</h3>
        <div className="form-group">
          <label>Amount (KSh)</label>
          <input
            type="number"
            value={addAmount}
            onChange={(e) => setAddAmount(e.target.value)}
            required
            min="100"
            step="100"
            placeholder="Enter amount to add"
          />
        </div>
        
        <button type="submit" className="btn-submit">
          Add Float
        </button>
      </form>
      
      <div style={{ marginTop: '40px' }}>
        <h3>Recent Recharge Transactions</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Faiba Number</th>
                <th>Amount (KSh)</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map(transaction => (
                <tr key={transaction.id}>
                  <td>{new Date(transaction.date).toLocaleString()}</td>
                  <td>{transaction.faibaNumber}</td>
                  <td>{transaction.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Float;