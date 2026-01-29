
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const askCoffeeExpert = async (question: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: question,
      config: {
        systemInstruction: `You are the NOP Agro-Industry Coffee Expert. 
        NOP is located in Soloqa Kebele, Jimma Zone, Ethiopia. 
        It has 108 hectares of irrigated land at 1,700-2,100 masl.
        We produce premium Jimma Grade 1 Arabica coffee. 
        Answer user questions about Ethiopian coffee, Jimma region, or NOP specifically in a friendly, professional, and knowledgeable tone.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having trouble connecting to my coffee knowledge base right now. Please try again later!";
  }
};
