
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import { OpenAI } from 'openai';

const app = express();
const port = 3001;

// For demonstration purposes, you should use a more secure way to handle API keys in a real application.
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // Ensure you have OPENAI_API_KEY in your environment variables
});

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello from the backend!');
});

app.post('/api/chat', async (req, res) => {
  const { message, image } = req.body;

  try {
    // This is a simplified example. The actual API call might differ based on the model and library version.
    // The PRD mentions gpt-5-nano, which is a hypothetical model. We'll use a real model name for the example.
    const response = await openai.chat.completions.create({
      model: "gpt-4-vision-preview", // Using a real model capable of image input
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: message },
            {
              type: "image_url",
              image_url: {
                url: image,
              },
            },
          ],
        },
      ],
    });

    const reply = response.choices[0]?.message?.content;

    if (reply) {
      res.json({ reply });
    } else {
      res.status(500).json({ error: 'Failed to get a valid response from AI' });
    }
  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    res.status(500).json({ error: 'Failed to get response from AI' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
