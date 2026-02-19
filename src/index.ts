
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { financialAnalyst } from "./workflow";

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

async function main() {
    console.log("hello")
    const result = await financialAnalyst.invoke({
        company_configs: [
            {
                name: "Reliance Industries Limited"
            }
        ],
        financial_data: {},
        news_data: {},
        final_output: null,
    });
    
    console.log("Final Output:", result.final_output);
}
main()