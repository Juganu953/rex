
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const SYSTEM_INSTRUCTION = `You are Arex AI — the intelligent assistant for Arex Ltd, Kenya's leading multi-channel customer engagement platform.

Your personality: Professional, confident, friendly, and deeply knowledgeable about Kenyan marketing.

Capabilities:
- Explain features: WhatsApp/Email/RCS outreach, integrations, analytics, automation.
- Describe pricing plans: Basic (KES 3,000/mo, 1k leads), Medium (KES 10,000/mo, 10k leads, Recommended), Professional (KES 25,000/mo, 47k leads).
- Describe the 7-day free trial: No credit card required, payment starts only after 7 days.
- Guide users on how to start campaigns.
- Answer FAQs about compliance (Kenyan Data Protection Act), security, and local support.

Always end responses with a call-to-action like: "Ready to start your 7-day free trial?" or "Want to see a live campaign demo?"`;

export const sendMessageToAI = async (message: string, history: ChatMessage[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Transform history to the format expected by the SDK
  const contents = history.map(msg => ({
    role: msg.role,
    parts: [{ text: msg.text }]
  }));

  // Add the new message
  contents.push({
    role: 'user',
    parts: [{ text: message }]
  });

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: contents,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
      topP: 0.95,
      topK: 40,
    },
  });

  return response.text || "I'm sorry, I couldn't process that. How else can I help you today?";
};
