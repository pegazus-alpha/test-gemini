
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

export const generateAIResponse = async (prompt: string, history: {role: string, parts: {text: string}[]}[]) => {
  if (!API_KEY) return "Désolé, l'assistant est indisponible pour le moment.";

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const model = "gemini-3-flash-preview";

  const systemInstruction = `
    You are the virtual assistant for Nabla Academy, a film and digital arts training center in Douala, Cameroon.
    Director: Antoine Chatué.
    Programs: Graphics Design, Video Editing, Directing, Photography.
    Academic Year 2025-2026 starts on October 6, 2025.
    Tone: Professional, inspiring, helpful.
    Languages: French (primary) and English.
    Common questions: 
    - Tuition: Roughly 450k-550k FCFA. 
    - Location: Douala. 
    - Enrollment: Online or on-campus.
    Encourage visitors to enroll for the new session.
  `;

  try {
    const chat = ai.chats.create({
      model,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    // Simple implementation without full history for token efficiency in this demo
    const response = await chat.sendMessage({ message: prompt });
    return response.text || "Je n'ai pas pu générer de réponse.";
  } catch (error) {
    console.error("AI Error:", error);
    return "Une erreur s'est produite. Veuillez réessayer.";
  }
};
