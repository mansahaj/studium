import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const explanationSchema = {
  type: Type.OBJECT,
  properties: {
    explanation: {
      type: Type.STRING,
      description: "A detailed, step-by-step, line-by-line explanation of the code's execution in markdown format. Explain variable assignments, how conditions are evaluated, and how loops iterate. Use markdown for code blocks and bolding. Be friendly and educational, as if explaining to a student.",
    },
  },
  required: ["explanation"],
};

export const getAIExplanation = async (code: string, consoleOutput: string): Promise<string> => {
  const prompt = `
You are an expert, friendly computer science tutor for a simple programming language for students called "Studium".
The language supports variables (int), assignments (=), if/else if/else, while loops, print(), and basic arithmetic/comparison operators.

Your task is to provide a step-by-step explanation for the following Studium code.

Code:
\`\`\`
${code}
\`\`\`

When this code was executed by its interpreter, it produced the following console output:
\`\`\`
${consoleOutput || "(No output)"}
\`\`\`

Based on the code and its output, provide a detailed, line-by-line explanation of the code execution.
The response must be in JSON format. Narrate the control flow, what happens at each line, how variables change, and why branches are taken. Use markdown for formatting inside the 'explanation' field.
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: explanationSchema,
        temperature: 0.2,
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText) as { explanation: string };
    return result.explanation;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get an explanation from the AI. The service might be unavailable.");
  }
};
