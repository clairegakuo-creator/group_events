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