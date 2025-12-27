
import { GoogleGenAI, Type } from "@google/genai";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const qualifyLeadAI = async (campaignDescription: string, leadInfo: string) => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze this lead for a marketing campaign. 
    Campaign: ${campaignDescription}
    Lead Info: ${leadInfo}
    Rate the quality from 0-100 and provide a short reasoning.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          reasoning: { type: Type.STRING }
        },
        required: ["score", "reasoning"]
      }
    }
  });

  return JSON.parse(response.text || '{"score": 0, "reasoning": "Failed to analyze"}');
};

export const generateMarketingCopy = async (campaignTitle: string, description: string, businessTier: string = 'Basic') => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate professional, high-converting social media marketing content for a Kenyan audience.
    Campaign: ${campaignTitle}
    Details: ${description}
    Business Client Tier: ${businessTier} (Adjust tone based on tier - Pro should be more premium).
    
    Platforms to cover: WhatsApp, Facebook, Instagram (Caption + Story idea), TikTok (Script snippet), and X (Thread start).
    Include Kenyan context (Mambo vipi, M-Pesa, local slang like "Chapa Kazi").`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            platform: { type: Type.STRING, description: 'The social media platform name' },
            content: { type: Type.STRING, description: 'The generated text or script' },
            type: { type: Type.STRING, description: 'Post, Story, or Script' }
          },
          required: ["platform", "content", "type"]
        }
      }
    }
  });

  return JSON.parse(response.text || '[]');
};

export const analyzeAnalyticsAI = async (data: any) => {
    const ai = getAIClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Act as a senior business consultant. Analyze these campaign stats: ${JSON.stringify(data)}.
      Provide 3 DEEP STRATEGIC INSIGHTS that:
      1. Identify immediate revenue leakage.
      2. Predict future market trends for the next 90 days.
      3. Recommend a specific Arex Premium feature (Basic/Medium/Pro tier optimizations) to double current ROI.
      Make the tone professional and high-value.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING
          }
        }
      }
    });
    return JSON.parse(response.text || '[]');
};
