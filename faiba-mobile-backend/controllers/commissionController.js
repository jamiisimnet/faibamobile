// controllers/commissionController.js
const excelHelper = require('../utils/excelHelper');

class CommissionController {
  async getCommission(req, res) {
    try {
      const { startDate, endDate } = req.query;
      const recharges = await excelHelper.readData('recharges.xlsx', 'Recharges');
      
      let filteredRecharges = recharges;
      
      if (startDate && endDate) {
        const start = new Date(startDate);
        const end = new Date(endDate);
        filteredRecharges = recharges.filter(recharge => {
          const rechargeDate = new Date(recharge.date);
          return rechargeDate >= start && rechargeDate <= end;
        });
      } else if (startDate) {
        const start = new Date(startDate);
        filteredRecharges = recharges.filter(recharge => {
          const rechargeDate = new Date(recharge.date);
          return rechargeDate >= start;
        });
      } else if (endDate) {
        const end = new Date(endDate);
        filteredRecharges = recharges.filter(recharge => {
          const rechargeDate = new Date(recharge.date);
          return rechargeDate <= end;
        });
      }
      
      const totalAmount = filteredRecharges.reduce((sum, r) => sum + r.amount, 0);
      const commissionRate = 0.05;
      const totalCommission = totalAmount * commissionRate;
      
      const commissionData = filteredRecharges.map(recharge => ({
        id: recharge.id,
        date: recharge.date,
        faibaNumber: recharge.faibaNumber,
        amount: recharge.amount,
        commission: recharge.amount * commissionRate
      }));
      
      res.json({
        totalAmount,
        totalCommission,
        commissionRate,
        transactions: commissionData,
        count: filteredRecharges.length
      });
    } catch (error) {
      console.error('Error calculating commission:', error);
      res.status(500).json({ message: 'Error calculating commission' });
    }
  }
}

module.exports = new CommissionController();