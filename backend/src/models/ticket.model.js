const pool = require('../config/database');

class TicketModel {
  async create(data) {
    const {
      customer_name, customer_email, subject, description,
      priority, category, sentiment, confidence_score,
      ai_summary, tags, suggested_response, assigned_team,
    } = data;

    const result = await pool.query(
      `INSERT INTO tickets
        (customer_name, customer_email, subject, description,
         priority, category, sentiment, confidence_score,
         ai_summary, tags, suggested_response, assigned_team)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
       RETURNING *`,
      [customer_name, customer_email, subject, description,
       priority, category, sentiment, confidence_score,
       ai_summary, tags, suggested_response, assigned_team]
    );
    return result.rows[0];
  }

  async findAll({ status, priority, category, sentiment, search, page = 1, limit = 20, sortBy = 'created_at', sortOrder = 'DESC' }) {
    const offset = (page - 1) * limit;
    const conditions = [];
    const values = [];
    let idx = 1;

    if (status) { conditions.push(`status = $${idx++}`); values.push(status); }
    if (priority) { conditions.push(`priority = $${idx++}`); values.push(priority); }
    if (category) { conditions.push(`category = $${idx++}`); values.push(category); }
    if (sentiment) { conditions.push(`sentiment = $${idx++}`); values.push(sentiment); }
    if (search) {
      conditions.push(`(subject ILIKE $${idx} OR customer_name ILIKE $${idx} OR customer_email ILIKE $${idx} OR description ILIKE $${idx})`);
      values.push(`%${search}%`);
      idx++;
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

    const allowedSortCols = ['created_at', 'priority', 'status', 'sentiment', 'ticket_number'];
    const col = allowedSortCols.includes(sortBy) ? sortBy : 'created_at';
    const order = sortOrder.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    // Priority sort uses CASE
    const orderClause = col === 'priority'
      ? `CASE priority WHEN 'critical' THEN 4 WHEN 'high' THEN 3 WHEN 'medium' THEN 2 WHEN 'low' THEN 1 END ${order}`
      : `${col} ${order}`;

    const dataResult = await pool.query(
      `SELECT * FROM tickets ${where} ORDER BY ${orderClause} LIMIT $${idx} OFFSET $${idx + 1}`,
      [...values, limit, offset]
    );

    const countResult = await pool.query(
      `SELECT COUNT(*) FROM tickets ${where}`, values
    );

    return {
      tickets: dataResult.rows,
      total: parseInt(countResult.rows[0].count),
      page,
      totalPages: Math.ceil(parseInt(countResult.rows[0].count) / limit),
    };
  }

  async findById(id) {
    const result = await pool.query('SELECT * FROM tickets WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  async updateStatus(id, status) {
    const resolved_at = status === 'resolved' ? 'NOW()' : 'NULL';
    const result = await pool.query(
      `UPDATE tickets SET status = $1, resolved_at = ${resolved_at} WHERE id = $2 RETURNING *`,
      [status, id]
    );
    return result.rows[0] || null;
  }

  async getStats() {
    const stats = await pool.query(`
      SELECT
        COUNT(*) AS total,
        COUNT(*) FILTER (WHERE status = 'open') AS open,
        COUNT(*) FILTER (WHERE status = 'in_progress') AS in_progress,
        COUNT(*) FILTER (WHERE status = 'resolved') AS resolved,
        COUNT(*) FILTER (WHERE status = 'closed') AS closed,
        COUNT(*) FILTER (WHERE priority = 'critical') AS critical,
        COUNT(*) FILTER (WHERE priority = 'high') AS high,
        COUNT(*) FILTER (WHERE priority = 'medium') AS medium,
        COUNT(*) FILTER (WHERE priority = 'low') AS low,
        COUNT(*) FILTER (WHERE sentiment = 'positive') AS positive,
        COUNT(*) FILTER (WHERE sentiment = 'neutral') AS neutral,
        COUNT(*) FILTER (WHERE sentiment = 'negative') AS negative,
        COUNT(*) FILTER (WHERE sentiment = 'very_negative') AS very_negative
      FROM tickets
    `);

    const categories = await pool.query(`
      SELECT category, COUNT(*) AS count
      FROM tickets GROUP BY category ORDER BY count DESC
    `);

    const recent = await pool.query(`
      SELECT * FROM tickets ORDER BY created_at DESC LIMIT 5
    `);

    return {
      overview: stats.rows[0],
      categories: categories.rows,
      recentTickets: recent.rows,
    };
  }

  async delete(id) {
    const result = await pool.query('DELETE FROM tickets WHERE id = $1 RETURNING id', [id]);
    return result.rows[0] || null;
  }
}

module.exports = new TicketModel();
