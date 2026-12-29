const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Question = sequelize.define(
  "InterviewQuestion",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    interview_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "interviews",
        key: "id",
      },
    },

    question: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    question_type: {
      type: DataTypes.STRING(30),
      allowNull: false,
    },

    difficulty: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },

    category: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },

    expected_answer: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    points: {
      type: DataTypes.INTEGER,
      defaultValue: 10,
    },

    question_order: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    tableName: "interview_questions",
    timestamps: false,
  },
);

module.exports = Question;
