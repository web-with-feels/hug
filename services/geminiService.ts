import { GoogleGenAI } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

const getClient = () => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return aiClient;
};

export const generatePersonalizedHug = async (): Promise<string> => {
  try {
    const ai = getClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Write a very short, poetic, and romantic message (max 20 words) that feels like a warm hug for my loving partner. Do not use quotes.",
      config: {
        thinkingConfig: { thinkingBudget: 0 },
        temperature: 1.0, 
      }
    });

    return response.text || "Sending you my love across the miles.";
  } catch (error) {
    console.error("Failed to generate hug:", error);
    return "My love for you transcends all distance.";
  }
};