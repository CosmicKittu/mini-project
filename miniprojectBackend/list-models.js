import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

async function listModels() {
    try {
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            console.error("Error fetching models:", data);
            return;
        }

        console.log("Available Models:");
        if (data.models) {
            data.models.forEach(model => {
                console.log(`- ${model.name} (${model.supportedGenerationMethods.join(", ")})`);
            });
        } else {
            console.log("No models found in response:", data);
        }
    } catch (error) {
        console.error("Network Error:", error);
    }
}

listModels();
