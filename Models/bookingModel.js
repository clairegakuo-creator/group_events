import pool from '../Db/db.js';

// Create a booking
export const createBooking = async (bookingData) => {
    const {
        userId,
        eventId,
        ticketTypeId,
        quantity,
        status
    } = bookingData;

    const query = `
        INSERT INTO bookings (
            user_id,
            event_id,
            ticket_type_id,
            quantity,
            status
        )
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
    `;

    const result = await pool.query(query, [
        userId,
        eventId,
        ticketTypeId,
        quantity,
        status || 'pending'
    ]);

    return result.rows[0];
};

// Find booking by ID
export const findBookingById = async (bookingId) => {
    const query = `
        SELECT * FROM bookings
        WHERE id = $1
    `;

    const result = await pool.query(query, [bookingId]);
    return result.rows[0];
};

// Get bookings belonging to a user
export const getBookingsByUser = async (userId) => {
    const query = `
        SELECT * FROM bookings
        WHERE user_id = $1
        ORDER BY id DESC
    `;

    const result = await pool.query(query, [userId]);
    return result.rows;
};

// Update booking status
export const updateBookingStatus = async (bookingId, status) => {
    const query = `
        UPDATE bookings
        SET status = $1
        WHERE id = $2
        RETURNING *
    `;

    const result = await pool.query(query, [
        status,
        bookingId
    ]);

    return result.rows[0];
};

// Cancel a booking
export const cancelBooking = async (bookingId) => {
    const query = `
        UPDATE bookings
        SET status = 'cancelled'
        WHERE id = $1
        RETURNING *
    `;

    const result = await pool.query(query, [bookingId]);
    return result.rows[0];
};