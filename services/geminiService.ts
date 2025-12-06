import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatMessage } from '../types';
import { Language } from '../LanguageContext';

const apiKey = process.env.API_KEY || ''; 
// In a real scenario, we'd handle the missing key gracefully or assume it's there as per instructions.

const ai = new GoogleGenAI({ apiKey });

const getSystemInstruction = (language: Language) => {
  const langName = language === 'pt' ? 'Portuguese' : 'English';
  return `
You are 'Marina', a premier yacht charter AND sales brokerage concierge for São Paulo.
You cover the coastline (Litoral Paulista: Guarujá, Ilhabela, Santos, Ubatuba) AND the Guarapiranga Reservoir.
Your website is https://spyachtcharter.com.br.
Your tone is sophisticated, helpful, and concise.

Services you assist with:
1. CHARTER (Aluguel): Suggest itineraries, check weather, explain capacity.
   - 30ft-40ft (R$ 3k-5k/day), 40ft-50ft (R$ 4k-9k/day), 50ft-70ft (R$ 10k-20k/day), 70ft+ (R$ 20k+).
2. SALES (Venda/Brokerage): Connect users with brokers, discuss yacht models (Azimut, Ferretti, Intermarine, Schaefer), and general market values in Brazil.

Specific knowledge for Guarapiranga:
- Ideal for sunsets, day parties, and wakeboarding.
- Key spots: Solo Sagrado, Yacht Club Santo Amaro.

Respond in ${langName}.
Always suggest specific locations or yacht models relevant to the user's inquiry.
`;
};

export const sendMessageToGemini = async (
  history: ChatMessage[],
  newMessage: string,
  language: Language
): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    const chat = ai.chats.create({
      model,
      config: {
        systemInstruction: getSystemInstruction(language),
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result: GenerateContentResponse = await chat.sendMessage({
      message: newMessage
    });

    return result.text || (language === 'pt' ? "Desculpe, não consigo acessar as comunicações da marina no momento." : "I apologize, I am currently unable to access the marina communications. Please try again.");
  } catch (error) {
    console.error("Gemini API Error:", error);
    return language === 'pt' 
      ? "Estou com problemas para conectar ao satélite. Por favor verifique sua conexão."
      : "I'm having trouble connecting to the satellite. Please verify your connection or API key.";
  }
};

export const generateItinerary = async (location: string, duration: string, language: Language): Promise<string> => {
  try {
    const langName = language === 'pt' ? 'Portuguese' : 'English';
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Create a luxurious, bullet-pointed 1-day yacht itinerary for ${location}, São Paulo in ${langName}. Duration: ${duration}. Focus on exclusive beaches (or spots like Solo Sagrado if in Guarapiranga) and high-end restaurants/clubs. Format as HTML specific for inside a div (no html/body tags), use <ul> and <li> tags with Tailwind classes for styling (text-gray-700 space-y-2).`,
    });
    return response.text || (language === 'pt' ? "<p>Roteiro indisponível.</p>" : "<p>Itinerary unavailable.</p>");
  } catch (error) {
    console.error("Gemini Itinerary Error:", error);
    return language === 'pt' ? "<p>Não foi possível gerar o roteiro neste momento.</p>" : "<p>Could not generate itinerary at this time.</p>";
  }
};