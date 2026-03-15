const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

router.post('/', async (req, res) => {
    const { message } = req.body;

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_api_key_here') {
        console.warn('GEMINI_API_KEY is missing. Using demo response.');
        // Return a demo response instead of an error
        return res.json({
            reply: "I am currently in Demo Mode because my AI brain (API Key) hasn't been configured yet. Please add a valid GEMINI_API_KEY to the .env file to enable my full intelligence! For now, I can tell you that NovaBank is awesome."
        });
    }

    if (!message) {
        return res.status(400).json({ error: 'Message is required' });
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const chat = model.startChat({
            history: [
                {
                    role: "user",
                    parts: [{ text: "You are a helpful AI assistant for NovaBank. You should answer questions about NovaBank's features, services, and support. NovaBank offers secure transactions, global reach with currency conversion, and mobile-first banking. Helpline: 0188-6688-2244, Email: support@novabank.com." }],
                },
                {
                    role: "model",
                    parts: [{ text: "Hello! I am the NovaBank AI Assistant. How can I help you today?" }],
                },
            ],
            generationConfig: {
                maxOutputTokens: 200,
            },
        });

        const result = await chat.sendMessage(message);
        const response = await result.response;
        const text = response.text();

        res.json({ reply: text });
    } catch (error) {
        console.error('Error with Gemini API:', error);
        res.status(500).json({ error: 'Failed to generate response' });
    }
});

module.exports = router;
