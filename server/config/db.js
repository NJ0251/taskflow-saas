const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    logging: false, // Change to console.log to see raw SQL queries in the terminal
  }
);

// This exact export format is what prevents the "sequelize.define is not a function" error
module.exports = sequelize;