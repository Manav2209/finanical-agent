import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

export const gemini = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash-lite",
    temperature: 0,
});

export async function generateComprehensiveAnalysis(
    companyName: string,
    content: string
) {
    const response = await gemini.invoke([
    {
            role: "system",
            content: `You are a senior equity research analyst covering ${companyName}. Provide detailed investment analysis.`,
        },
        {
            role: "user",
            content: content,
        },
        ]);
    return response.content
    
}