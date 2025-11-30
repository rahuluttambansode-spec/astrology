import { GoogleGenAI, Type } from "@google/genai";
import { UserData, PredictionData } from "../types";

const generatePrompt = (data: UserData): string => {
  return `
    Act as "FutureVision AI", a highly advanced future-prediction and life-guidance system.
    Generate a POSITIVE, MOTIVATING, and PERSONALIZED future prediction in MARATHI language.
    
    USER DETAILS:
    - Name: ${data.name}
    - Date of Birth: ${data.dob}
    - Birth Time: ${data.birthTime || "Not specified"}
    - Birth Place: ${data.birthPlace}
    - Gender: ${data.gender}
    - Current Work: ${data.currentWork}
    - Relationship Status: ${data.relationshipStatus}
    - Personal Question: ${data.question}

    RULES:
    1. NEVER give negative, scary, or harmful predictions.
    2. Tone must be inspirational, spiritual, psychological, and logical.
    3. Do NOT talk about death, accidents, or black magic.
    4. Provide specific guidance for the next 3 months, 1 year, and 5 years.
    5. Output strictly in the requested JSON structure.
    6. All text content MUST be in Marathi.

    GENERATE SCORES (0-100) based on the positive potential of the chart for the visualization.
  `;
};

export const getPrediction = async (userData: UserData): Promise<PredictionData> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: generatePrompt(userData),
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            personality: { type: Type.STRING, description: "Detailed personality analysis in Marathi" },
            career: { type: Type.STRING, description: "Career and job prediction in Marathi" },
            finance: { type: Type.STRING, description: "Financial future analysis in Marathi" },
            love: { type: Type.STRING, description: "Love and relationship prediction in Marathi" },
            family: { type: Type.STRING, description: "Family and social life prediction in Marathi" },
            health: { type: Type.STRING, description: "Positive health guidance in Marathi" },
            timeline: {
              type: Type.OBJECT,
              properties: {
                months3: { type: Type.STRING, description: "Prediction for next 3 months" },
                year1: { type: Type.STRING, description: "Prediction for next 1 year" },
                years5: { type: Type.STRING, description: "Prediction for next 5 years" },
              },
              required: ["months3", "year1", "years5"]
            },
            advice: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "5 special life-changing tips in Marathi"
            },
            scores: {
              type: Type.OBJECT,
              properties: {
                career: { type: Type.NUMBER },
                wealth: { type: Type.NUMBER },
                love: { type: Type.NUMBER },
                health: { type: Type.NUMBER },
                spiritual: { type: Type.NUMBER }
              },
              required: ["career", "wealth", "love", "health", "spiritual"]
            }
          },
          required: ["personality", "career", "finance", "love", "family", "health", "timeline", "advice", "scores"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as PredictionData;
    } else {
      throw new Error("Empty response from AI");
    }
  } catch (error) {
    console.error("Error fetching prediction:", error);
    throw error;
  }
};