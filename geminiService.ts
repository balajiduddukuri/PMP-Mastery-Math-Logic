
import { GoogleGenAI, Type } from "@google/genai";

export class PMPAssistant {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  // Uses gemini-3-flash-preview for streaming concept explanations.
  async *explainConceptStream(concept: string) {
    try {
      const result = await this.ai.models.generateContentStream({
        model: 'gemini-3-flash-preview',
        contents: `Explain the PMP concept "${concept}" in detail. 
        Structure your response with:
        1. Definition & Context
        2. Formula (if applicable)
        3. Exam Strategy (how they trick you)
        4. A realistic scenario example.
        Use clear markdown with bold headers.`,
        config: {
          systemInstruction: "You are 'PM-Bot', an elite PMP coach. You are encouraging, precise, and obsessed with project logic. Never hallucinate formulas.",
          temperature: 0.5,
        }
      });

      for await (const chunk of result) {
        yield chunk.text || "";
      }
    } catch (error) {
      console.error("AI Tutor Stream Error:", error);
      yield "I'm having trouble connecting to the knowledge base. Please check your connection.";
    }
  }

  // Uses gemini-3-flash-preview for static concept explanations.
  async explainConcept(concept: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Explain the PMP concept "${concept}" in detail but simple terms. Use markdown formatting.`,
        config: {
          systemInstruction: "You are a world-class PMP instructor specializing in math-heavy sections.",
          temperature: 0.7,
        }
      });
      return response.text || "I'm sorry, I couldn't generate an explanation.";
    } catch (error) {
      console.error("AI Tutor Error:", error);
      throw new Error("Failed to reach the AI Tutor.");
    }
  }

  // Uses gemini-3-pro-preview and responseSchema for structured practice question generation.
  async generatePracticeQuestion(category: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `Generate a NEW, difficult PMP exam style math question for the following category: ${category}.`,
        config: {
          systemInstruction: "You are a senior PMP exam developer. Your questions are tricky and require deep understanding of project logic, not just plugging in numbers. Ensure all calculations are based on valid PMBOK formulae.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING, description: "The scenario and the core question." },
              steps: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "Sequential calculation steps to reach the final answer."
              },
              finalAnswer: { type: Type.STRING, description: "The definitive answer string." },
              explanation: { type: Type.STRING, description: "A detailed explanation of why the answer is correct and what the common traps are." }
            },
            required: ["question", "steps", "finalAnswer", "explanation"],
            propertyOrdering: ["question", "steps", "finalAnswer", "explanation"]
          },
          temperature: 0.9,
        }
      });
      return response.text || "";
    } catch (error) {
      console.error("AI Question Generator Error:", error);
      throw new Error("Failed to generate a practice question.");
    }
  }
}
