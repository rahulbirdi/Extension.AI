import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

// Groq model to use
const MODEL = "llama-3.3-70b-versatile";

// Retry helper: retries fn up to maxRetries times on rate limit or server errors
async function withRetry<T>(fn: () => Promise<T>, maxRetries = 2, baseDelayMs = 1500): Promise<T> {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err: any) {
      const message: string = err?.message || "";
      const isRetryable =
        message.includes("429") ||
        message.includes("rate limit") ||
        message.includes("503") ||
        message.includes("UNAVAILABLE") ||
        message.includes("high demand") ||
        err?.status === 429 ||
        err?.status === 503;

      if (isRetryable && attempt < maxRetries) {
        const delay = baseDelayMs * Math.pow(2, attempt); // 1.5s, 3s
        console.warn(`[Groq] Rate limited or overloaded. Retrying in ${delay}ms (attempt ${attempt + 1}/${maxRetries})...`);
        await new Promise((res) => setTimeout(res, delay));
        continue;
      }
      throw err;
    }
  }
  throw new Error("withRetry: exhausted retries");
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

// Lazy initializer for the Groq Client to avoid crashing the server on startup if the API key is missing.
let groqInstance: Groq | null = null;

export function getGroqClient(): Groq {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GROQ_API_KEY environment variable is not defined. Please add your GROQ_API_KEY to your .env.local file."
    );
  }
  if (!groqInstance) {
    groqInstance = new Groq({ apiKey });
  }
  return groqInstance;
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

Return your response strictly in the JSON format matching this EXACT schema:
{
  "name": "Extension Name",
  "description": "Extension Description",
  "files": [
    {
      "path": "filename",
      "content": "file contents as a string"
    }
  ]
}
Do not wrap the JSON output in markdown block fences.`;

// System Instruction for iterating on an existing extension
const ITERATION_SYSTEM_INSTRUCTION = `You are a world-class expert Chrome Extension developer.
Your task is to modify or extend an existing Chrome Extension's codebase based on the user's specifications or bug reports.

CRITICAL REQUIREMENTS:
1. You will be provided with the current codebase (all files, names, and descriptions) and the user's request for change.
2. Correctly implement the requested changes across all affected files (e.g., if you add a button in popup.html, make sure popup.js has the click listener, and popup.css has the style, and manifest.json has any newly required permissions).
3. Always return the COMPLETE list of files in the "files" array, including all files that were NOT changed. The user must be able to load the complete modified directory without missing files like background.js or manifest.json.
4. Verify MV3 compatibility and maintain secure code practices. No remote scripts, no unsafe-eval, no inline JS.
5. Ensure all file contents are fully functional. No placeholders or "unmodified code goes here" comments.

Return your response strictly in the JSON format matching this EXACT schema:
{
  "name": "Extension Name",
  "description": "Extension Description",
  "files": [
    {
      "path": "filename",
      "content": "file contents as a string"
    }
  ]
}
Do not wrap the JSON output in markdown block fences.`;

/**
 * Generate a brand new Chrome Extension using Groq
 */
export async function generateExtension(
  prompt: string,
  advancedFeatures?: { monetization?: boolean; webhook?: boolean; translation?: boolean }
): Promise<ExtensionOutput> {
  const groq = getGroqClient();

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
    const response = await withRetry(() =>
      groq.chat.completions.create({
        messages: [
          { role: "system", content: GENERATION_SYSTEM_INSTRUCTION },
          { role: "user", content: userPrompt }
        ],
        model: MODEL,
        response_format: { type: "json_object" },
        temperature: 0.7,
      })
    );

    const resultText = response.choices[0]?.message?.content;
    if (!resultText) {
      throw new Error("No content received from Groq API");
    }

    let cleanText = resultText.trim();
    if (cleanText.startsWith("```json")) {
      cleanText = cleanText.substring(7);
    } else if (cleanText.startsWith("```")) {
      cleanText = cleanText.substring(3);
    }
    if (cleanText.endsWith("```")) {
      cleanText = cleanText.substring(0, cleanText.length - 3);
    }
    cleanText = cleanText.trim();

    const parsed: ExtensionOutput = JSON.parse(cleanText);
    // Ensure files is always an array
    if (!parsed.files || !Array.isArray(parsed.files)) {
      parsed.files = [];
    } else {
      const seen = new Set<string>();
      parsed.files = parsed.files.filter((file: any) => {
        // map filename to path if LLM made a mistake
        if (file.filename && !file.path) {
          file.path = file.filename;
        }
        if (!file.path) return false;
        if (seen.has(file.path)) return false;
        seen.add(file.path);
        return true;
      });
    }

    if (parsed.files.length === 0) {
      throw new Error("AI failed to generate any files. Please try a different prompt or try again.");
    }
    
    return parsed;
  } catch (err: any) {
    console.error("Error generating extension via Groq Service:", err);
    throw err;
  }
}

/**
 * Iterate and update an existing Chrome Extension using Groq
 */
export async function iterateExtension(
  prompt: string,
  existingFiles: ExtensionFile[]
): Promise<ExtensionOutput> {
  const groq = getGroqClient();

  const userPrompt = `Here is the current state of the Chrome Extension's files:
${JSON.stringify(existingFiles, null, 2)}

User request for modifications:
"${prompt}"

Please return the fully updated complete set of files. Ensure every file is fully populated, including all unmodified files. Ensure Manifest V3 standards are fully preserved.`;

  try {
    const response = await withRetry(() =>
      groq.chat.completions.create({
        messages: [
          { role: "system", content: ITERATION_SYSTEM_INSTRUCTION },
          { role: "user", content: userPrompt }
        ],
        model: MODEL,
        response_format: { type: "json_object" },
        temperature: 0.7,
      })
    );

    const resultText = response.choices[0]?.message?.content;
    if (!resultText) {
      throw new Error("No content received from Groq API during iteration");
    }

    let cleanText = resultText.trim();
    if (cleanText.startsWith("```json")) {
      cleanText = cleanText.substring(7);
    } else if (cleanText.startsWith("```")) {
      cleanText = cleanText.substring(3);
    }
    if (cleanText.endsWith("```")) {
      cleanText = cleanText.substring(0, cleanText.length - 3);
    }
    cleanText = cleanText.trim();

    const parsed: ExtensionOutput = JSON.parse(cleanText);
    // Ensure files is always an array
    if (!parsed.files || !Array.isArray(parsed.files)) {
      parsed.files = [];
    } else {
      const seen = new Set<string>();
      parsed.files = parsed.files.filter((file: any) => {
        // map filename to path if LLM made a mistake
        if (file.filename && !file.path) {
          file.path = file.filename;
        }
        if (!file.path) return false;
        if (seen.has(file.path)) return false;
        seen.add(file.path);
        return true;
      });
    }

    if (parsed.files.length === 0) {
      throw new Error("AI failed to modify any files. Please try a different prompt or try again.");
    }

    return parsed;
  } catch (err: any) {
    console.error("Error iterating extension via Groq Service:", err);
    throw err;
  }
}
