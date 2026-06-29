-- Tickets table (run this inside ai_support_tickets database)
CREATE TABLE IF NOT EXISTS tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_number SERIAL,

  customer_name VARCHAR(255) NOT NULL,
  customer_email VARCHAR(255) NOT NULL,

  subject VARCHAR(500) NOT NULL,
  description TEXT NOT NULL,

  priority VARCHAR(20) CHECK (priority IN ('low', 'medium', 'high', 'critical')) DEFAULT 'medium',
  category VARCHAR(50) CHECK (category IN ('billing', 'technical', 'account', 'general', 'refund', 'shipping', 'other')) DEFAULT 'general',
  sentiment VARCHAR(20) CHECK (sentiment IN ('positive', 'neutral', 'negative', 'very_negative')) DEFAULT 'neutral',
  confidence_score DECIMAL(4,3) DEFAULT 0,

  ai_summary TEXT,
  tags TEXT[],
  suggested_response TEXT,

  status VARCHAR(20) CHECK (status IN ('open', 'in_progress', 'resolved', 'closed')) DEFAULT 'open',
  assigned_team VARCHAR(100),

  webhook_sent BOOLEAN DEFAULT FALSE,
  webhook_sent_at TIMESTAMP,

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  resolved_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX IF NOT EXISTS idx_tickets_status ON tickets(status);
CREATE INDEX IF NOT EXISTS idx_tickets_priority ON tickets(priority);
CREATE INDEX IF NOT EXISTS idx_tickets_category ON tickets(category);
CREATE INDEX IF NOT EXISTS idx_tickets_sentiment ON tickets(sentiment);
CREATE INDEX IF NOT EXISTS idx_tickets_created_at ON tickets(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_tickets_customer_email ON tickets(customer_email);

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_tickets_updated_at ON tickets;
CREATE TRIGGER update_tickets_updated_at
  BEFORE UPDATE ON tickets
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
