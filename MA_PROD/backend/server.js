// Load environment variables from .env (for local development)
require('dotenv').config();

// Import required dependencies
const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');

// Initialize Express app
const app = express();

// === Middleware ===
app.use(express.json());
app.use(cors());

// === Initialize OpenAI client ===
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // Make sure this is set in Render's environment variables
});

// === Endpoint: Generate text using GPT-3.5 Turbo ===
app.post('/api/generate', async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Missing prompt text.' });
    }

    // Create chat completion using OpenAI API
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant for a language therapy application.'
        },
        { role: 'user', content: prompt },
      ],
    });

    const output = completion.choices[0].message.content;
    res.status(200).json({ output });

  } catch (error) {
    console.error('OpenAI API Error:', error);
    res.status(500).json({ error: 'Internal Server Error', details: error.message });
  }
});

// === Start the Express server ===
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
