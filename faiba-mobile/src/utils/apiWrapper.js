import api from '../services/api';

// Wrapper functions to maintain compatibility with existing code
export const getCustomers = async () => {
  try {
    return await api.getCustomers();
  } catch (error) {
    console.error('Error fetching customers:', error);
    return [];
  }
};

export const addCustomer = async (customer) => {
  try {
    return await api.createCustomer(customer);
  } catch (error) {
    console.error('Error adding customer:', error);
    throw error;
  }
};

export const getRecharges = async () => {
  try {
    return await api.getRecharges();
  } catch (error) {
    console.error('Error fetching recharges:', error);
    return [];
  }
};

export const addRecharge = async (recharge) => {
  try {
    return await api.createRecharge(recharge);
  } catch (error) {
    console.error('Error adding recharge:', error);
    throw error;
  }
};

export const getFloatBalance = async () => {
  try {
    const data = await api.getFloatBalance();
    return data.balance;
  } catch (error) {
    console.error('Error fetching float balance:', error);
    return 0;
  }
};

export const addFloat = async (amount, description) => {
  try {
    return await api.addFloat(amount, description);
  } catch (error) {
    console.error('Error adding float:', error);
    throw error;
  }
};

export const getCommission = async (startDate, endDate) => {
  try {
    return await api.getCommission(startDate, endDate);
  } catch (error) {
    console.error('Error fetching commission:', error);
    return { totalAmount: 0, totalCommission: 0, transactions: [] };
  }
};