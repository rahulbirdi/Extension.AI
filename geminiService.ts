import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Models to try in order when one is unavailable
const MODEL_CASCADE = ["gemini-2.5-flash", "gemini-2.0-flash"];

// Retry helper: retries fn up to maxRetries times on 503/UNAVAILABLE errors
async function withRetry<T>(fn: () => Promise<T>, maxRetries = 2, baseDelayMs = 1500): Promise<T> {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err: any) {
      const message: string = err?.message || "";
      const isRetryable =
        message.includes("503") ||
        message.includes("UNAVAILABLE") ||
        message.includes("high demand") ||
        err?.status === 503;

      if (isRetryable && attempt < maxRetries) {
        const delay = baseDelayMs * Math.pow(2, attempt); // 1.5s, 3s
        console.warn(`[Gemini] Overloaded. Retrying in ${delay}ms (attempt ${attempt + 1}/${maxRetries})...`);
        await new Promise((res) => setTimeout(res, delay));
        continue;
      }
      throw err;
    }
  }
  throw new Error("withRetry: exhausted retries");
}

// Try each model in MODEL_CASCADE, falling back on 503/UNAVAILABLE
async function withModelFallback<T>(makeRequest: (model: string) => Promise<T>): Promise<T> {
  let lastErr: any;
  for (const model of MODEL_CASCADE) {
    try {
      console.log(`[Gemini] Trying model: ${model}`);
      return await withRetry(() => makeRequest(model));
    } catch (err: any) {
      const message: string = err?.message || "";
      const isOverloaded =
        message.includes("503") ||
        message.includes("UNAVAILABLE") ||
        message.includes("high demand") ||
        err?.status === 503;

      lastErr = err;
      if (isOverloaded) {
        console.warn(`[Gemini] Model "${model}" unavailable. Falling back to next model...`);
        continue;
      }
      // Non-503 error — don't fall back, just throw
      throw err;
    }
  }
  throw lastErr ?? new Error("All Gemini models unavailable. Please try again shortly.");
}

export interface ExtensionFile {
  path: string;
  content: string;
}

export interface ExtensionOutput {
  name: string;
  description: string;
  files: ExtensionFile[];
}

// Lazy initializer for the Gemini Client to avoid crashing the server on startup if the API key is missing.
let aiInstance: GoogleGenAI | null = null;

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY environment variable is not defined. Please add your GEMINI_API_KEY via the Secrets / Settings menu in AI Studio."
    );
  }
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build-extension-gen",
        },
      },
    });
  }
  return aiInstance;
}

// System Instruction for generating a brand new extension
const GENERATION_SYSTEM_INSTRUCTION = `You are a world-class expert Chrome Extension developer.
Generate a complete, fully working, secure Chrome Extension using Manifest V3 based on the user's description.

CRITICAL ARCHITECTURE & FILE REQUIREMENTS:
1. You MUST generate and include the following files in the "files" array:
   - "manifest.json": A fully valid Manifest V3 configuration. It MUST include:
     - "manifest_version": 3
     - "name": A concise, literal, user-friendly extension name
     - "version": "1.0.0"
     - "description": A clear, informative description
     - "permissions": Specify any necessary APIs requested, such as "storage", "activeTab", "scripting", or "tabs"
     - "action": { "default_popup": "popup.html" }
     - "background": { "service_worker": "background.js", "type": "module" } (Declare this to have a functional service worker)
   - "background.js": A background service worker script that handles the extension lifecycle, installation events, or runtime messaging listener. Implement clear log checks and basic listeners.
   - "popup.html": A beautifully styled, modern user interface. It should use clean modern typography, generous negative space, high contrast, and look highly professional. Link to "popup.css" and "popup.js". Do not use remote CDN resources or inline styles.
   - "popup.js": The interactive logic for the popup. Add real event handlers, state variables, and persistence with "chrome.storage.local" or standard browser APIs.
   - "popup.css": Modern CSS rules specifically written for popup.html. Include nice transitions, custom scrollbars, clean styling, and responsive layout classes.

2. Secure Code Quality:
   - Never use "unsafe-eval" or inline scripting inside popup.html. Keep all code inside separate script files.
   - Use safe cross-script messaging APIs (chrome.runtime.sendMessage / chrome.runtime.onMessage) if communicating between components.
   - Do NOT include truncated files or placeholders (e.g., "// TODO: implement later"). Every file must be fully functional and populated.

Return your response strictly in the JSON format matching the schema provided. Do not wrap the JSON output in markdown block fences.`;

// System Instruction for iterating on an existing extension
const ITERATION_SYSTEM_INSTRUCTION = `You are a world-class expert Chrome Extension developer.
Your task is to modify or extend an existing Chrome Extension's codebase based on the user's specifications or bug reports.

CRITICAL REQUIREMENTS:
1. You will be provided with the current codebase (all files, names, and descriptions) and the user's request for change.
2. Correctly implement the requested changes across all affected files (e.g., if you add a button in popup.html, make sure popup.js has the click listener, and popup.css has the style, and manifest.json has any newly required permissions).
3. Always return the COMPLETE list of files in the "files" array, including all files that were NOT changed. The user must be able to load the complete modified directory without missing files like background.js or manifest.json.
4. Verify MV3 compatibility and maintain secure code practices. No remote scripts, no unsafe-eval, no inline JS.
5. Ensure all file contents are fully functional. No placeholders or "unmodified code goes here" comments.

Return your response strictly in the JSON format matching the schema provided. Do not wrap the JSON output in markdown block fences.`;

/**
 * Generate a brand new Chrome Extension using Gemini 3.5 Flash
 */
export async function generateExtension(
  prompt: string,
  advancedFeatures?: { monetization?: boolean; webhook?: boolean; translation?: boolean }
): Promise<ExtensionOutput> {
  const ai = getGeminiClient();

  // Incorporate advanced features if selected
  let featureInstructions = "";
  if (advancedFeatures) {
    if (advancedFeatures.monetization) {
      featureInstructions += "\n- Include monetization support (e.g., add a beautiful, custom styled 'Donate / Buy me a Coffee' button in popup.html and its interactive listener in popup.js).";
    }
    if (advancedFeatures.webhook) {
      featureInstructions += "\n- Include an API Webhook Integration capability (e.g. text input and save button in popup.html/popup.js to configure a custom webhook URL, and functional logic to dispatch event logs to that webhook).";
    }
    if (advancedFeatures.translation) {
      featureInstructions += "\n- Support localization or quick language translation (e.g. have a language dropdown selector inside the popup that dynamically translates popup text, or structured message directories).";
    }
  }

  const userPrompt = `Build a complete Chrome Extension with the following description:\n"${prompt}"\n${featureInstructions}\n\nEnsure that you generate 'manifest.json' (Manifest V3), 'background.js', 'popup.html', 'popup.js', and 'popup.css' with production-grade, complete code.`;

  try {
    const response = await withModelFallback((model) =>
      ai.models.generateContent({
        model,
        contents: userPrompt,
        config: {
          systemInstruction: GENERATION_SYSTEM_INSTRUCTION,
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
      })
    );

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No content received from Gemini API");
    }

    const parsed: ExtensionOutput = JSON.parse(resultText);
    if (parsed.files && Array.isArray(parsed.files)) {
      const seen = new Set<string>();
      parsed.files = parsed.files.filter((file) => {
        if (!file.path) return false;
        if (seen.has(file.path)) return false;
        seen.add(file.path);
        return true;
      });
    }
    return parsed;
  } catch (err: any) {
    console.error("Error generating extension via Gemini Service:", err);
    throw err;
  }
}

/**
 * Iterate and update an existing Chrome Extension using Gemini 3.5 Flash
 */
export async function iterateExtension(
  prompt: string,
  existingFiles: ExtensionFile[]
): Promise<ExtensionOutput> {
  const ai = getGeminiClient();

  const userPrompt = `Here is the current state of the Chrome Extension's files:
${JSON.stringify(existingFiles, null, 2)}

User request for modifications:
"${prompt}"

Please return the fully updated complete set of files. Ensure every file is fully populated, including all unmodified files. Ensure Manifest V3 standards are fully preserved.`;

  try {
    const response = await withModelFallback((model) =>
      ai.models.generateContent({
        model,
        contents: userPrompt,
        config: {
          systemInstruction: ITERATION_SYSTEM_INSTRUCTION,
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
      })
    );

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No content received from Gemini API during iteration");
    }

    const parsed: ExtensionOutput = JSON.parse(resultText);
    if (parsed.files && Array.isArray(parsed.files)) {
      const seen = new Set<string>();
      parsed.files = parsed.files.filter((file) => {
        if (!file.path) return false;
        if (seen.has(file.path)) return false;
        seen.add(file.path);
        return true;
      });
    }
    return parsed;
  } catch (err: any) {
    console.error("Error iterating extension via Gemini Service:", err);
    throw err;
  }
}
