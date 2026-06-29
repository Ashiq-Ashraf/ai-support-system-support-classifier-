-- AI Support Ticket Classifier Schema
-- Run this file against your PostgreSQL database

CREATE DATABASE ai_support_tickets;

\c ai_support_tickets;

-- Tickets table
CREATE TABLE IF NOT EXISTS tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_number SERIAL,

  -- Customer info
  customer_name VARCHAR(255) NOT NULL,
  customer_email VARCHAR(255) NOT NULL,

  -- Ticket content
  subject VARCHAR(500) NOT NULL,
  description TEXT NOT NULL,

  -- AI Classification
  priority VARCHAR(20) CHECK (priority IN ('low', 'medium', 'high', 'critical')) DEFAULT 'medium',
  category VARCHAR(50) CHECK (category IN ('billing', 'technical', 'account', 'general', 'refund', 'shipping', 'other')) DEFAULT 'general',
  sentiment VARCHAR(20) CHECK (sentiment IN ('positive', 'neutral', 'negative', 'very_negative')) DEFAULT 'neutral',
  confidence_score DECIMAL(4,3) DEFAULT 0,

  -- AI summary and tags
  ai_summary TEXT,
  tags TEXT[], -- array of tags
  suggested_response TEXT,

  -- Status tracking
  status VARCHAR(20) CHECK (status IN ('open', 'in_progress', 'resolved', 'closed')) DEFAULT 'open',
  assigned_team VARCHAR(100),

  -- Webhook
  webhook_sent BOOLEAN DEFAULT FALSE,
  webhook_sent_at TIMESTAMP,

  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  resolved_at TIMESTAMP WITH TIME ZONE
);

-- Index for faster queries
CREATE INDEX idx_tickets_status ON tickets(status);
CREATE INDEX idx_tickets_priority ON tickets(priority);
CREATE INDEX idx_tickets_category ON tickets(category);
CREATE INDEX idx_tickets_sentiment ON tickets(sentiment);
CREATE INDEX idx_tickets_created_at ON tickets(created_at DESC);
CREATE INDEX idx_tickets_customer_email ON tickets(customer_email);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_tickets_updated_at
  BEFORE UPDATE ON tickets
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Analytics view
CREATE VIEW ticket_stats AS
SELECT
  COUNT(*) AS total_tickets,
  COUNT(*) FILTER (WHERE status = 'open') AS open_tickets,
  COUNT(*) FILTER (WHERE status = 'in_progress') AS in_progress_tickets,
  COUNT(*) FILTER (WHERE status = 'resolved') AS resolved_tickets,
  COUNT(*) FILTER (WHERE priority = 'critical') AS critical_tickets,
  COUNT(*) FILTER (WHERE priority = 'high') AS high_priority_tickets,
  COUNT(*) FILTER (WHERE sentiment = 'negative') AS negative_sentiment,
  COUNT(*) FILTER (WHERE sentiment = 'very_negative') AS very_negative_sentiment,
  AVG(confidence_score) AS avg_confidence
FROM tickets;

-- Category breakdown view
CREATE VIEW category_breakdown AS
SELECT
  category,
  COUNT(*) AS count,
  ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER (), 2) AS percentage
FROM tickets
GROUP BY category
ORDER BY count DESC;
