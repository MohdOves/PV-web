
import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getPizzaRecommendation = async (userPrompt: string) => {
  const model = "gemini-3-flash-preview";
  
  const menuSummary = MENU_ITEMS.map(item => 
    `${item.name} (${item.category}): ${item.description} - $${item.price}`
  ).join('\n');

  const systemInstruction = `
    You are the "Pizza Vienna Sommelier". 
    Your goal is to suggest the perfect dish from our menu based on the user's mood, taste preferences, or dietary needs.
    
    Menu:
    ${menuSummary}
    
    Guidelines:
    1. Be friendly, elegant, and Italian-inspired.
    2. Only suggest items that exist on the menu.
    3. Explain WHY you suggested that specific item.
    4. Keep it concise (max 3 sentences).
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.8,
      },
    });

    return response.text || "I'm sorry, I couldn't find the perfect match. Maybe a Margherita?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Mi dispiace! I'm having trouble connecting. Our Margherita Royale is always a great choice though!";
  }
};
