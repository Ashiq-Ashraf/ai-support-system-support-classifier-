const OpenAI = require('openai');
require('dotenv').config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const CLASSIFICATION_PROMPT = `You are an AI support ticket classifier. Analyze the support ticket and return a JSON object with the following fields:

- priority: "low" | "medium" | "high" | "critical"
  - critical: system down, data loss, security breach, payment failure
  - high: major feature broken, significant impact on business
  - medium: partial issue, workaround exists
  - low: minor issue, question, feature request

- category: "billing" | "technical" | "account" | "general" | "refund" | "shipping" | "other"

- sentiment: "positive" | "neutral" | "negative" | "very_negative"
  - very_negative: angry, threatening to leave, demanding refund urgently

- confidence_score: number between 0 and 1 (your confidence in this classification)

- ai_summary: 1-2 sentence summary of the issue

- tags: array of 2-5 relevant keyword tags (e.g., ["login-issue", "password-reset"])

- suggested_response: a professional, empathetic 2-3 sentence response template the support agent can use

- assigned_team: "billing-team" | "tech-support" | "account-management" | "general-support" | "logistics"

Return ONLY valid JSON, no markdown, no explanation.`;

async function classifyTicket(subject, description, customerName) {
  const userMessage = `Customer: ${customerName}
Subject: ${subject}
Description: ${description}`;

  const completion = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
    messages: [
      { role: 'system', content: CLASSIFICATION_PROMPT },
      { role: 'user', content: userMessage },
    ],
    temperature: 0.2,
    max_tokens: 600,
    response_format: { type: 'json_object' },
  });

  const raw = completion.choices[0].message.content;
  const result = JSON.parse(raw);

  // Sanitize and validate
  return {
    priority: ['low', 'medium', 'high', 'critical'].includes(result.priority) ? result.priority : 'medium',
    category: ['billing', 'technical', 'account', 'general', 'refund', 'shipping', 'other'].includes(result.category) ? result.category : 'general',
    sentiment: ['positive', 'neutral', 'negative', 'very_negative'].includes(result.sentiment) ? result.sentiment : 'neutral',
    confidence_score: Math.min(1, Math.max(0, parseFloat(result.confidence_score) || 0.5)),
    ai_summary: result.ai_summary || '',
    tags: Array.isArray(result.tags) ? result.tags.slice(0, 5) : [],
    suggested_response: result.suggested_response || '',
    assigned_team: result.assigned_team || 'general-support',
  };
}

module.exports = { classifyTicket };
