import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Lazy initializer for Gemini Client to handle missing key gracefully
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not defined. Please add it via the Secrets panel in AI Studio.");
  }
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

// API: Generate Extension
app.post("/api/generate", async (req, res) => {
  try {
    const { prompt, advancedFeatures } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const ai = getGeminiClient();

    let featureInstructions = "";
    if (advancedFeatures) {
      if (advancedFeatures.monetization) {
        featureInstructions += "\n- Include monetization support (e.g., add a styled 'Buy me a Coffee' button/link in popup.html and its logic in popup.js).";
      }
      if (advancedFeatures.webhook) {
        featureInstructions += "\n- Include an API Webhook Integration capability (e.g. text input in popup.html to save a webhook URL, and code in popup.js or content.js that sends event logs to that webhook).";
      }
      if (advancedFeatures.translation) {
        featureInstructions += "\n- Support basic auto-translation or localization (e.g. have a clear lang selection list in the popup or structured message catalogs).";
      }
    }

    const systemInstruction = `You are an expert Chrome Extension developer.
Generate a complete, fully working Chrome Extension (using Manifest V3) based on the user's description.
You MUST output your response in JSON format with the following schema:
{
  "name": "Extension name",
  "description": "Short extension description",
  "files": [
    {
      "path": "manifest.json",
      "content": "..."
    },
    {
      "path": "popup.html",
      "content": "..."
    },
    {
      "path": "popup.js",
      "content": "..."
    },
    {
      "path": "popup.css",
      "content": "..."
    }
  ]
}

Important Guidelines:
1. "manifest_version" must be 3.
2. The popup.html should look beautiful, modern, and clean, using a solid background, good typography, and modern button styles. It is best to include popup.css containing beautiful styles or write clean CSS inside popup.css and link it in popup.html.
3. Every file listed in your "files" array must be fully populated with functional, correct, non-trivial code. No truncated files, no "insert your code here" placeholders.
4. Keep the extension self-contained. The file popup.js must have the core interactivity (e.g., event listeners, storage operations).
5. If the extension requires content scripts (content.js) or a service worker (background.js), list them in manifest.json and provide them in the "files" array with full source code.
6. Return ONLY the raw JSON object. Do not wrap it in markdown code blocks.`;

    const userPrompt = `Build a Chrome Extension with the following description: "${prompt}"\n${featureInstructions}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["name", "description", "files"],
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            files: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["path", "content"],
                properties: {
                  path: { type: Type.STRING },
                  content: { type: Type.STRING },
                },
              },
            },
          },
        },
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response content from Gemini API");
    }

    const parsed = JSON.parse(resultText);
    res.json(parsed);
  } catch (error: any) {
    console.error("AI Generation Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate Chrome Extension" });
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

    const ai = getGeminiClient();

    const systemInstruction = `You are an expert Chrome Extension developer.
You are given an existing Chrome Extension's file structure and a list of requested modifications or questions.
Your task is to implement the requested modifications to the extension's files (manifest.json, popup.html, popup.js, popup.css, content.js, background.js, etc.).
You must output the COMPLETE, updated, fully working extension files in the exact same JSON format:
{
  "name": "Extension name (updated if applicable)",
  "description": "Short extension description (updated if applicable)",
  "files": [
    {
      "path": "manifest.json",
      "content": "..."
    },
    ...
  ]
}

Important Guidelines:
1. Ensure the manifest_version is still 3.
2. Ensure popup.js, content.js, etc., are consistent with the changes made in popup.html or manifest.json.
3. Every file listed in your "files" array must be fully populated with complete, working code. Do NOT truncate files or omit them. Include ALL files in the extension, even those that did not change, so the user gets a fully functional project back.
4. Return ONLY the raw JSON. Do not wrap in markdown code blocks.`;

    const userPrompt = `Here is the current state of the Chrome Extension:
${JSON.stringify(existingFiles, null, 2)}

User request for modifications:
"${prompt}"

Please return the updated complete set of files.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["name", "description", "files"],
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            files: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["path", "content"],
                properties: {
                  path: { type: Type.STRING },
                  content: { type: Type.STRING },
                },
              },
            },
          },
        },
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response content from Gemini API");
    }

    const parsed = JSON.parse(resultText);
    res.json(parsed);
  } catch (error: any) {
    console.error("AI Iteration Error:", error);
    res.status(500).json({ error: error.message || "Failed to modify Chrome Extension" });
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
