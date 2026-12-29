const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Attempt = sequelize.define(
  "EvaluationAttempt",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    interview_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "interviews",
        key: "id",
      },
    },
    candidate_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
    },
    status: {
      type: DataTypes.STRING(30),
      allowNull: false,
      defaultValue: "IN_PROGRESS",
    },
    started_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    completed_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: "evaluation_attempts",
    timestamps: false,
    freezeTableName: true,
  },
);

module.exports = Attempt;
