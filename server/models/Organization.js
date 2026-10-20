const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.js");

const Organization = sequelize.define(
  "Organisation",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    plan: {
      type: DataTypes.ENUM("FREE", "PRO"),
      defaultValue: "FREE",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = Organization;
