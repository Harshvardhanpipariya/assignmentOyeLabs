require("dotenv").config();

const app = require("./app");
const sequelize = require("./config/database");

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database Connected!");

    // Create tables if they don't exist
    await sequelize.sync({ alter: true });

    console.log("✅ Database Synced!");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error("Database Connection Error:", error);
  }
})();