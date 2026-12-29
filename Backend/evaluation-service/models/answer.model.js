
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Answer = sequelize.define(
  "CandidateAnswer",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    attempt_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "evaluation_attempts",
        key: "id",
      },
    },
    candidate_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    question_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    answer_text: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    tableName: "candidate_answers",
    timestamps: false,
    freezeTableName: true,
  }
);

module.exports = Answer;
