// import express from "express";
// import dotenv from "dotenv";
// import sequelize from "./src/config/db.js";

// dotenv.config();

// const app = express();
// app.use(express.json());

// // Basic route
// app.get("/", (req, res) => {
//   res.send("🚀 SaaS Inventory Backend Running...");
// });

// // Sync DB
// sequelize.sync({ alter: true }) // use { force: true } to drop & recreate
//   .then(() => console.log("✅ Database & tables synced"))
//   .catch(err => console.error("❌ Error syncing database:", err));

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
import dotenv from "dotenv";
import app from "./src/app.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
