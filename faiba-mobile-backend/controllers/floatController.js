// controllers/floatController.js
const excelHelper = require('../utils/excelHelper');

class FloatController {
  async getFloatBalance(req, res) {
    try {
      const floatData = await excelHelper.readData('float.xlsx', 'Float');
      const currentBalance = floatData[floatData.length - 1]?.balance || 0;
      const transactions = floatData.slice(-10).reverse(); // Last 10 transactions
      
      res.json({
        balance: currentBalance,
        transactions
      });
    } catch (error) {
      console.error('Error fetching float balance:', error);
      res.status(500).json({ message: 'Error fetching float balance' });
    }
  }
  
  async addFloat(req, res) {
    try {
      const { amount, description } = req.body;
      const floatData = await excelHelper.readData('float.xlsx', 'Float');
      const currentBalance = floatData[floatData.length - 1]?.balance || 0;
      const newBalance = currentBalance + parseFloat(amount);
      
      const newTransaction = {
        id: floatData.length + 1,
        balance: newBalance,
        lastUpdated: new Date().toISOString(),
        transactionType: 'Add Float',
        amount: parseFloat(amount),
        description: description || 'Float top-up'
      };
      
      await excelHelper.appendData('float.xlsx', newTransaction, 'Float');
      
      res.json({
        balance: newBalance,
        transaction: newTransaction,
        message: `Successfully added KSh ${amount} to float`
      });
    } catch (error) {
      console.error('Error adding float:', error);
      res.status(500).json({ message: 'Error adding float' });
    }
  }
}

module.exports = new FloatController();