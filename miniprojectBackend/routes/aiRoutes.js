import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";
import fetch from "node-fetch";

const router = express.Router();

// Initialize Gemini
const apiKey = process.env.GEMINI_API_KEY;
console.log("Gemini API Key configured:", apiKey ? "Yes (starts with " + apiKey.substring(0, 4) + ")" : "No");
const genAI = new GoogleGenerativeAI(apiKey);

// @desc    Analyze Sentiment
// @route   POST /api/ai/analyze-sentiment
// @access  Public (or Private if you want to restrict)
router.post("/analyze-sentiment", async (req, res) => {
    const { headline, summary } = req.body;
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const prompt = `Analyze the sentiment of this news. Headline: "${headline}". Summary: "${summary}". Return ONLY a number from 1 (Very Bearish) to 5 (Very Bullish).`;
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        const score = parseInt(text.trim());
        res.json({ score: isNaN(score) ? 3 : score });
    } catch (error) {
        console.error("Gemini Error:", error);
        res.status(500).json({ message: "AI Analysis Failed", error: error.message, details: error.toString() });
    }
});

// @desc    Generate Market Summary
// @route   POST /api/ai/market-summary
// @access  Public
router.post("/market-summary", async (req, res) => {
    const { newsItems } = req.body;
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const headlines = newsItems.map(n => n.headline || n.title).join(". ");
        const prompt = `Summarize the crypto market trends in 2 concise sentences based on these headlines: ${headlines}`;
        const result = await model.generateContent(prompt);
        const response = await result.response;
        res.json({ summary: response.text() });
    } catch (error) {
        console.error("Gemini Summary Error:", error);
        res.status(500).json({ message: "AI Summary Failed", error: error.message, details: error.toString() });
    }
});

// @desc    Generate Financial Advice
// @route   POST /api/ai/financial-advice
// @access  Public
router.post("/financial-advice", async (req, res) => {
    const { transactions } = req.body;
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const txSummary = transactions.map(t => `${t.type}: ${t.amount} (${t.category})`).join(", ");
        const prompt = `Based on these transactions: [${txSummary}], give 3 actionable financial tips in a JSON array format like ["Tip 1", "Tip 2", "Tip 3"]. Keep it brief.`;
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        // Clean up markdown code blocks if present
        const cleanText = text.replace(/```json/g, "").replace(/```/g, "").trim();
        res.json({ advice: JSON.parse(cleanText) });
    } catch (error) {
        console.error("Gemini Advice Error:", error);
        res.status(500).json({ message: "AI Advice Failed" });
    }
});

// @desc    Generate Portfolio Analysis
// @route   POST /api/ai/portfolio-analysis
// @access  Public
router.post("/portfolio-analysis", async (req, res) => {
    const { assets } = req.body;
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const assetSummary = assets.map(a => `${a.name} (${a.type}): $${a.currentValue}`).join(", ");
        const prompt = `Analyze this portfolio: [${assetSummary}]. Assess diversification and risk. Give a 3-sentence summary.`;
        const result = await model.generateContent(prompt);
        const response = await result.response;
        res.json({ analysis: response.text() });
    } catch (error) {
        console.error("Gemini Error:", error);
        res.status(500).json({ message: "AI Analysis Failed", error: error.message, details: error.toString() });
    }
});

export default router;
