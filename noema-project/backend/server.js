import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    message: 'Noema API is running',
    timestamp: new Date().toISOString()
  });
});

// Main analysis endpoint
app.post('/api/analyze', async (req, res) => {
  try {
    const { notes } = req.body;

    if (!notes || !Array.isArray(notes) || notes.length < 3) {
      return res.status(400).json({
        error: 'Please provide at least 3 notes for analysis',
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        error: 'OpenAI API key is not configured',
      });
    }

    // Gen Z friendly, practical prompt
    const prompt = `Hey! I need you to analyze these notes and help me see the bigger picture. Be real with me - no corporate speak, no philosophical mumbo jumbo. Just straight-up useful insights.

Here's what I need:

1. GROUP MY NOTES: Put them into 2-4 themes that actually make sense. Not vague stuff like "personal growth" - be specific about what's really going on.

2. ADD YOUR OWN NOTES (this is the cool part): For each theme, give me 2-3 NEW notes that:
   - Actually connect the dots between my thoughts
   - Give me specific, actionable ideas I can use RIGHT NOW
   - Point out patterns I might've missed
   - Are genuinely helpful, not generic advice
   - Talk like a friend, not a textbook

3. FIND THE CONNECTIONS: Show me 2-4 insights that connect different themes. Be specific about HOW they relate. Give me real examples from my notes.

My notes:
${notes.map((note, i) => `${i + 1}. ${note}`).join('\n')}

Give me a JSON response in this format:
{
  "themes": [
    {
      "name": "Specific Theme Name (be concrete!)",
      "insight": "Quick take on this theme in 1-2 sentences",
      "notes": [
        { "text": "exact user note", "aiGenerated": false },
        { "text": "Your practical note that references specific user notes and gives actionable advice. Like 'Since you mentioned [specific thing] and [other thing], you could try [specific action].' Keep it real and useful.", "aiGenerated": true },
        { "text": "Another helpful note with concrete suggestions", "aiGenerated": true }
      ]
    }
  ],
  "insights": [
    {
      "title": "Clear, Specific Insight Title",
      "description": "Explain the connection with specific examples. Say stuff like 'Your note about X relates to Y because...' Be concrete and practical.",
      "connectedThemes": ["Theme 1", "Theme 2"]
    }
  ]
}

IMPORTANT:
- Be conversational and friendly (like texting a smart friend)
- Give SPECIFIC, ACTIONABLE advice, not generic wisdom
- Reference the actual notes by content
- Make connections that are useful in real life
- Each AI note should be 25-70 words
- Sound human, not like ChatGPT
- NO buzzwords or corporate language
- Focus on practical next steps and real solutions`;

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful friend who is really good at connecting ideas and giving practical advice. You talk like a real person, not a robot. You give specific, actionable suggestions that people can actually use. You always respond with valid JSON but you write like you\'re texting a friend - casual, clear, and helpful.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.8,
      max_tokens: 3000,
      response_format: { type: 'json_object' },
    });

    const result = JSON.parse(completion.choices[0].message.content);

    // Validate the response structure
    if (!result.themes || !result.insights) {
      throw new Error('Invalid response structure from OpenAI');
    }

    res.json(result);
  } catch (error) {
    console.error('Error in /api/analyze:', error);
    
    if (error.response?.status === 401) {
      res.status(401).json({
        error: 'Invalid OpenAI API key. Please check your configuration.',
      });
    } else if (error.response?.status === 429) {
      res.status(429).json({
        error: 'Rate limit exceeded. Please try again in a moment.',
      });
    } else {
      res.status(500).json({
        error: 'Failed to analyze notes. Please try again.',
        details: error.message,
      });
    }
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Noema API server running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔑 OpenAI API Key: ${process.env.OPENAI_API_KEY ? '✓ Configured' : '✗ Missing'}`);
});
