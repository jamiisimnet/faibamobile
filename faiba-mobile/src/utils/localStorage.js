// src/utils/localStorage.js - Updated
const CUSTOMERS_KEY = 'faiba_customers';
const RECHARGES_KEY = 'faiba_recharges';
const FLOAT_KEY = 'faiba_float';

// Initialize with sample data including packages
const initializeData = () => {
  if (!localStorage.getItem(CUSTOMERS_KEY)) {
    const sampleCustomers = [
      {
        id: 1,
        name: 'John Kamau',
        email: 'john@example.com',
        faibaNumber: '0712345678',
        contactNumber: '0722334455',
        package: 'Basic',
        mpesaNumber: '0712345678',
        paymentNumber: 'QWE123456',
        dateCreated: new Date('2024-01-15').toISOString()
      },
      {
        id: 2,
        name: 'Mary Wanjiku',
        email: 'mary@example.com',
        faibaNumber: '0723456789',
        contactNumber: '0711223344',
        package: 'Premium',
        mpesaNumber: '0723456789',
        paymentNumber: 'RTY789012',
        dateCreated: new Date('2024-01-20').toISOString()
      }
    ];
    localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(sampleCustomers));
  }
  
  if (!localStorage.getItem(RECHARGES_KEY)) {
    const sampleRecharges = [
      {
        id: 1,
        faibaNumber: '0712345678',
        amount: 500,
        date: new Date('2024-01-15').toISOString()
      },
      {
        id: 2,
        faibaNumber: '0723456789',
        amount: 1000,
        date: new Date('2024-01-20').toISOString()
      }
    ];
    localStorage.setItem(RECHARGES_KEY, JSON.stringify(sampleRecharges));
  }
  
  if (!localStorage.getItem(FLOAT_KEY)) {
    localStorage.setItem(FLOAT_KEY, '5000');
  }
};

initializeData();

export const getCustomers = () => {
  const customers = localStorage.getItem(CUSTOMERS_KEY);
  return customers ? JSON.parse(customers) : [];
};

export const addCustomer = (customer) => {
  const customers = getCustomers();
  customers.push(customer);
  localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(customers));
};

export const getRecharges = () => {
  const recharges = localStorage.getItem(RECHARGES_KEY);
  return recharges ? JSON.parse(recharges) : [];
};

export const addRecharge = (recharge) => {
  const recharges = getRecharges();
  recharges.push(recharge);
  localStorage.setItem(RECHARGES_KEY, JSON.stringify(recharges));
  
  // Deduct from float
  const floatBalance = getFloatBalance();
  const newBalance = floatBalance - recharge.amount;
  updateFloatBalance(newBalance);
};

export const getFloatBalance = () => {
  const balance = localStorage.getItem(FLOAT_KEY);
  return balance ? parseFloat(balance) : 0;
};

export const updateFloatBalance = (balance) => {
  localStorage.setItem(FLOAT_KEY, balance.toString());
};