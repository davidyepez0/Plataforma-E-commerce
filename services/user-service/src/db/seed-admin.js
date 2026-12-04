import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import pool from '../config/db.js';

dotenv.config({ path : '../../../../.env' });

async function seedAdmin() {
    try {
        if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
            throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set in the environment variables');
        }

        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPassword = process.env.ADMIN_PASSWORD;

        const existingAdmin = await pool.query('SELECT email, role FROM users WHERE email = $1 OR role = $2 LIMIT 1', [adminEmail, 'admin']);

        if (existingAdmin.rows.length > 0 && existingAdmin.rows[0].role === 'admin') {
            console.log('Admin user already exists');
        } else if (existingAdmin.rows.length > 0 && existingAdmin.rows[0].email === adminEmail) {
            console.log('User with email already exists');
        } else {
            const hashedPassword = await bcrypt.hash(adminPassword, 10);
            await pool.query(
                'INSERT INTO users (email, contrasena, nombre, role) VALUES ($1, $2, $3, $4)',
                [adminEmail, hashedPassword, 'Admin', 'admin']
            );
            console.log('Admin user seeded successfully');
        }
    } catch (error) {
        throw new Error('Error seeding admin user: ' + error.message);
    }
}

export default seedAdmin;