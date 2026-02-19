import { StateGraph, END, Annotation, START } from "@langchain/langgraph";
import { RunnableLambda } from "@langchain/core/runnables";

import type { AnalysisState } from "./lib/types";
import { fetchFinancialData, fetchNewsData } from "./lib/utils";
import { generateComprehensiveAnalysis } from "./lib/llm";

const AnalysisStateAnnotation = Annotation.Root({
  company_configs: Annotation<AnalysisState["company_configs"]>(),
  financial_data: Annotation<AnalysisState["financial_data"]>(),
  news_data: Annotation<AnalysisState["news_data"]>(),
  final_output: Annotation<any>(),
});

const generateAnalysisNode = async (state: AnalysisState) => {
  const company = state.company_configs?.[0];
  if (!company) throw new Error("Company config missing");

  const financial =
    state.financial_data?.[company.name]?.results?.[0]?.raw_content || "";

  const news = JSON.stringify(state.news_data?.[company.name] || "");

  const analysis = await generateComprehensiveAnalysis(
    company.name,
    financial + "\n\n" + news
  );

  return {
    final_output: analysis,
  };
};

export const financialAnalyst = new StateGraph(AnalysisStateAnnotation)
  .addNode("fetch_financial", RunnableLambda.from(fetchFinancialData))
  .addNode("fetch_news", RunnableLambda.from(fetchNewsData))
  .addNode("generate_analysis", RunnableLambda.from(generateAnalysisNode))
  .addEdge(START, "fetch_financial")
  .addEdge("fetch_financial", "fetch_news")
  .addEdge("fetch_news", "generate_analysis")
  .addEdge("generate_analysis", END)
  .compile();