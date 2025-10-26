import express from "express";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import Upload from "../uploadModel.js";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

// Multer setup for file uploads
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Cloudinary config
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

// ===============================
// 📤 Upload a new file
// ===============================
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const result = await cloudinary.uploader.upload_stream(
      {
        resource_type: "auto", // allows images and PDFs both
      },
      async (error, uploadResult) => {
        if (error) {
          console.error("Cloudinary error:", error);
          return res.status(500).json({ message: "Cloudinary upload failed" });
        }

        // ✅ Save to MongoDB (each as a separate document)
        const newUpload = new Upload({
          fileUrl: uploadResult.secure_url,
          fileType: uploadResult.resource_type,
        });

        await newUpload.save();

        res.status(201).json({
          message: "File uploaded successfully",
          file: newUpload,
        });
      }
    );

    // Pipe the file buffer to Cloudinary
    result.end(req.file.buffer);
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ message: "Upload failed", error });
  }
});

// ===============================
// 📊 Get summary (latest 5 uploads)
// ===============================
router.get("/summary", async (req, res) => {
  try {
    const uploads = await Upload.find().sort({ uploadedAt: -1 }).limit(5);
    res.json(uploads);
  } catch (error) {
    console.error("Summary fetch error:", error);
    res.status(500).json({ message: "Error fetching summary", error });
  }
});

// ===============================
// 🕒 Get all uploads (Dashboard)
// ===============================
router.get("/dashboard", async (req, res) => {
  try {
    const uploads = await Upload.find().sort({ uploadedAt: -1 });
    res.json(uploads);
  } catch (error) {
    console.error("Dashboard fetch error:", error);
    res.status(500).json({ message: "Error fetching dashboard data", error });
  }
});

export default router;
