import express from "express";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

router.use(express.json());

// Gemini summary route
router.post("/gemini-summary", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Text is required in body" });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-turbo:generateText",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          prompt: text,
          temperature: 0.7,
          maxOutputTokens: 200
        })
      }
    );

    const data = await response.json();

    // The generated text is usually in data.candidates[0].output
    const summary = data?.candidates?.[0]?.output || "No summary generated";

    res.json({ summary });
  } catch (error) {
    console.error("Gemini API error:", error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
