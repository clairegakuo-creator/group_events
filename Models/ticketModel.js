import pool from '../Db/db.js';

// Create a ticket
export const createTicket = async (ticketData) => {
    const {
        bookingId,
        userId,
        ticketCode,
        status
    } = ticketData;

    const query = `
        INSERT INTO tickets (
            booking_id,
            user_id,
            ticket_code,
            status
        )
        VALUES ($1, $2, $3, $4)
        RETURNING *
    `;

    const result = await pool.query(query, [
        bookingId,
        userId,
        ticketCode,
        status || 'valid'
    ]);

    return result.rows[0];
};

// Find ticket by ID
export const findTicketById = async (ticketId) => {
    const query = `
        SELECT * FROM tickets
        WHERE id = $1
    `;

    const result = await pool.query(query, [ticketId]);
    return result.rows[0];
};

// Find ticket by unique code
export const findTicketByCode = async (ticketCode) => {
    const query = `
        SELECT * FROM tickets
        WHERE ticket_code = $1
    `;

    const result = await pool.query(query, [ticketCode]);
    return result.rows[0];
};

// Get tickets belonging to a user
export const getTicketsByUser = async (userId) => {
    const query = `
        SELECT * FROM tickets
        WHERE user_id = $1
        ORDER BY id DESC
    `;

    const result = await pool.query(query, [userId]);
    return result.rows;
};

// Check in a ticket and record the check-in
export const checkInTicket = async (ticketCode, checkedInBy) => {
    const result = await pool.query(`
        WITH updated_ticket AS (
            UPDATE tickets
            SET status = 'used'
            WHERE ticket_code = $1
              AND status = 'valid'
            RETURNING id
        )
        INSERT INTO check_ins (ticket_id, checked_in_by, checked_in_at)
        SELECT id, $2, CURRENT_TIMESTAMP
        FROM updated_ticket
        RETURNING *
    `, [ticketCode, checkedInBy]);

    return result.rows[0];
};

export default {
    createTicket,
    findTicketById,
    findTicketByCode,
    getTicketsByUser,
    checkInTicket
};