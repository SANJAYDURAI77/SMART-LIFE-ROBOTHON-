
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const generateRecipe = async (ingredients: string) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a smart recipe based on these ingredients: ${ingredients}. Focus on being healthy and quick.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            ingredients: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            steps: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            chefNote: { type: Type.STRING }
          },
          required: ["name", "ingredients", "steps", "chefNote"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error generating recipe:", error);
    throw error;
  }
};
