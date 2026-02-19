import express from "express";
import { financialAnalyst } from "./workflow";

const app = express();
app.use(express.json());

app.post("/analyze", async (req, res) => {
    try {
        const { company_name } = req.body;

        if (!company_name) {
        return res.status(400).json({ error: "company_name is required" });
        }

    const result = await financialAnalyst.invoke({
        company_configs: [{ name: company_name }],
        financial_data: {},
        news_data: {},
        final_output: null,
    });

    return res.status(200).json({
        company: company_name,
        analysis: result.final_output,
    });
    } catch (error: any) {
        console.error("Analysis error:", error);
        return res.status(500).json({ error: error.message || "Internal server error" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});