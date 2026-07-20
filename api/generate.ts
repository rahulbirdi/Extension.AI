import { generateExtension } from "../geminiService.js";

export default async function handler(req: any, res: any) {
  // Only allow POST requests
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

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
    const isRateLimited = msg.includes("429") || msg.includes("rate limit");
    const statusCode = isOverloaded || isRateLimited ? 503 : 500;
    const friendlyMsg = isOverloaded
      ? "The AI model is currently overloaded. Please wait a moment and try again."
      : isRateLimited
        ? "Rate limit exceeded. Please wait a moment and try again."
        : msg || "Failed to generate Chrome Extension";
    res.status(statusCode).json({ error: friendlyMsg });
  }
}
