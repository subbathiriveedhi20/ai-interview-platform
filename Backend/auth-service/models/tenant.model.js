const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Tenant = sequelize.define(
  "Tenant",
  {
    company_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    tenant_code: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    database_name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
  },
  {
    tableName: "tenants",
    timestamps: false,
  },
);

module.exports = Tenant;
