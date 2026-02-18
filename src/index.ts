import { tavily, type TavilyExtractResponse, type TavilySearchResponse } from "@tavily/core";

const TAVILVY_API_KEY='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'

const client = tavily({ apiKey: TAVILVY_API_KEY });


async function tavilyExtract(url: string): Promise<TavilyExtractResponse> {
    const res = await client.extract([url] , {
        extract_depth: "advanced",
        format: "markdown"
    })
    console.log(res);
    return res
}

async function tavilySearch(query: string): Promise<TavilySearchResponse>{
    const res = await client.search(query, {
        searchDepth: "advanced",
        topic: "news",
        max_results: 5,
    })
    console.log(res)
    return res;
}
