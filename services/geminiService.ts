import { GoogleGenAI } from "@google/genai";

// FIX: Aligned with Gemini API guidelines to assume API_KEY is present in the environment
// and to use it directly for initialization.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAcaiName = async (toppings: string[]): Promise<string> => {
  try {
    const ingredientsList = toppings.join(', ');
    const prompt = `Crie um nome "arretado" para um açaí que tem ${ingredientsList}. Pense em expressões do nordeste do Brasil, como cangaço, sertão, praia, festa junina. Seja criativo e divertido! Responda SÓ com o nome, sem aspas nem nada a mais. Por exemplo: 'Sol do Cangaço' ou 'Xote da Fruta'.`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });

    return response.text.trim().replace(/"/g, '');
  } catch (error) {
    console.error("Error generating açaí name:", error);
    return "Açaí Turbinado"; // Fallback name on error
  }
};
