// src/pages/RechargeHistory.js
import React, { useState, useEffect } from 'react';
import { getRecharges } from '../utils/localStorage';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const RechargeHistory = () => {
  const [recharges, setRecharges] = useState([]);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [filteredRecharges, setFilteredRecharges] = useState([]);

  useEffect(() => {
    loadRecharges();
  }, []);

  useEffect(() => {
    filterRechargesByDate();
  }, [startDate, endDate, recharges]);

  const loadRecharges = () => {
    const allRecharges = getRecharges();
    setRecharges(allRecharges);
    setFilteredRecharges(allRecharges);
  };

  const filterRechargesByDate = () => {
    if (!startDate && !endDate) {
      setFilteredRecharges(recharges);
      return;
    }
    
    const filtered = recharges.filter(recharge => {
      const rechargeDate = new Date(recharge.date);
      if (startDate && endDate) {
        return rechargeDate >= startDate && rechargeDate <= endDate;
      } else if (startDate) {
        return rechargeDate >= startDate;
      } else if (endDate) {
        return rechargeDate <= endDate;
      }
      return true;
    });
    setFilteredRecharges(filtered);
  };

  const totalAmount = filteredRecharges.reduce((sum, recharge) => sum + recharge.amount, 0);

  return (
    <div className="page-container">
      <h1 className="page-title">Recharge History</h1>
      
      <div className="date-range">
        <div className="date-input">
          <label>Start Date</label>
          <DatePicker
            selected={startDate}
            onChange={date => setStartDate(date)}
            selectsStart
            startDate={startDate}
            endDate={endDate}
            placeholderText="Select start date"
            className="form-control"
            dateFormat="dd/MM/yyyy"
          />
        </div>
        
        <div className="date-input">
          <label>End Date</label>
          <DatePicker
            selected={endDate}
            onChange={date => setEndDate(date)}
            selectsEnd
            startDate={startDate}
            endDate={endDate}
            minDate={startDate}
            placeholderText="Select end date"
            className="form-control"
            dateFormat="dd/MM/yyyy"
          />
        </div>
      </div>
      
      <div className="card" style={{ marginBottom: '20px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <h3 style={{ color: 'white' }}>Total Airtime Sold</h3>
        <div className="card-value" style={{ color: 'white' }}>KSh {totalAmount.toLocaleString()}</div>
        <p style={{ marginTop: '10px', fontSize: '14px', opacity: 0.9 }}>
          Based on {filteredRecharges.length} transaction(s)
        </p>
      </div>
      
      {filteredRecharges.length > 0 ? (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Faiba Number</th>
                <th>Amount (KSh)</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecharges.map(recharge => (
                <tr key={recharge.id}>
                  <td>{new Date(recharge.date).toLocaleString()}</td>
                  <td>{recharge.faibaNumber}</td>
                  <td><strong>KSh {recharge.amount}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="alert alert-info">
          No recharge transactions found for the selected date range.
        </div>
      )}
    </div>
  );
};

export default RechargeHistory;