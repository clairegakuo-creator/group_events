import pool from '../Db/db.js';

// Create an event
export const createEvent = async (eventData) => {
    const {
        organiserId,
        title,
        description,
        date,
        venue,
        capacity
    } = eventData;

    const query = `
        INSERT INTO events (
            organiser_id,
            title,
            description,
            event_date,
            venue,
            capacity
        )
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
    `;

    const result = await pool.query(query, [
        organiserId,
        title,
        description,
        date,
        venue,
        capacity
    ]);

    return result.rows[0];
};

// Get all events
export const getAllEvents = async () => {
    const query = `
        SELECT * FROM events
        ORDER BY event_date ASC
    `;

    const result = await pool.query(query);
    return result.rows;
};

// Get upcoming events
export const getUpcomingEvents = async () => {
    const query = `
        SELECT * FROM events
        WHERE event_date >= CURRENT_TIMESTAMP
        ORDER BY event_date ASC
    `;

    const result = await pool.query(query);
    return result.rows;
};

// Find event by ID
export const findEventById = async (eventId) => {
    const query = `
        SELECT * FROM events
        WHERE id = $1
    `;

    const result = await pool.query(query, [eventId]);
    return result.rows[0];
};

// Update an event
export const updateEvent = async (eventId, organiserId, eventData) => {
    const {
        title,
        description,
        date,
        venue,
        capacity
    } = eventData;

    const query = `
        UPDATE events
        SET title = $1,
            description = $2,
            event_date = $3,
            venue = $4,
            capacity = $5
        WHERE id = $6 AND organiser_id = $7
        RETURNING *
    `;

    const result = await pool.query(query, [
        title,
        description,
        date,
        venue,
        capacity,
        eventId,
        organiserId
    ]);

    return result.rows[0];
};

// Delete an event
export const deleteEvent = async (eventId, organiserId) => {
    const query = `
        DELETE FROM events
        WHERE id = $1 AND organiser_id = $2
        RETURNING *
    `;

    const result = await pool.query(query, [
        eventId,
        organiserId
    ]);

    return result.rows[0];
};