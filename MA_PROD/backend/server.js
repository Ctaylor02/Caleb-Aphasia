require('dotenv').config(); // Only used for local development
const OpenAI = require('openai');

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // Set this in Vercel Environment Variables
});

module.exports = async (req, res) => {
  try {
    if (req.method !== 'POST') {
      res.status(405).json({ error: 'Method Not Allowed' });
      return;
    }

    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Missing prompt text.' });
    }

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
};
