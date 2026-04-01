// Get the correct backend URL based on environment
const getBackendUrl = () => {
  // In production (Codespace), use the public URL
  if (window.location.hostname !== 'localhost') {
    // Get the current hostname and replace port 3000 with 5000
    const hostname = window.location.hostname;
    return `https://${hostname.replace('-3000', '-5000')}/api`;
  }
  // In development (localhost), use localhost
  return 'http://localhost:5000/api';
};

const API_URL = getBackendUrl();

class ApiService {
  constructor() {
    this.token = localStorage.getItem('token');
    console.log('API Service initialized with URL:', API_URL);
  }

  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }

  async request(endpoint, options = {}) {
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const url = `${API_URL}${endpoint}`;
    console.log(`Making ${options.method || 'GET'} request to:`, url);

    try {
      const response = await fetch(url, {
        ...options,
        headers,
        credentials: 'include'
      });

      const data = await response.json();

      if (!response.ok) {
        console.error('API Error:', { status: response.status, data });
        throw new Error(data.message || 'Something went wrong');
      }

      return data;
    } catch (error) {
      console.error(`API Error (${endpoint}):`, error);
      throw error;
    }
  }

  async login(email, password) {
    console.log('API: Calling login endpoint with', { email });
    try {
      const data = await this.request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      console.log('API: Login successful, setting token');
      this.setToken(data.token);
      return data;
    } catch (error) {
      console.error('API: Login failed', error);
      throw error;
    }
  }

  async getProfile() {
    return this.request('/auth/profile');
  }

  logout() {
    this.setToken(null);
  }

  async getCustomers() {
    return this.request('/customers');
  }

  async createCustomer(customerData) {
    return this.request('/customers', {
      method: 'POST',
      body: JSON.stringify(customerData)
    });
  }

  async getRecharges() {
    return this.request('/recharges');
  }

  async createRecharge(rechargeData) {
    return this.request('/recharges', {
      method: 'POST',
      body: JSON.stringify(rechargeData)
    });
  }

  async getCommission(startDate, endDate) {
    let url = '/commission';
    const params = new URLSearchParams();
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    if (params.toString()) url += `?${params.toString()}`;
    return this.request(url);
  }

  async getFloatBalance() {
    return this.request('/float');
  }

  async addFloat(amount, description) {
    return this.request('/float/add', {
      method: 'POST',
      body: JSON.stringify({ amount, description })
    });
  }
}

const apiService = new ApiService();
export default apiService;