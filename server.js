import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import shipmentRoutes from "./routes/shipmentRoutes.js";
import logger from "./middleware/logger.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(logger);

connectDB();

app.use("/api/shipments", shipmentRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});