const { validationResult } = require('express-validator');
const ticketModel = require('../models/ticket.model');
const { classifyTicket } = require('../services/openai.service');
const { sendWebhook } = require('../services/webhook.service');

// POST /api/tickets - Submit a new ticket (public)
async function createTicket(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ success: false, errors: errors.array() });
  }

  const { customer_name, customer_email, subject, description } = req.body;

  try {
    // AI Classification
    let classification;
    try {
      classification = await classifyTicket(subject, description, customer_name);
    } catch (aiErr) {
      console.error('OpenAI classification failed, using defaults:', aiErr.message);
      classification = {
        priority: 'medium', category: 'general', sentiment: 'neutral',
        confidence_score: 0, ai_summary: description.slice(0, 100),
        tags: [], suggested_response: '', assigned_team: 'general-support',
      };
    }

    const ticket = await ticketModel.create({
      customer_name, customer_email, subject, description, ...classification,
    });

    // Fire-and-forget webhook
    sendWebhook(ticket);

    res.status(201).json({
      success: true,
      message: 'Ticket submitted successfully',
      ticket: {
        id: ticket.id,
        ticket_number: ticket.ticket_number,
        subject: ticket.subject,
        priority: ticket.priority,
        category: ticket.category,
        status: ticket.status,
        created_at: ticket.created_at,
      },
    });
  } catch (err) {
    console.error('createTicket error:', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

// GET /api/tickets - List tickets with filters (admin)
async function listTickets(req, res) {
  const { status, priority, category, sentiment, search, page, limit, sortBy, sortOrder } = req.query;

  try {
    const result = await ticketModel.findAll({
      status, priority, category, sentiment, search,
      page: parseInt(page) || 1,
      limit: Math.min(parseInt(limit) || 20, 100),
      sortBy, sortOrder,
    });

    res.json({ success: true, ...result });
  } catch (err) {
    console.error('listTickets error:', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

// GET /api/tickets/:id - Get single ticket (admin)
async function getTicket(req, res) {
  try {
    const ticket = await ticketModel.findById(req.params.id);
    if (!ticket) return res.status(404).json({ success: false, message: 'Ticket not found' });
    res.json({ success: true, ticket });
  } catch (err) {
    console.error('getTicket error:', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

// PATCH /api/tickets/:id/status - Update ticket status (admin)
async function updateStatus(req, res) {
  const { status } = req.body;
  const validStatuses = ['open', 'in_progress', 'resolved', 'closed'];

  if (!validStatuses.includes(status)) {
    return res.status(422).json({ success: false, message: 'Invalid status' });
  }

  try {
    const ticket = await ticketModel.updateStatus(req.params.id, status);
    if (!ticket) return res.status(404).json({ success: false, message: 'Ticket not found' });
    res.json({ success: true, ticket });
  } catch (err) {
    console.error('updateStatus error:', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

// GET /api/tickets/stats - Dashboard stats (admin)
async function getStats(req, res) {
  try {
    const stats = await ticketModel.getStats();
    res.json({ success: true, ...stats });
  } catch (err) {
    console.error('getStats error:', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

// DELETE /api/tickets/:id (admin)
async function deleteTicket(req, res) {
  try {
    const deleted = await ticketModel.delete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: 'Ticket not found' });
    res.json({ success: true, message: 'Ticket deleted' });
  } catch (err) {
    console.error('deleteTicket error:', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

module.exports = { createTicket, listTickets, getTicket, updateStatus, getStats, deleteTicket };
