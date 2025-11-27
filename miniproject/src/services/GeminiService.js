const API_URL = "http://localhost:5000/api/ai";

export const analyzeSentiment = async (headline, summary) => {
    try {
        const res = await fetch(`${API_URL}/analyze-sentiment`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ headline, summary }),
        });
        const data = await res.json();
        return data.score || 3;
    } catch (error) {
        console.error("AI Service Error:", error);
        return 3;
    }
};

export const generateMarketSummary = async (newsItems) => {
    try {
        const res = await fetch(`${API_URL}/market-summary`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ newsItems }),
        });
        const data = await res.json();
        if (!res.ok) {
            return `Error: ${data.message} ${data.details || ''}`;
        }
        return data.summary || "Summary unavailable.";
    } catch (error) {
        console.error("AI Service Error:", error);
        return `Unable to generate summary. Error: ${error.message}`;
    }
};

export const generateFinancialAdvice = async (transactions) => {
    try {
        const res = await fetch(`${API_URL}/financial-advice`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ transactions }),
        });
        const data = await res.json();
        return data.advice || ["No advice available."];
    } catch (error) {
        console.error("AI Service Error:", error);
        return ["Unable to generate advice."];
    }
};

export const generatePortfolioAnalysis = async (assets) => {
    try {
        const res = await fetch(`${API_URL}/portfolio-analysis`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ assets }),
        });
        const data = await res.json();
        if (!res.ok) {
            return `Error: ${data.message} ${data.details || ''}`;
        }
        return data.analysis || "Analysis unavailable.";
    } catch (error) {
        console.error("AI Service Error:", error);
        return `Unable to analyze portfolio. Error: ${error.message}`;
    }
};
