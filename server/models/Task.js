const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Project = require('./Project');
const User = require('./User');

const Task = sequelize.define('Task', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  status: {
    type: DataTypes.ENUM('TODO', 'IN_PROGRESS', 'REVIEW', 'DONE'),
    defaultValue: 'TODO',
  },
  priority: {
    type: DataTypes.ENUM('LOW', 'MEDIUM', 'HIGH'),
    defaultValue: 'MEDIUM',
  },
  dueDate: {
    type: DataTypes.DATE,
  }
}, {
  timestamps: true,
});

// Relational Links
// 1. A Project has many Tasks. If a Project is deleted, cascade and delete its Tasks.
Project.hasMany(Task, { foreignKey: 'projectId', onDelete: 'CASCADE' });
Task.belongsTo(Project, { foreignKey: 'projectId' });

// 2. A User can be assigned many Tasks. (Set null if the user is deleted)
User.hasMany(Task, { foreignKey: 'assignedTo', onDelete: 'SET NULL' });
Task.belongsTo(User, { foreignKey: 'assignedTo' });

module.exports = Task;