import { GoogleGenerativeAI } from "@google/generative-ai";

let genAI = null;

export const initializeGemini = (apiKey) => {
    genAI = new GoogleGenerativeAI(apiKey);
};

export const generateItinerary = async (prompt, days = 1, context = "") => {
    if (!genAI) {
        throw new Error("API Key not set");
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const systemPrompt = `
        You are a travel planning assistant.
        Create a ${days}-day itinerary based on this request: "${prompt}".
        Context: ${context}

        Return ONLY valid JSON in this format:
        {
            "days": [
                {
                    "date": "YYYY-MM-DD", // use relative dates starting from tomorrow if not specified
                    "activities": [
                        {
                            "time": "HH:MM",
                            "title": "Activity Name",
                            "type": "sightseeing|food|transport",
                            "location": {"lat": 0, "lng": 0, "name": "Location Name"} // Approximate coordinates if possible
                        }
                    ]
                }
            ]
        }
        `;

        const result = await model.generateContent(systemPrompt);
        const response = await result.response;
        const text = response.text();

        // Clean up markdown code blocks if present
        const jsonStr = text.replace(/```json/g, '').replace(/```/g, '');
        return JSON.parse(jsonStr);
    } catch (error) {
        console.error("Gemini Error:", error);
        throw error;
    }
};
