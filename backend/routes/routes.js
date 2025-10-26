import express from "express";
import Upload from "../uploadModel";

const router = express.Router();

/**
 * GET /api/reports/summary
 * Returns statistics about uploaded files
 */
router.get("/summary", async (req, res) => {
  try {
    const totalFiles = await Upload.countDocuments();
    const imageCount = await Upload.countDocuments({ fileType: /image/ });
    const pdfCount = await Upload.countDocuments({ fileType: /pdf/ });

    const recentUploads = await Upload.find()
      .sort({ uploadedAt: -1 })
      .limit(5);

    res.json({
      success: true,
      data: {
        totalFiles,
        imageCount,
        pdfCount,
        recentUploads,
      },
    });
  } catch (error) {
    console.error("❌ Report Error:", error);
    res.status(500).json({ success: false, message: "Error generating report" });
  }
});

/**
 * GET /api/reports/timeline
 * Returns all files sorted by upload time (oldest → newest)
 */
router.get("/timeline", async (req, res) => {
  try {
    const uploads = await Upload.find().sort({ uploadedAt: 1 });
    res.json({ success: true, data: uploads });
  } catch (error) {
    console.error("❌ Timeline Error:", error);
    res.status(500).json({ success: false, message: "Error fetching timeline" });
  }
});

export default router;
