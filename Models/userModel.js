
import pool from '../Db/db.js';

// Create a new user
import pool from "../config/db.js";

export const createUser = async (full_name, email, password, role) => {
    const result = await pool.query(
        `INSERT INTO users (full_name, email, password, role)
         VALUES ($1, $2, $3, $4)
         RETURNING id, full_name, email, role`,
        [full_name, email, password, role]
    );

    return result.rows[0];
};

// Find user by email
export const findUserByEmail = async (email) => {
    const result = await pool.query(
        `SELECT * FROM users WHERE email = $1`,
        [email]
    );

    return result.rows[0];
};

// Find user by ID
export const findUserById = async (userId) => {
    const query = `
        SELECT userid, username, fullname, email, role
        FROM users
        WHERE userid = $1
    `;

    const result = await pool.query(query, [userId]);

    return result.rows[0];
};

// Update user details
export const updateUser = async (userId, username, fullname, email) => {
    const query = `
        UPDATE users
        SET username = $1,
            fullname = $2,
            email = $3
        WHERE userid = $4
        RETURNING userid, username, fullname, email, role
    `;

    const result = await pool.query(query, [
        username,
        fullname,
        email,
        userId
    ]);

    return result.rows[0];
};
};
