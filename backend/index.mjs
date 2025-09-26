import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { generateText } from 'ai';
import dotenv from 'dotenv';
import express from 'express';
import cors from "cors";

dotenv.config();
console.log("Debug - API Key loaded:", process.env.G_API_KEY ? "✅ Found" : "❌ Not found");
console.log("Debug - API Key length:", process.env.G_API_KEY?.length);

const app = express();
app.use(cors());
app.use(express.json());

const google = createGoogleGenerativeAI({
    apiKey: process.env.G_API_KEY,
});

app.post("/suggest", async (req, res) => {
    const { recipe, boostType } = req.body;

    if (!recipe || !boostType) {
        return res.status(400).json({ error: "Missing 'recipe' or 'boostType' in request body" });
    }

    try {
        const model = google('gemini-2.0-flash')
        const prompt = `
            You are a nutritionist. Given this recipe:

            ${recipe}

            Suggest a healthier version by boosting ${boostType} content, using ingredients that are locally available in India. 

            Format your response EXACTLY like this:
            RECIPE NAME: [Creative name for the healthy version]
            
            INGREDIENTS:
            • [ingredient 1]
            • [ingredient 2]
            • [ingredient 3]
            
            INSTRUCTIONS:
            • [step 1]
            • [step 2]
            • [step 3]
            • [step 4]
            • [step 5]

            
            Be concise and clear. Use bullet points for both ingredients and instructions.The instruction should be in detail. use emoji for ingredienst to make it visually appealing
        `;

        const { text: suggestion } = await generateText({
            model,
            prompt
        });

        // Extract recipe name from the response
        const nameMatch = suggestion.match(/RECIPE NAME:\s*(.+)/i);
        const recipeName = nameMatch ? nameMatch[1].trim() : "Healthy Recipe";

        // Extract everything after the recipe name
        const contentAfterName = suggestion.replace(/RECIPE NAME:\s*.+\n*/i, '').trim();

        res.json({
            boosted: contentAfterName,
            name: recipeName
        });
    } catch (error) {
        console.error("Gemini Error:", error);
        res.status(500).json({ error: "Failed to fetch response from gemini." });
    }
});

app.listen(5000, () => {
    console.log("✅ Server running on http://localhost:5000");
    console.log("API KEY:", process.env.G_API_KEY);
});