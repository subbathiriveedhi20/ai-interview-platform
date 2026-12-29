const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.MASTER_DB_NAME,
  process.env.MASTER_DB_USER,
  process.env.MASTER_DB_PASSWORD,
  {
    host: process.env.MASTER_DB_HOST,
    port: process.env.MASTER_DB_PORT,
    dialect: "postgres",
    logging: false,
  },
);

sequelize
  .authenticate()
  .then(() => {
    console.log("✅ PostgreSQL Connected");
    console.log("Database:", process.env.MASTER_DB_NAME);
  })
  .catch((err) => {
    console.log("❌ PostgreSQL Connection Error:", err.message);
  });

module.exports = sequelize;
