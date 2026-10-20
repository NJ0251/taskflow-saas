const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Organization = require('./Organization'); 

const User = sequelize.define('User', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true, // Automatically blocks invalid email strings
    }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM('ADMIN', 'MEMBER', 'VIEWER'),
    defaultValue: 'MEMBER',
  }
}, {
  timestamps: true,
});

// The Relational Link (One-to-Many)
// This automatically creates an 'organizationId' column inside the User table
Organization.hasMany(User, { foreignKey: 'organizationId', onDelete: 'CASCADE' });
User.belongsTo(Organization, { foreignKey: 'organizationId' });

module.exports = User;