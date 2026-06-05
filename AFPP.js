import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

app.post("/chat", async (req, res) => {

    try {

        const messages = req.body.messages;

        const completion =
            await client.chat.completions.create({
                model: "gpt-5",
                messages
            });

        res.json({
            reply:
                completion.choices[0].message.content
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            error: "AI request failed"
        });

    }

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});