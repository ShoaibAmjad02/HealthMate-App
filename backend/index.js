import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

// ✅ Import routes
import reportRoutes from "./routes/reports.js";
import geminiRouter from "./routes/gemini.js";

dotenv.config();
const app = express();

// ✅ Middlewares
app.use(cors());
app.use(express.json());

// ✅ MongoDB connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ Mongo error:", error);
    process.exit(1);
  }
};
connectDB();

// ✅ Routes
app.use("/api/reports", reportRoutes); // For file uploads & reports
app.use("/api/gemini", geminiRouter);  // For AI summaries

// ✅ Server Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
