import { GoogleGenAI, Type } from "@google/genai";
import { DefectCategory } from "../types";

const apiKey = process.env.API_KEY || ''; // Ensure API key is available

// Initialize only if key exists, otherwise we'll handle gracefully in the UI
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const analyzeDefectData = async (data: DefectCategory[]) => {
  if (!ai) {
    throw new Error("API Key not found. Please set REACT_APP_GEMINI_API_KEY.");
  }

  const prompt = `
    Analyze the following construction defect tracking data (in Thai context).
    Identify:
    1. Overall progress percentage (estimate based on "DONE" vs dates).
    2. A brief summary of the current status in Thai.
    3. Critical areas that are late or pending soon.
    
    Data: ${JSON.stringify(data)}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "Executive summary in Thai" },
            progress: { type: Type.NUMBER, description: "Percentage complete (0-100)" },
            criticalPath: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "List of critical areas needing attention"
            }
          }
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};