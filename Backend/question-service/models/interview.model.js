const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Interview = sequelize.define(
  "Interview",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      allowNull: false,
    },
  },
  {
    tableName: "interviews",
    timestamps: false,
    freezeTableName: true,
  },
);

module.exports = Interview;
