import dotenv from 'dotenv';
import pool from '../config/db.js';

dotenv.config({ path : '../../../../.env' });

async function getAllCategories (req, res) {
    try {
        const categories = await pool.query('SELECT * FROM categories');
        res.status(200).json({ success: true, message: 'All categories', categories: categories.rows });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

async function createCategory (req, res) {
    try {
        const { name } = req.body;
        if (!name || name.trim() === '') {
            return res.status(400).json({ success: false, message: 'All fields are required'});
        }

        if (typeof name != 'string'){
            return res.status(400).json({ success: false, message: 'Invalid data' });
        }

        const categoryNameCheck = await pool.query('SELECT nombre FROM categories WHERE LOWER(nombre) = $1 LIMIT 1', [name.toLowerCase()]);

        if (categoryNameCheck.rows.length > 0) {
            return res.status(409).json({ success: false, message: 'Category already exists' });
        }

        const newCategory = await pool.query(
            'INSERT INTO categories (nombre) VALUES ($1) RETURNING *',
            [name]
        );

        res.status(201).json({ success: true, message: 'Category created successfully', category: newCategory.rows[0] });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

export { getAllCategories, createCategory };