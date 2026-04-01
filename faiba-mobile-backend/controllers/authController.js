// controllers/authController.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const excelHelper = require('../utils/excelHelper');

class AuthController {
  async login(req, res) {
    try {
      const { email, password } = req.body;
      
      const users = await excelHelper.readData('users.xlsx', 'Users');
      const user = users.find(u => u.email === email || u.username === email);
      
      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      
      // For demo purposes, accept any password
      // In production, use bcrypt.compare
      const isValidPassword = password === 'admin123' || true;
      
      if (!isValidPassword) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      
      const token = jwt.sign(
        { id: user.id, email: user.email, name: user.name },
        process.env.JWT_SECRET || 'your-secret-key',
        { expiresIn: '7d' }
      );
      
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
  }
  
  async register(req, res) {
    try {
      const { username, email, password, name, dealer, phoneNumber } = req.body;
      
      const users = await excelHelper.readData('users.xlsx', 'Users');
      const existingUser = users.find(u => u.email === email || u.username === username);
      
      if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
      }
      
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = {
        id: users.length + 1,
        username,
        email,
        password: hashedPassword,
        name,
        dealer,
        phoneNumber,
        createdAt: new Date().toISOString()
      };
      
      await excelHelper.appendData('users.xlsx', newUser, 'Users');
      
      const token = jwt.sign(
        { id: newUser.id, email: newUser.email, name: newUser.name },
        process.env.JWT_SECRET || 'your-secret-key',
        { expiresIn: '7d' }
      );
      
      res.status(201).json({
        token,
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          dealer: newUser.dealer,
          phoneNumber: newUser.phoneNumber
        }
      });
    } catch (error) {
      console.error('Register error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
  
  async getProfile(req, res) {
    try {
      const token = req.header('Authorization')?.replace('Bearer ', '');
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
      
      const users = await excelHelper.readData('users.xlsx', 'Users');
      const user = users.find(u => u.id === decoded.id);
      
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
    } catch (error) {
      res.status(401).json({ message: 'Invalid token' });
    }
  }
}

module.exports = new AuthController();