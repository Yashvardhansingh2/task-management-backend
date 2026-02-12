require("dotenv").config();
const prisma = require("./config/prisma");

prisma.$connect()
  .then(() => console.log("Database connected successfully ✅"))
  .catch((err) => console.error("Database connection failed ❌", err));

const express = require("express");
const cors = require("cors");

const { apiLimiter } = require("./middleware/rateLimit.middleware"); // 👈 ADD THIS
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// 👇 Apply global API rate limiter
app.use(apiLimiter);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
// Import routes
const authRoutes = require("./routes/auth.routes");
const taskRoutes = require("./routes/task.routes");

// Register routes
app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);

// Test route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Task Management API Running 🚀"
  });
});

const PORT = process.env.PORT || 8000;

const errorHandler = require("./middleware/error.middleware");

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});