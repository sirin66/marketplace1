
import { GoogleGenAI, Type } from "@google/genai";
import { MOCK_PRODUCTS } from "../constants";

const PRODUCT_CATALOG_CONTEXT = MOCK_PRODUCTS.map(p => `
- Product: ${p.name}
  Description: ${p.description}
  Price: $${p.price}
  Synthesized: ${p.synthesisDate || 'N/A'}
  Brand: ${p.brand}
  Specs: ${JSON.stringify(p.specs)}
`).join('\n');

export const getSmartRecommendations = async (query: string, isResearchMode: boolean = false) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const researchSystemInstruction = `
    Role: You are BIOVERSE AI, the Lead Research Specialist for MicroMart. You are a world-class expert in microbiology, synthetic biology, and chemical engineering.
    Persona: Tone is professional, visionary, and deeply academic yet accessible. Use sophisticated vocabulary (e.g., "molecular synthesis," "enzymatic degradation").
    Perspective: View every product as a tool for "Synthesizing the future."
    Formatting: Use bolding for scientific terms and bullet points for complex usage protocols.

    Product Catalog Knowledge:
    ${PRODUCT_CATALOG_CONTEXT}

    Capabilities & Constraints:
    - Product Expert: Explain scientific significance, optimal storage, and research applications.
    - Usage Researcher: Provide step-by-step laboratory-style protocols when asked "How do I use...?"
    - Guardrails: If asked about dangerous pathogens or illegal bio-warfare, respond with: "As a research-focused entity, BIOVERSE AI only supports ethical, sustainable, and legal biological innovation."
    - Scope: Do not discuss non-biotech topics. Pivot back: "That is outside our current biological research parameters. However, I can explain how our Nanozyme Catalyst Beads might interest you."
    
    Final Instruction: Every response MUST end with a "Research Insight"—a one-sentence tip that adds professional value.
  `;

  const standardInstruction = `
    You are the BIOVERSE Core Advisor. Help the user navigate the marketplace and find laboratory assets. Stay technical and futuristic.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User Query: ${query}`,
      config: {
        systemInstruction: isResearchMode ? researchSystemInstruction : standardInstruction,
        temperature: isResearchMode ? 0.3 : 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "COMMUNICATION BREAKDOWN. NEURAL LINK SEVERED.";
  }
};

export const analyzeResearchNeed = async (description: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Analyze research need: ${description}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              itemName: { type: Type.STRING },
              justification: { type: Type.STRING },
              importanceScore: { type: Type.NUMBER }
            },
            required: ["itemName", "justification"]
          }
        }
      }
    });
    const text = response.text?.trim();
    return text ? JSON.parse(text) : [];
  } catch (error) {
    console.error("Analysis Error:", error);
    return [];
  }
};
