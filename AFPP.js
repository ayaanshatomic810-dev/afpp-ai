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
    apiKey: process.env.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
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
