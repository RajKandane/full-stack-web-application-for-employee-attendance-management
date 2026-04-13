'use strict';

const bcrypt = require('bcryptjs');

module.exports = {
  async up(queryInterface, Sequelize) {
    const hashedPassword = await bcrypt.hash('password123', 10);

    await queryInterface.bulkInsert('employees', [
      {
        username: 'john.doe',
        password: hashedPassword,
        fullName: 'John Doe',
        email: 'john.doe@company.com',
        department: 'Engineering',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        username: 'jane.smith',
        password: hashedPassword,
        fullName: 'Jane Smith',
        email: 'jane.smith@company.com',
        department: 'Marketing',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        username: 'bob.johnson',
        password: hashedPassword,
        fullName: 'Bob Johnson',
        email: 'bob.johnson@company.com',
        department: 'Sales',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('employees', null, {});
  }
};
