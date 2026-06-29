const pool = require('./database');
require('dotenv').config();

const sampleTickets = [
  {
    customer_name: 'Alice Johnson',
    customer_email: 'alice@example.com',
    subject: 'Cannot login to my account',
    description: 'I have been trying to login for the past hour but keep getting an error saying "Invalid credentials". I have reset my password twice and still cannot get in. This is very frustrating as I need to access my data urgently.',
    priority: 'high',
    category: 'account',
    sentiment: 'negative',
    confidence_score: 0.92,
    ai_summary: 'User is unable to login after multiple password resets, needs urgent access.',
    tags: ['login-issue', 'password-reset', 'urgent'],
    suggested_response: 'Hi Alice, we apologize for the inconvenience. Our team will investigate your account access issue immediately. Please check your email for a secure link to restore access within the next 30 minutes.',
    assigned_team: 'account-management',
    status: 'open',
  },
  {
    customer_name: 'Bob Martinez',
    customer_email: 'bob@techcorp.com',
    subject: 'Payment failed but money was deducted',
    description: 'I tried to upgrade my plan today and the payment went through on my bank statement, but the system shows my plan was not upgraded. I was charged $99 but I am still on the free tier. Please help!',
    priority: 'critical',
    category: 'billing',
    sentiment: 'very_negative',
    confidence_score: 0.97,
    ai_summary: 'Customer was charged $99 for plan upgrade but account was not upgraded.',
    tags: ['payment-failed', 'billing-error', 'refund', 'critical'],
    suggested_response: 'Hi Bob, we sincerely apologize for this billing error. We have escalated this to our billing team and will ensure you are either upgraded immediately or fully refunded within 24 hours.',
    assigned_team: 'billing-team',
    status: 'in_progress',
  },
  {
    customer_name: 'Carol Smith',
    customer_email: 'carol@gmail.com',
    subject: 'How do I export my data?',
    description: 'I would like to export all my data from the platform. Could you please guide me through the process? I looked in the settings but could not find the export option.',
    priority: 'low',
    category: 'general',
    sentiment: 'neutral',
    confidence_score: 0.88,
    ai_summary: 'User is asking for guidance on how to export their account data.',
    tags: ['data-export', 'how-to', 'settings'],
    suggested_response: 'Hi Carol! To export your data, go to Settings > Privacy > Export Data. You will receive an email with a download link within a few minutes. Let us know if you need any help!',
    assigned_team: 'general-support',
    status: 'resolved',
  },
];

async function seed() {
  try {
    for (const ticket of sampleTickets) {
      await pool.query(
        `INSERT INTO tickets (customer_name, customer_email, subject, description, priority, category, sentiment, confidence_score, ai_summary, tags, suggested_response, assigned_team, status)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)`,
        [ticket.customer_name, ticket.customer_email, ticket.subject, ticket.description,
         ticket.priority, ticket.category, ticket.sentiment, ticket.confidence_score,
         ticket.ai_summary, ticket.tags, ticket.suggested_response, ticket.assigned_team, ticket.status]
      );
    }
    console.log(`✅ Seeded ${sampleTickets.length} sample tickets`);
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
}

seed();
