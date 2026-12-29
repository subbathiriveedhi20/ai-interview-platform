const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Interview = sequelize.define(
  "interviews",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    job_role: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    experience: {
      type: DataTypes.ENUM("FRESHER", "JUNIOR", "MID_LEVEL", "SENIOR"),
      allowNull: false,
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    duration: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: "Duration in minutes",
    },

    status: {
      type: DataTypes.ENUM("DRAFT", "PUBLISHED", "CLOSED"),
      defaultValue: "DRAFT",
    },
  },
  {
    tableName: "interviews",
    timestamps: true,
    underscored: true,
  },
);

module.exports = Interview;
