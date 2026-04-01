// src/pages/Customers.js - Updated to show package info
import React, { useState, useEffect } from 'react';
import { getCustomers } from '../utils/localStorage';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = () => {
    const allCustomers = getCustomers();
    setCustomers(allCustomers);
  };

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.faibaNumber?.includes(searchTerm) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.contactNumber?.includes(searchTerm)
  );

  return (
    <div className="page-container">
      <h1 className="page-title">All Customers</h1>
      
      <div className="form-group">
        <input
          type="text"
          placeholder="Search by name, Faiba number, email, or contact..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ maxWidth: '300px' }}
        />
      </div>
      
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Faiba No</th>
              <th>Contact No</th>
              <th>Package</th>
              <th>Date Created</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map(customer => (
              <tr key={customer.id}>
                <td>{customer.name}</td>
                <td>{customer.email}</td>
                <td>{customer.faibaNumber || 'N/A'}</td>
                <td>{customer.contactNumber}</td>
                <td>{customer.package || 'N/A'}</td>
                <td>{new Date(customer.dateCreated).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Customers;