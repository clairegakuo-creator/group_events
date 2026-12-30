import pool from '../Db/db.js';

// Create a payment
export const createPayment = async (paymentData) => {
    const {
        bookingId,
        amount,
        mpesaReceipt,
        status
    } = paymentData;

    const query = `
        INSERT INTO payments (
            booking_id,
            amount,
            mpesa_receipt,
            status
        )
        VALUES ($1, $2, $3, $4)
        RETURNING *
    `;

    const result = await pool.query(query, [
        bookingId,
        amount,
        mpesaReceipt,
        status || 'pending'
    ]);

    return result.rows[0];
};

// Find payment by ID
export const findPaymentById = async (paymentId) => {
    const query = `
        SELECT * FROM payments
        WHERE id = $1
    `;

    const result = await pool.query(query, [paymentId]);
    return result.rows[0];
};

// Find payment by booking ID
export const findPaymentByBooking = async (bookingId) => {
    const query = `
        SELECT * FROM payments
        WHERE booking_id = $1
    `;

    const result = await pool.query(query, [bookingId]);
    return result.rows;
};

// Update payment status
export const updatePaymentStatus = async (paymentId, status, mpesaReceipt) => {
    const query = `
        UPDATE payments
        SET status = $1,
            mpesa_receipt = $2
        WHERE id = $3
        RETURNING *
    `;

    const result = await pool.query(query, [
        status,
        mpesaReceipt,
        paymentId
    ]);

    return result.rows[0];
};

export default {
    createPayment,
    findPaymentById,
    findPaymentByBooking,
    updatePaymentStatus
};