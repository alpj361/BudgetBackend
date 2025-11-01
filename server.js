const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : '*',
  credentials: true
}));
app.use(express.json());

// Initialize OpenAI client
const getOpenAIClient = () => {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error('OpenAI API key not configured');
  }
  return new OpenAI({ apiKey });
};

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'budgetlum-ai-backend' });
});

// Chat completion endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, options = {} } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ 
        error: 'Invalid request: messages array is required' 
      });
    }

    const client = getOpenAIClient();
    const defaultModel = options.model || 'gpt-4-turbo-preview';

    const response = await client.chat.completions.create({
      model: defaultModel,
      messages: messages,
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens || 1000,
    });

    const result = {
      content: response.choices[0]?.message?.content || '',
      usage: {
        promptTokens: response.usage?.prompt_tokens || 0,
        completionTokens: response.usage?.completion_tokens || 0,
        totalTokens: response.usage?.total_tokens || 0,
      },
    };

    res.json(result);
  } catch (error) {
    console.error('OpenAI API Error:', error);
    res.status(500).json({ 
      error: 'Failed to get AI response',
      message: error.message 
    });
  }
});

// Grok chat endpoint
app.post('/api/grok', async (req, res) => {
  try {
    const { messages, options = {} } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ 
        error: 'Invalid request: messages array is required' 
      });
    }

    const apiKey = process.env.GROK_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ 
        error: 'Grok API key not configured' 
      });
    }

    const client = new OpenAI({
      apiKey: apiKey,
      baseURL: 'https://api.x.ai/v1',
    });

    const defaultModel = options.model || 'grok-3-beta';

    const response = await client.chat.completions.create({
      model: defaultModel,
      messages: messages,
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens || 2048,
    });

    const result = {
      content: response.choices[0]?.message?.content || '',
      usage: {
        promptTokens: response.usage?.prompt_tokens || 0,
        completionTokens: response.usage?.completion_tokens || 0,
        totalTokens: response.usage?.total_tokens || 0,
      },
    };

    res.json(result);
  } catch (error) {
    console.error('Grok API Error:', error);
    res.status(500).json({ 
      error: 'Failed to get Grok response',
      message: error.message 
    });
  }
});

// Anthropic chat endpoint
app.post('/api/anthropic', async (req, res) => {
  try {
    const { messages, options = {} } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ 
        error: 'Invalid request: messages array is required' 
      });
    }

    // Note: Anthropic requires a different SDK
    // For now, return an error suggesting OpenAI or Grok
    res.status(501).json({ 
      error: 'Anthropic not yet implemented',
      message: 'Please use /api/chat or /api/grok endpoints'
    });
  } catch (error) {
    console.error('Anthropic API Error:', error);
    res.status(500).json({ 
      error: 'Failed to get Anthropic response',
      message: error.message 
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server Error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: err.message 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Budgetlum AI Backend running on port ${PORT}`);
  console.log(`📡 Health check: http://localhost:${PORT}/health`);
});

