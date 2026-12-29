const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Question = sequelize.define(
  "InterviewQuestion",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      allowNull: false,
    },
    interview_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  {
    tableName: "interview_questions",
    timestamps: false,
    freezeTableName: true,
  },
);

module.exports = Question;
