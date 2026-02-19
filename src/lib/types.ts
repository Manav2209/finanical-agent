export enum AnalysisType {
    FINANCIAL = "financial",
    NEWS = "news",
    TRANSCRIPT = "transcript",
    WEBSITE = "website",
    RESOURCES = "resources",
    FULL = "full",
    COMPARATIVE = "comparative",
}

export interface CompanyConfig {
    name: string;
    symbol: string;
    screener_url: string;
    search_terms: string[];
}

export interface AnalysisState {
    user_query: string;
    companies?: string[];
    analysis_type?: AnalysisType;
    company_configs?: CompanyConfig[];
    financial_data?: Record<string, any>;
    news_data?: Record<string, any>;
    transcript_data?: Record<string, any>;
    website_data?: Record<string, any>;
    resources_data?: Record<string, any>;
    final_output?: string;
    error_message?: string;
}