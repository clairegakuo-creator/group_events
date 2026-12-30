import pool from '../Db/db.js';

// Create a ticket type
export const createTicketType = async (eventId, ticketData) => {
    const { name, price, quantity } = ticketData;

    const query = `
        INSERT INTO ticket_types (event_id, name, price, quantity)
        VALUES ($1, $2, $3, $4)
        RETURNING *
    `;

    const result = await pool.query(query, [
        eventId,
        name,
        price,
        quantity
    ]);

    return result.rows[0];
};

// Get all ticket types for an event
export const getTicketTypesByEvent = async (eventId) => {
    const query = `
        SELECT * FROM ticket_types
        WHERE event_id = $1
        ORDER BY price ASC
    `;

    const result = await pool.query(query, [eventId]);
    return result.rows;
};

// Find ticket type by ID
export const findTicketTypeById = async (ticketTypeId) => {
    const query = `
        SELECT * FROM ticket_types
        WHERE id = $1
    `;

    const result = await pool.query(query, [ticketTypeId]);
    return result.rows[0];
};

// Update ticket type
export const updateTicketType = async (ticketTypeId, ticketData) => {
    const { name, price, quantity } = ticketData;

    const query = `
        UPDATE ticket_types
        SET name = $1,
            price = $2,
            quantity = $3
        WHERE id = $4
        RETURNING *
    `;

    const result = await pool.query(query, [
        name,
        price,
        quantity,
        ticketTypeId
    ]);

    return result.rows[0];
};

// Delete ticket type
export const deleteTicketType = async (ticketTypeId) => {
    const query = `
        DELETE FROM ticket_types
        WHERE id = $1
        RETURNING *
    `;

    const result = await pool.query(query, [ticketTypeId]);
    return result.rows[0];
};