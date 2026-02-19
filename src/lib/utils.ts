import { tavily, type TavilyExtractResponse, type TavilySearchResponse } from "@tavily/core";
import { AnalysisType, type AnalysisState, type CompanyConfig } from "./types";
const client = tavily({ apiKey: process.env.TAVILVY_API_KEY! });

export async function tavilyExtract(url: string): Promise<TavilyExtractResponse> {
    const res = await client.extract([url] , {
        extract_depth: "advanced",
        format: "markdown"
    })
    console.log(res);
    return res
}

export async function tavilySearch(query: string): Promise<TavilySearchResponse>{
    const res = await client.search(query, {
        searchDepth: "advanced",
        topic: "news",
        max_results: 5,
    })
    console.log(res)
    return res;
}


export const COMPANIES: Record<string, CompanyConfig> = {
    reliance: {
        name: "Reliance Industries Limited",
        symbol: "RELIANCE",
        screener_url: "https://www.screener.in/company/RELIANCE/consolidated/",
        search_terms: ["Reliance Industries", "RIL", "Mukesh Ambani"],
    },
    hdfc_bank: {
        name: "HDFC Bank Limited",
        symbol: "HDFCBANK",
        screener_url: "https://www.screener.in/company/HDFCBANK/consolidated/",
        search_terms: ["HDFC Bank", "HDFCBANK"],
    },
};

export async function fetchNewsData(state: AnalysisState) {
    if (
        ![AnalysisType.NEWS, AnalysisType.FULL, AnalysisType.COMPARATIVE].includes(
            state.analysis_type!
        )
    )
    return {};
    console.log("Reach here")
    const results: Record<string, any> = {};
        for (const config of state.company_configs!) {
        const data = await tavilySearch(
            `${config.name} latest financial news`
        );
        results[config.name] = data;
        }
    
        return { 
            news_data: results
        };
}

export async function fetchFinancialData(state: AnalysisState) {
    console.log("Reacher")
    if (![AnalysisType.FINANCIAL, AnalysisType.FULL, AnalysisType.COMPARATIVE].includes( state.analysis_type!)){
            return {};
    }
    const results: Record<string, any> = {};

    for (const config of state.company_configs!) {
        const data = await tavilyExtract(config.screener_url);
        results[config.name] = data;
    }
    console.log("ran")
    return { 
        financial_data: results 
    };
}
