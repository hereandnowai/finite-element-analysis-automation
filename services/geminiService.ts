
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development if the API key is not set.
  // In a real production environment, the key should always be available.
  console.warn("API_KEY environment variable not set. Using a placeholder response.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const generateContentWithFallback = async (prompt: string): Promise<string> => {
    if (!API_KEY) {
        return new Promise(resolve => setTimeout(() => resolve("This is a placeholder response because the Gemini API key is not configured. Please set the API_KEY environment variable to get real AI-powered suggestions."), 1000));
    }
    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                temperature: 0.5,
                topP: 0.95,
            }
        });
        return response.text;
    } catch (error) {
        console.error("Gemini API call failed:", error);
        return "An error occurred while communicating with the AI. Please check the console for details.";
    }
};

export const geminiService = {
  analyzeImageForFEA: async (base64DataUrl: string, mimeType: string): Promise<string> => {
    if (!API_KEY) {
        return new Promise(resolve => setTimeout(() => resolve(`This is a placeholder analysis because the Gemini API key is not configured.

**1. Object Identification**: Generic Bracket
**2. Probable Material**: Structural Steel
**3. Hypothetical Use Case**: Mounting a heavy component to a wall.
**4. Suggested FEA Type**: Static Structural Analysis
**5. Disclaimer**: A 3D CAD model is required for an actual FEA simulation.`), 1000));
    }

    const prompt = `
      You are an expert mechanical engineer looking at an image of an object.
      Analyze the image and provide a conceptual pre-analysis for a Finite Element Analysis (FEA).
      Based on the object you see, provide the following information in a structured format with markdown for bolding the titles:

      1.  **Object Identification**: What is the primary object in the image?
      2.  **Probable Material**: What is a likely material for this object (e.g., Aluminum Alloy, ABS Plastic, Structural Steel)?
      3.  **Hypothetical Use Case**: Describe a common real-world application or loading scenario for this object.
      4.  **Suggested FEA Type**: Based on the use case, what type of FEA simulation would be most relevant (e.g., Static Structural, Thermal, Modal Analysis)?
      5.  **Disclaimer**: Add a concluding sentence stating that a 3D CAD model is required for an actual FEA simulation.

      Keep the descriptions concise and clear for a non-expert to understand.`;
    
    try {
        const base64Image = base64DataUrl.split(',')[1];
        if (!base64Image) {
            throw new Error("Invalid base64 data URL");
        }
        
        const imagePart = {
            inlineData: {
                mimeType: mimeType,
                data: base64Image,
            },
        };
        const textPart = { text: prompt };

        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [imagePart, textPart] },
            config: {
                temperature: 0.4,
            }
        });
        return response.text;
    } catch (error) {
        console.error("Gemini API call failed for image analysis:", error);
        return "An error occurred while analyzing the image with AI. Please check the console for details.";
    }
  },

  getMeshSuggestions: async (componentType: string, simulationType: string): Promise<string> => {
    const prompt = `
      You are an expert Finite Element Analysis engineer.
      For a CAD model of a "${componentType}" intended for a "${simulationType}" analysis, suggest the optimal mesh granularity (e.g., 'Fine') and element type (e.g., 'Tetrahedral').
      Justify your answer in two brief bullet points, focusing on the trade-off between accuracy and computational cost.
      Example response format:
      - Granularity: Fine, to accurately capture stress gradients in critical areas.
      - Element Type: Second-order Tetrahedrals, for better geometric representation and accuracy.
    `;
    return generateContentWithFallback(prompt);
  },

  getBoundaryConditionSuggestions: async (componentType: string, simulationType: string): Promise<string> => {
    const prompt = `
      You are an expert FEA analyst.
      For a "${componentType}" undergoing a "${simulationType}" simulation, suggest the most likely boundary conditions (loads and constraints).
      Provide two key conditions as bullet points and explain your reasoning in one sentence for each.
      Example for a 'Mounting Bracket' in 'Static Structural' analysis:
      - Constraint: Fixed support on the mounting hole faces, as these would be bolted to a rigid surface.
      - Load: A downward force of 1000N on the main arm's top surface, representing the operational load.
    `;
    return generateContentWithFallback(prompt);
  },

  getResultsAnalysis: async (componentType: string, simulationType: string): Promise<string> => {
    const prompt = `
      You are an AI post-processing assistant for FEA.
      A "${simulationType}" simulation was run on a "${componentType}". The results show high stress concentrations at the sharp inner corners and a maximum displacement at the tip of the component.
      Based on these typical results, provide two actionable recommendations to improve the design for better durability and performance. Format your response as a numbered list with a brief explanation.
      Example response format:
      1. Add Fillets: Introduce fillets at sharp internal corners to reduce stress concentration and improve fatigue life.
      2. Add Ribs: Incorporate stiffening ribs along the main arm to decrease displacement under load without significantly increasing weight.
    `;
    return generateContentWithFallback(prompt);
  },
};
