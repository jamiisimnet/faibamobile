const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();

const corsOptions = {
  origin: [
    'https://glowing-cod-v67wpq6qvvpq266pw-3000.app.github.dev',
    'http://localhost:3000',
    'http://localhost:5000'
  ],
  credentials: true,
  optionsSuccessStatus: 200
};


// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage (works immediately without file permission issues)
let users = [
  {
    id: 1,
    username: 'admin',
    email: 'admin@faiba.com',
    password: 'dummy', //not used in demo
    name: 'Admin User',
    dealer: 'Faiba Main Dealer',
    phoneNumber: '0712345678',
    createdAt: new Date().toISOString()
  }
];

let customers = [
  {
    id: 1,
    name: 'John Kamau',
    email: 'john@example.com',
    contactNumber: '0712345678',
    faibaNumber: '0712345678',
    package: 'Basic',
    mpesaNumber: '0712345678',
    paymentReference: 'QWE123456',
    frontImage: '',
    backImage: '',
    dateCreated: new Date('2024-01-15').toISOString()
  },
  {
    id: 2,
    name: 'Mary Wanjiku',
    email: 'mary@example.com',
    contactNumber: '0723456789',
    faibaNumber: '0723456789',
    package: 'Premium',
    mpesaNumber: '0723456789',
    paymentReference: 'RTY789012',
    frontImage: '',
    backImage: '',
    dateCreated: new Date('2024-01-20').toISOString()
  }
];

let recharges = [
  {
    id: 1,
    faibaNumber: '0712345678',
    amount: 500,
    date: new Date('2024-01-15').toISOString(),
    userId: 1
  },
  {
    id: 2,
    faibaNumber: '0723456789',
    amount: 1000,
    date: new Date('2024-01-20').toISOString(),
    userId: 1
  }
];

let floatTransactions = [
  {
    id: 1,
    balance: 5000,
    lastUpdated: new Date().toISOString(),
    transactionType: 'Initial',
    amount: 5000,
    description: 'Initial float balance'
  }
];

// Helper functions
const getFloatBalance = () => {
  return floatTransactions[floatTransactions.length - 1]?.balance || 0;
};

// Authentication middleware
const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }
  
  try {
    const decoded = jwt.verify(token, 'your-secret-key');
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

// ==================== AUTH ROUTES ====================
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('Login attempt with email:', email);
    console.log('Available users:', users.map(u => ({ email: u.email, username: u.username })));


    const user = users.find(u => u.email === email || u.username === email);
    console.log('Found user:', user);
    
    if (!user) {
      console.log('User not found!');
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    // For demo, accept any password
    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name },
      'your-secret-key',
      { expiresIn: '7d' }
    );
    console.log('Login succesful for:' , user.email);
    
    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        dealer: user.dealer,
        phoneNumber: user.phoneNumber
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.get('/api/auth/profile', authMiddleware, (req, res) => {
  const user = users.find(u => u.id === req.user.id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.json({
    id: user.id,
    name: user.name,
    email: user.email,
    dealer: user.dealer,
    phoneNumber: user.phoneNumber
  });
});

// ==================== CUSTOMER ROUTES ====================
app.get('/api/customers', authMiddleware, (req, res) => {
  res.json(customers);
});

app.post('/api/customers', authMiddleware, (req, res) => {
  const newCustomer = {
    id: customers.length + 1,
    ...req.body,
    dateCreated: new Date().toISOString()
  };
  customers.push(newCustomer);
  res.status(201).json(newCustomer);
});

app.put('/api/customers/:id', authMiddleware, (req, res) => {
  const id = parseInt(req.params.id);
  const index = customers.findIndex(c => c.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Customer not found' });
  }
  customers[index] = { ...customers[index], ...req.body };
  res.json(customers[index]);
});

app.delete('/api/customers/:id', authMiddleware, (req, res) => {
  const id = parseInt(req.params.id);
  customers = customers.filter(c => c.id !== id);
  res.json({ message: 'Customer deleted' });
});

// ==================== RECHARGE ROUTES ====================
app.get('/api/recharges', authMiddleware, (req, res) => {
  res.json(recharges);
});

app.post('/api/recharges', authMiddleware, (req, res) => {
  const { faibaNumber, amount } = req.body;
  const newRecharge = {
    id: recharges.length + 1,
    faibaNumber,
    amount: parseFloat(amount),
    date: new Date().toISOString(),
    userId: req.user.id
  };
  recharges.push(newRecharge);
  
  // Update float balance
  const currentBalance = getFloatBalance();
  const newBalance = currentBalance - parseFloat(amount);
  floatTransactions.push({
    id: floatTransactions.length + 1,
    balance: newBalance,
    lastUpdated: new Date().toISOString(),
    transactionType: 'Recharge',
    amount: parseFloat(amount),
    description: `Recharge for ${faibaNumber}`
  });
  
  res.status(201).json(newRecharge);
});

// ==================== COMMISSION ROUTES ====================
app.get('/api/commission', authMiddleware, (req, res) => {
  const { startDate, endDate } = req.query;
  let filteredRecharges = [...recharges];
  
  if (startDate && endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    filteredRecharges = recharges.filter(r => {
      const date = new Date(r.date);
      return date >= start && date <= end;
    });
  } else if (startDate) {
    const start = new Date(startDate);
    filteredRecharges = recharges.filter(r => new Date(r.date) >= start);
  } else if (endDate) {
    const end = new Date(endDate);
    filteredRecharges = recharges.filter(r => new Date(r.date) <= end);
  }
  
  const totalAmount = filteredRecharges.reduce((sum, r) => sum + r.amount, 0);
  const commissionRate = 0.05;
  const totalCommission = totalAmount * commissionRate;
  
  const commissionData = filteredRecharges.map(r => ({
    id: r.id,
    date: r.date,
    faibaNumber: r.faibaNumber,
    amount: r.amount,
    commission: r.amount * commissionRate
  }));
  
  res.json({
    totalAmount,
    totalCommission,
    commissionRate,
    transactions: commissionData,
    count: filteredRecharges.length
  });
});

// ==================== FLOAT ROUTES ====================
app.get('/api/float', authMiddleware, (req, res) => {
  const currentBalance = getFloatBalance();
  const recentTransactions = floatTransactions.slice(-10).reverse();
  res.json({
    balance: currentBalance,
    transactions: recentTransactions
  });
});

app.post('/api/float/add', authMiddleware, (req, res) => {
  const { amount, description } = req.body;
  const currentBalance = getFloatBalance();
  const newBalance = currentBalance + parseFloat(amount);
  
  const newTransaction = {
    id: floatTransactions.length + 1,
    balance: newBalance,
    lastUpdated: new Date().toISOString(),
    transactionType: 'Add Float',
    amount: parseFloat(amount),
    description: description || 'Float top-up'
  };
  
  floatTransactions.push(newTransaction);
  
  res.json({
    balance: newBalance,
    transaction: newTransaction,
    message: `Successfully added KSh ${amount} to float`
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Faiba Mobile API is running', endpoints: [
    '/api/auth/login',
    '/api/auth/profile',
    '/api/customers',
    '/api/recharges',
    '/api/commission',
    '/api/float'
  ]});
});

// Start server
app.listen(PORT, () => {
  console.log(`\n✅ Faiba Mobile Backend Server Running`);
  console.log(`📡 Server URL: http://localhost:${PORT}`);
  console.log(`🔑 API Endpoints available at http://localhost:${PORT}/api`);
  console.log(`👤 Test Login: admin@faiba.com / any password\n`);
});