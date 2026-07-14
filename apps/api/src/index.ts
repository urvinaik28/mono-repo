import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { userRoutes } from "./routes/users";
import { errorHandler } from "./middleware/errorHandler";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({ origin: process.env.WEB_URL || "http://localhost:3000" }));
app.use(express.json());

// Routes
app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/users", userRoutes);

// Error handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 API running at http://localhost:${PORT}`);
});
