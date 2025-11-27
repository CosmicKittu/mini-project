import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function listModels() {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" }); // Dummy init to get client
        // There isn't a direct listModels on the client in some versions, 
        // but let's try to just run a simple generation on 'gemini-pro' and 'gemini-1.5-flash' to see which one works.

        console.log("Testing gemini-pro...");
        try {
            const modelPro = genAI.getGenerativeModel({ model: "gemini-pro" });
            const resultPro = await modelPro.generateContent("Hello");
            console.log("gemini-pro: SUCCESS");
        } catch (e) {
            console.log("gemini-pro: FAILED", e.message);
        }

        console.log("Testing gemini-1.5-flash...");
        try {
            const modelFlash = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
            const resultFlash = await modelFlash.generateContent("Hello");
            console.log("gemini-1.5-flash: SUCCESS");
        } catch (e) {
            console.log("gemini-1.5-flash: FAILED", e.message);
        }

        console.log("Testing gemini-1.5-flash-001...");
        try {
            const modelFlash001 = genAI.getGenerativeModel({ model: "gemini-1.5-flash-001" });
            const resultFlash001 = await modelFlash001.generateContent("Hello");
            console.log("gemini-1.5-flash-001: SUCCESS");
        } catch (e) {
            console.log("gemini-1.5-flash-001: FAILED", e.message);
        }

        console.log("Testing gemini-1.0-pro...");
        try {
            const modelPro1 = genAI.getGenerativeModel({ model: "gemini-1.0-pro" });
            const resultPro1 = await modelPro1.generateContent("Hello");
            console.log("gemini-1.0-pro: SUCCESS");
        } catch (e) {
            console.log("gemini-1.0-pro: FAILED", e.message);
        }
        console.log("Testing gemini-2.0-flash...");
        try {
            const modelFlash2 = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
            const resultFlash2 = await modelFlash2.generateContent("Hello");
            console.log("gemini-2.0-flash: SUCCESS");
        } catch (e) {
            console.log("gemini-2.0-flash: FAILED", e.message);
        }
    } catch (error) {
        console.error("Error:", error);
    }
}

listModels();
