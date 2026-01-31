import { GoogleGenAI, Type } from "@google/genai";

export const getAIComplianceInsight = async (topic: string) => {
  try {
    // Initialize right before call for maximum reliability in production
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide a detailed compliance insight for the following topic in the context of DPDP Act (India): ${topic}. 
      Give a status summary, recommended action, and potential risk level.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            recommendation: { type: Type.STRING },
            riskLevel: { type: Type.STRING, description: 'Low, Medium, or High' },
          },
          required: ["summary", "recommendation", "riskLevel"]
        }
      }
    });
    
    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("AI Insight Error:", error);
    return {
      summary: "AI analysis unavailable at the moment.",
      recommendation: "Please review manual audit logs.",
      riskLevel: "Unknown"
    };
  }
};