import { Handler } from "@netlify/functions";
import { iterateExtension } from "../../geminiService";

export const handler: Handler = async (event) => {
  // Only allow POST requests
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const { prompt, existingFiles } = body;

    if (!prompt) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Instruction prompt is required" }),
      };
    }
    if (!existingFiles || !Array.isArray(existingFiles)) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "existingFiles array is required" }),
      };
    }

    const data = await iterateExtension(prompt, existingFiles);
    return {
      statusCode: 200,
      body: JSON.stringify(data),
    };
  } catch (error: any) {
    console.error("AI Iteration Error:", error);
    const msg: string = error?.message || "";
    const isOverloaded = msg.includes("503") || msg.includes("UNAVAILABLE") || msg.includes("high demand");
    const isRateLimited = msg.includes("429") || msg.includes("rate limit");
    const statusCode = isOverloaded || isRateLimited ? 503 : 500;
    const friendlyMsg = isOverloaded
      ? "The AI model is currently overloaded. Please wait a moment and try again."
      : isRateLimited
        ? "Rate limit exceeded. Please wait a moment and try again."
        : msg || "Failed to modify Chrome Extension";
    return {
      statusCode,
      body: JSON.stringify({ error: friendlyMsg }),
    };
  }
};
