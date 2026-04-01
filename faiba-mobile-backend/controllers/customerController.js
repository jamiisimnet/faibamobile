// controllers/customerController.js
const excelHelper = require('../utils/excelHelper');

class CustomerController {
  async getAllCustomers(req, res) {
    try {
      const customers = await excelHelper.readData('customers.xlsx', 'Customers');
      res.json(customers);
    } catch (error) {
      console.error('Error fetching customers:', error);
      res.status(500).json({ message: 'Error fetching customers' });
    }
  }
  
  async createCustomer(req, res) {
    try {
      const customers = await excelHelper.readData('customers.xlsx', 'Customers');
      
      const newCustomer = {
        id: customers.length + 1,
        name: req.body.name,
        email: req.body.email,
        contactNumber: req.body.contactNumber,
        faibaNumber: req.body.faibaNumber,
        package: req.body.package,
        mpesaNumber: req.body.mpesaNumber,
        paymentReference: req.body.paymentReference,
        frontImage: req.body.frontImage || '',
        backImage: req.body.backImage || '',
        dateCreated: new Date().toISOString()
      };
      
      await excelHelper.appendData('customers.xlsx', newCustomer, 'Customers');
      res.status(201).json(newCustomer);
    } catch (error) {
      console.error('Error creating customer:', error);
      res.status(500).json({ message: 'Error creating customer' });
    }
  }
  
  async getCustomerById(req, res) {
    try {
      const customers = await excelHelper.readData('customers.xlsx', 'Customers');
      const customer = customers.find(c => c.id == req.params.id);
      
      if (!customer) {
        return res.status(404).json({ message: 'Customer not found' });
      }
      
      res.json(customer);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching customer' });
    }
  }
  
  async updateCustomer(req, res) {
    try {
      const updated = await excelHelper.updateData('customers.xlsx', req.params.id, req.body, 'Customers');
      
      if (!updated) {
        return res.status(404).json({ message: 'Customer not found' });
      }
      
      res.json({ message: 'Customer updated successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error updating customer' });
    }
  }
  
  async deleteCustomer(req, res) {
    try {
      const customers = await excelHelper.readData('customers.xlsx', 'Customers');
      const filteredCustomers = customers.filter(c => c.id != req.params.id);
      
      await excelHelper.writeData('customers.xlsx', filteredCustomers, 'Customers');
      res.json({ message: 'Customer deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error deleting customer' });
    }
  }
}

module.exports = new CustomerController();