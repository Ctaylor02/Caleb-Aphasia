require('dotenv').config(); // Load .env variables
const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');

const app = express();
const PORT = process.env.PORT || 3001;

// === Middleware ===
app.use(express.json());
app.use(cors());

// === Initialize OpenAI client ===
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // from your .env file
});

// === Endpoint: Generate text using GPT-3.5 ===
app.post('/api/generate', async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Missing prompt text.' });
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'You are a helpful assistant for a language therapy application.' },
        { role: 'user', content: prompt },
      ],
    });

    const output = completion.choices[0].message.content;
    res.json({ output });

  } catch (error) {
    console.error('OpenAI API Error:', error);
    res.status(500).json({ error: 'Internal Server Error', details: error.message });
  }
});

// === Start server ===
app.listen(PORT, () => {
  console.log(`Proxy server is running on port ${PORT}`);
});
