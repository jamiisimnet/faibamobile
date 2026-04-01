// controllers/rechargeController.js
const excelHelper = require('../utils/excelHelper');

class RechargeController {
  async getAllRecharges(req, res) {
    try {
      const recharges = await excelHelper.readData('recharges.xlsx', 'Recharges');
      res.json(recharges);
    } catch (error) {
      console.error('Error fetching recharges:', error);
      res.status(500).json({ message: 'Error fetching recharges' });
    }
  }
  
  async createRecharge(req, res) {
    try {
      const { faibaNumber, amount } = req.body;
      const recharges = await excelHelper.readData('recharges.xlsx', 'Recharges');
      
      const newRecharge = {
        id: recharges.length + 1,
        faibaNumber,
        amount: parseFloat(amount),
        date: new Date().toISOString(),
        userId: req.user.id
      };
      
      await excelHelper.appendData('recharges.xlsx', newRecharge, 'Recharges');
      
      // Update float balance
      await this.updateFloatBalance(-parseFloat(amount), 'Recharge', `Recharge for ${faibaNumber}`);
      
      res.status(201).json(newRecharge);
    } catch (error) {
      console.error('Error creating recharge:', error);
      res.status(500).json({ message: 'Error creating recharge' });
    }
  }
  
  async updateFloatBalance(amount, type, description) {
    try {
      const floatData = await excelHelper.readData('float.xlsx', 'Float');
      const currentBalance = floatData[floatData.length - 1]?.balance || 0;
      const newBalance = currentBalance + amount;
      
      const newTransaction = {
        id: floatData.length + 1,
        balance: newBalance,
        lastUpdated: new Date().toISOString(),
        transactionType: type,
        amount: Math.abs(amount),
        description
      };
      
      await excelHelper.appendData('float.xlsx', newTransaction, 'Float');
      return newBalance;
    } catch (error) {
      console.error('Error updating float:', error);
      throw error;
    }
  }
}

module.exports = new RechargeController();