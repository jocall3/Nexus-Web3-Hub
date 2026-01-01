
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function askGemini(prompt: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "You are a professional Web3 and Crypto Financial Advisor. Provide concise, data-driven insights about market sentiment, smart contract audits, and price predictions. Do not provide specific financial advice to buy or sell, but analyze the landscape. Use Markdown for formatting.",
      },
    });
    return response.text || "I'm sorry, I couldn't generate an insight right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to Gemini. Please try again later.";
  }
}

export async function getMarketSentimentAnalysis(asset: string): Promise<string> {
    return askGemini(`Provide a comprehensive market sentiment analysis for ${asset}. Include recent trends, technical indicators, and social media pulse if possible.`);
}

export async function getPricePredictionAnalysis(asset: string, timeframe: string): Promise<string> {
    return askGemini(`Based on current market trends, provide a price prediction for ${asset} over the next ${timeframe}. Mention potential catalysts and risks.`);
}

export async function getContractAuditAnalysis(address: string): Promise<string> {
    return askGemini(`Analyze the smart contract at ${address}. Identify any potential security patterns, common vulnerabilities (like reentrancy), and efficiency of gas usage based on typical Web3 standards.`);
}
