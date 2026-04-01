// utils/excelHelper.js
const ExcelJS = require('exceljs');
const path = require('path');

class ExcelHelper {
  constructor() {
    this.excelDir = path.join(__dirname, '../excel');
  }

  async initializeExcelFiles() {
    // Initialize users.xlsx
    await this.initializeUsersFile();
    // Initialize customers.xlsx
    await this.initializeCustomersFile();
    // Initialize recharges.xlsx
    await this.initializeRechargesFile();
    // Initialize float.xlsx
    await this.initializeFloatFile();
  }

  async initializeUsersFile() {
    const filePath = path.join(this.excelDir, 'users.xlsx');
    const workbook = new ExcelJS.Workbook();
    
    try {
      await workbook.xlsx.readFile(filePath);
    } catch (error) {
      // File doesn't exist, create it
      const worksheet = workbook.addWorksheet('Users');
      
      // Add headers
      worksheet.columns = [
        { header: 'ID', key: 'id', width: 10 },
        { header: 'Username', key: 'username', width: 20 },
        { header: 'Email', key: 'email', width: 30 },
        { header: 'Password', key: 'password', width: 30 },
        { header: 'Name', key: 'name', width: 20 },
        { header: 'Dealer', key: 'dealer', width: 30 },
        { header: 'Phone Number', key: 'phoneNumber', width: 15 },
        { header: 'Created At', key: 'createdAt', width: 20 }
      ];
      
      // Add demo user
      worksheet.addRow({
        id: 1,
        username: 'admin',
        email: 'admin@faiba.com',
        password: '$2a$10$XJk8Y5qL8H5ZqW8Y5qL8H5ZqW8Y5qL8H5ZqW8Y5qL8H5ZqW8Y5qL8H5ZqW', // admin123
        name: 'Admin User',
        dealer: 'Faiba Main Dealer',
        phoneNumber: '0712345678',
        createdAt: new Date().toISOString()
      });
      
      await workbook.xlsx.writeFile(filePath);
    }
  }

  async initializeCustomersFile() {
    const filePath = path.join(this.excelDir, 'customers.xlsx');
    const workbook = new ExcelJS.Workbook();
    
    try {
      await workbook.xlsx.readFile(filePath);
    } catch (error) {
      const worksheet = workbook.addWorksheet('Customers');
      
      worksheet.columns = [
        { header: 'ID', key: 'id', width: 10 },
        { header: 'Name', key: 'name', width: 25 },
        { header: 'Email', key: 'email', width: 30 },
        { header: 'Contact Number', key: 'contactNumber', width: 15 },
        { header: 'Faiba Number', key: 'faibaNumber', width: 15 },
        { header: 'Package', key: 'package', width: 15 },
        { header: 'M-Pesa Number', key: 'mpesaNumber', width: 15 },
        { header: 'Payment Reference', key: 'paymentReference', width: 20 },
        { header: 'Front Image', key: 'frontImage', width: 50 },
        { header: 'Back Image', key: 'backImage', width: 50 },
        { header: 'Date Created', key: 'dateCreated', width: 20 }
      ];
      
      // Add sample customers
      worksheet.addRow({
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
      });
      
      worksheet.addRow({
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
      });
      
      await workbook.xlsx.writeFile(filePath);
    }
  }

  async initializeRechargesFile() {
    const filePath = path.join(this.excelDir, 'recharges.xlsx');
    const workbook = new ExcelJS.Workbook();
    
    try {
      await workbook.xlsx.readFile(filePath);
    } catch (error) {
      const worksheet = workbook.addWorksheet('Recharges');
      
      worksheet.columns = [
        { header: 'ID', key: 'id', width: 10 },
        { header: 'Faiba Number', key: 'faibaNumber', width: 15 },
        { header: 'Amount', key: 'amount', width: 15 },
        { header: 'Date', key: 'date', width: 20 },
        { header: 'User ID', key: 'userId', width: 10 }
      ];
      
      // Add sample recharges
      worksheet.addRow({
        id: 1,
        faibaNumber: '0712345678',
        amount: 500,
        date: new Date('2024-01-15').toISOString(),
        userId: 1
      });
      
      worksheet.addRow({
        id: 2,
        faibaNumber: '0723456789',
        amount: 1000,
        date: new Date('2024-01-20').toISOString(),
        userId: 1
      });
      
      await workbook.xlsx.writeFile(filePath);
    }
  }

  async initializeFloatFile() {
    const filePath = path.join(this.excelDir, 'float.xlsx');
    const workbook = new ExcelJS.Workbook();
    
    try {
      await workbook.xlsx.readFile(filePath);
    } catch (error) {
      const worksheet = workbook.addWorksheet('Float');
      
      worksheet.columns = [
        { header: 'ID', key: 'id', width: 10 },
        { header: 'Balance', key: 'balance', width: 15 },
        { header: 'Last Updated', key: 'lastUpdated', width: 20 },
        { header: 'Transaction Type', key: 'transactionType', width: 15 },
        { header: 'Amount', key: 'amount', width: 15 },
        { header: 'Description', key: 'description', width: 30 }
      ];
      
      worksheet.addRow({
        id: 1,
        balance: 5000,
        lastUpdated: new Date().toISOString(),
        transactionType: 'Initial',
        amount: 5000,
        description: 'Initial float balance'
      });
      
      await workbook.xlsx.writeFile(filePath);
    }
  }

  async readData(fileName, sheetName = 'Sheet1') {
    const filePath = path.join(this.excelDir, fileName);
    const workbook = new ExcelJS.Workbook();
    
    try {
      await workbook.xlsx.readFile(filePath);
      const worksheet = workbook.getWorksheet(sheetName);
      const data = [];
      
      worksheet.eachRow((row, rowNumber) => {
        if (rowNumber > 1) { // Skip header row
          const rowData = {};
          worksheet.columns.forEach((col, colNumber) => {
            rowData[col.key] = row.getCell(colNumber + 1).value;
          });
          data.push(rowData);
        }
      });
      
      return data;
    } catch (error) {
      console.error('Error reading Excel file:', error);
      return [];
    }
  }

  async writeData(fileName, data, sheetName = 'Sheet1') {
    const filePath = path.join(this.excelDir, fileName);
    const workbook = new ExcelJS.Workbook();
    
    try {
      let worksheet;
      try {
        await workbook.xlsx.readFile(filePath);
        worksheet = workbook.getWorksheet(sheetName);
        if (!worksheet) {
          worksheet = workbook.addWorksheet(sheetName);
        }
      } catch (error) {
        worksheet = workbook.addWorksheet(sheetName);
      }
      
      // Clear existing data
      worksheet.removeRows(1, worksheet.rowCount);
      
      // Add headers if data exists
      if (data.length > 0) {
        const headers = Object.keys(data[0]);
        worksheet.addRow(headers);
        
        // Add data rows
        data.forEach(row => {
          const rowValues = headers.map(header => row[header]);
          worksheet.addRow(rowValues);
        });
      }
      
      await workbook.xlsx.writeFile(filePath);
      return true;
    } catch (error) {
      console.error('Error writing Excel file:', error);
      return false;
    }
  }

  async appendData(fileName, newData, sheetName = 'Sheet1') {
    const filePath = path.join(this.excelDir, fileName);
    const workbook = new ExcelJS.Workbook();
    
    try {
      await workbook.xlsx.readFile(filePath);
      const worksheet = workbook.getWorksheet(sheetName);
      
      // Add new row
      const headers = Object.keys(newData);
      const rowValues = headers.map(header => newData[header]);
      worksheet.addRow(rowValues);
      
      await workbook.xlsx.writeFile(filePath);
      return true;
    } catch (error) {
      console.error('Error appending to Excel file:', error);
      return false;
    }
  }

  async updateData(fileName, id, updatedData, sheetName = 'Sheet1') {
    const filePath = path.join(this.excelDir, fileName);
    const workbook = new ExcelJS.Workbook();
    
    try {
      await workbook.xlsx.readFile(filePath);
      const worksheet = workbook.getWorksheet(sheetName);
      
      let rowNumber = 2; // Start from row 2 (after header)
      let found = false;
      
      worksheet.eachRow((row, rowNum) => {
        if (rowNum > 1) {
          const rowId = row.getCell(1).value;
          if (rowId == id) {
            const headers = Object.keys(updatedData);
            headers.forEach((header, index) => {
              const colIndex = worksheet.columns.findIndex(col => col.key === header);
              if (colIndex !== -1) {
                row.getCell(colIndex + 1).value = updatedData[header];
              }
            });
            found = true;
          }
        }
      });
      
      if (found) {
        await workbook.xlsx.writeFile(filePath);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error updating Excel file:', error);
      return false;
    }
  }
}

module.exports = new ExcelHelper();