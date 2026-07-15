const express = require("express");
const router = express.Router();
const authMiddleWare = require("../middleware/authMiddleware");
require("dotenv").config();
router.post("/suggest", authMiddleWare, async (req, res) => {
  try {
    const { title } = req.body;

    const response = await fetch(
      "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.1",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.HUGGING_FACE}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: `Given this task: "${title}", suggest 3-5 specific subtasks. Return only a JSON array of strings, nothing else.`,
          parameters: { max_new_tokens: 200 },
        }),
      },
    );

    const data = await response.json();

    res.json({ data });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
