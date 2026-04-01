// pages/NewRecharge.js
import React, { useState } from 'react';
import { addRecharge } from '../utils/localStorage';

const NewRecharge = () => {
  const [formData, setFormData] = useState({
    faibaNumber: '',
    amount: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const recharge = {
      id: Date.now(),
      ...formData,
      amount: parseFloat(formData.amount),
      date: new Date().toISOString()
    };
    
    addRecharge(recharge);
    setMessage(`Airtime of KSh ${formData.amount} successfully sent to ${formData.faibaNumber}!`);
    
    setFormData({
      faibaNumber: '',
      amount: ''
    });
    
    setTimeout(() => {
      setMessage('');
    }, 3000);
  };

  return (
    <div className="page-container">
      <h1 className="page-title">New Recharge</h1>
      
      {message && <div className="alert alert-success">{message}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Faiba Number *</label>
          <input
            type="text"
            name="faibaNumber"
            value={formData.faibaNumber}
            onChange={handleChange}
            required
            placeholder="07XXXXXXXX"
          />
        </div>
        
        <div className="form-group">
          <label>Airtime Amount (KSh) *</label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            required
            min="10"
            step="10"
            placeholder="Enter amount"
          />
        </div>
        
        <button type="submit" className="btn-submit">
          Recharge
        </button>
      </form>
    </div>
  );
};

export default NewRecharge;