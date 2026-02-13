
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getMedicalAssistantResponse = async (query: string, patientContext?: string) => {
  try {
    const prompt = `
      You are a professional medical administrative and diagnostic assistant.
      ${patientContext ? `Context: Patient records show: ${patientContext}` : ''}
      Query: ${query}
      
      Provide a concise, professional, and helpful response. If it's a diagnostic suggestion, remind the user that this is an AI tool and they should consult with a human doctor.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });

    return response.text || "I'm sorry, I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error communicating with AI service. Please try again later.";
  }
};

export const summarizeMedicalHistory = async (history: string[]) => {
  try {
    const prompt = `Summarize the following medical history into a clean, bulleted list for a doctor to review quickly: ${history.join(', ')}`;
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    return "Unable to summarize at this moment.";
  }
};
