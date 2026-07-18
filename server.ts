import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { generateExtension, iterateExtension } from "./geminiService.js";

dotenv.config({ path: '.env.local' });

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// API: Generate Extension
app.post("/api/generate", async (req, res) => {
  try {
    const { prompt, advancedFeatures } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const data = await generateExtension(prompt, advancedFeatures);
    res.json(data);
  } catch (error: any) {
    console.error("AI Generation Error:", error);
    const msg: string = error?.message || "";
    const isOverloaded = msg.includes("503") || msg.includes("UNAVAILABLE") || msg.includes("high demand");
    const statusCode = isOverloaded ? 503 : 500;
    const friendlyMsg = isOverloaded
      ? "The AI model is currently overloaded. Please wait a moment and try again."
      : msg || "Failed to generate Chrome Extension";
    res.status(statusCode).json({ error: friendlyMsg });
  }
});

// API: Modify Extension (AI Copilot Iteration)
app.post("/api/iterate", async (req, res) => {
  try {
    const { prompt, existingFiles } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Instruction prompt is required" });
    }
    if (!existingFiles || !Array.isArray(existingFiles)) {
      return res.status(400).json({ error: "existingFiles array is required" });
    }

    const data = await iterateExtension(prompt, existingFiles);
    res.json(data);
  } catch (error: any) {
    console.error("AI Iteration Error:", error);
    const msg: string = error?.message || "";
    const isOverloaded = msg.includes("503") || msg.includes("UNAVAILABLE") || msg.includes("high demand");
    const statusCode = isOverloaded ? 503 : 500;
    const friendlyMsg = isOverloaded
      ? "The AI model is currently overloaded. Please wait a moment and try again."
      : msg || "Failed to modify Chrome Extension";
    res.status(statusCode).json({ error: friendlyMsg });
  }
});

// Start server helper
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();


// import Groq from "groq-sdk";

// const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// // Inside your generation function, replace the old Gemini fetch with this:
// const chatCompletion = await groq.chat.completions.create({
//   messages: [
//     { role: "user", content: "Write a chrome extension for: " + userPrompt }
//   ],
//   model: "llama-3.3-70b-versatile",
// });

// const generatedCode = chatCompletion.choices[0].message.content;