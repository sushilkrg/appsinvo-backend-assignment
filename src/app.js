import express from "express";
import { config } from "./config/env.config.js";
import userRoutes from "./routes/user.route.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import connectDB from "./config/database.config.js";

const app = express();

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

connectDB();

app.use("/api/v1/users", userRoutes);

// 404 not found handler
app.use((req, res) => {
  res.status(404).json({
    status_code: "404",
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
});

// Global error handler
app.use(errorHandler);

const PORT = config.port || 8000;

app.listen(PORT, () => {
  console.log(`Server running at port ${PORT}`);
});
