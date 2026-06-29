const axios = require('axios');
const pool = require('../config/database');
require('dotenv').config();

async function sendWebhook(ticket) {
  const webhookUrl = process.env.WEBHOOK_URL;
  if (!webhookUrl) return;

  const payload = {
    event: 'ticket.created',
    timestamp: new Date().toISOString(),
    ticket: {
      id: ticket.id,
      ticket_number: ticket.ticket_number,
      customer_name: ticket.customer_name,
      customer_email: ticket.customer_email,
      subject: ticket.subject,
      priority: ticket.priority,
      category: ticket.category,
      sentiment: ticket.sentiment,
      assigned_team: ticket.assigned_team,
      ai_summary: ticket.ai_summary,
      tags: ticket.tags,
    },
  };

  try {
    await axios.post(webhookUrl, payload, {
      headers: {
        'Content-Type': 'application/json',
        'X-Webhook-Secret': process.env.WEBHOOK_SECRET || '',
        'X-Source': 'ai-support-classifier',
      },
      timeout: 5000,
    });

    // Mark webhook as sent
    await pool.query(
      'UPDATE tickets SET webhook_sent = TRUE, webhook_sent_at = NOW() WHERE id = $1',
      [ticket.id]
    );
  } catch (err) {
    console.error('Webhook delivery failed:', err.message);
  }
}

module.exports = { sendWebhook };
