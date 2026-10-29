const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Organization = require('./Organization'); // Import the parent model

const Project = sequelize.define('Project', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  status: {
    type: DataTypes.ENUM('ACTIVE', 'ON_HOLD', 'COMPLETED', 'ARCHIVED'),
    defaultValue: 'ACTIVE',
  }
}, {
  timestamps: true,
});

// The Relational Link (One-to-Many)
// One Organization can have many Projects, but a Project belongs to exactly one Organization
Organization.hasMany(Project, { foreignKey: 'organizationId', onDelete: 'CASCADE' });
Project.belongsTo(Organization, { foreignKey: 'organizationId' });

module.exports = Project;