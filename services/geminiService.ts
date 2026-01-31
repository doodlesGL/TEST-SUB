
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGamerMotivation = async (username: string, rank: string, level: number) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a short, snappy, 2-sentence motivational quote in a "Gaming HUD" or "RPG Quest Giver" style for a user named ${username} who is rank ${rank} and level ${level}. Use gamer terminology like 'loot', 'grind', 'stat increase', or 'boss fight'.`,
      config: {
        temperature: 0.9,
      }
    });
    return response.text || "Keep grinding, hero. Your stats aren't going to max themselves out.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The server is offline, but your determination shouldn't be. Rank up now.";
  }
};

export const getTacticalBriefing = async (muscleFocus: Record<string, number>) => {
  const muscles = Object.entries(muscleFocus);
  const weakest = muscles.sort((a, b) => a[1] - b[1])[0]?.[0] || "General Fitness";
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a military AI from a sci-fi game. The user has neglected their '${weakest}' muscle group. Give a 1-sentence tactical briefing (under 20 words) using terminology like 'bio-metrics', 'recalibrate', 'protocol', or 'stat deficit'. Focus on why they need to train '${weakest}'.`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text || `Intelligence suggests a deficit in ${weakest} metrics. Recalibrate immediately.`;
  } catch (error) {
    return `Bio-metric analysis suggests ${weakest} optimization is required.`;
  }
};
