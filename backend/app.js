
import express from "express";
import cors from "cors";
import todoRoutes from "./routes/todo.route.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is running"
    });
});

// Todo routes
app.use("/api/v1/todos", todoRoutes);

export default app;
