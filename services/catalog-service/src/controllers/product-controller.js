import dotenv from 'dotenv';
import pool from '../config/db.js';

dotenv.config({ path : '../../../../.env' });

async function createProduct(req, res) {
    try {
        const { name, description, price, stock, categoryId  } = req.body;
        if (!name || typeof price == 'undefined' || typeof categoryId == 'undefined' || name.trim() === '' || typeof stock == 'undefined') {
            return res.status(400).json({ success: false, message: 'All fields are required'});
        }

        if (typeof name != 'string' || typeof price != 'number' || typeof stock != 'undefined' && typeof stock != 'number' || typeof categoryId != 'number' || typeof description != 'undefined' && typeof description != 'string' || price <= 0 || stock < 0){
            return res.status(400).json({ success: false, message: 'Invalid data' });
        }

        const categoryCheck = await pool.query('SELECT id FROM categories WHERE id = $1 LIMIT 1', [categoryId]);

        if (categoryCheck.rows.length == 0) {
            return res.status(404).json({ success: false, message: 'Non-existent category' });
        }

        const newProduct = await pool.query(
            'INSERT INTO products (nombre, descripcion, precio, stock, category_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [name, description, price, stock, categoryId]
        );

        res.status(201).json({ success: true, message: 'Product created successfully', product: newProduct.rows[0] });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

async function getAllProducts (req, res) {
    try {
        const { page, limit, category } = req.query;

        const pageNumber = page !== undefined && page !== '' ? Number(page) : 1;
        const limitNumber = limit !== undefined && limit !== '' ? Number(limit) : 10;
        const categoryNumber = category !== undefined && category !== '' ? Number(category) : null;
        
        if (!Number.isInteger(pageNumber) || pageNumber < 1 || !Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > 50 || (categoryNumber !== null && (!Number.isInteger(categoryNumber) || categoryNumber < 1))) {
            return res.status(400).json({ success: false, message: 'Invalid data' });
        }

        const offset = (pageNumber - 1) * limitNumber;
        let query = 'SELECT *, COUNT(*) OVER() AS total FROM products';
        const values = [];
        
        if (categoryNumber != null) {
            values.push(categoryNumber);
            query += ` WHERE category_id = $${values.length}`;
            values.push(limitNumber, offset);
            query += ' ORDER BY id ASC LIMIT $2 OFFSET $3';
        } 
        else {
            query += ' ORDER BY id ASC LIMIT $1 OFFSET $2';
            values.push(limitNumber, offset);
        }

        const result = await pool.query(query, values);
    
        res.status(200).json({ success: true, message: 'All products', page: pageNumber, products: result.rows });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

async function getProduct (req, res) {
    try {
        const { id } = req.params;
        const product = await pool.query('SELECT * FROM products WHERE id = $1 LIMIT 1', [id]);

        if (!product.rows[0]) {
            return res.status(404).json({ success: false, message: "Product not found" });
        }

        return res.status(200).json({ success: true, message: 'Product found', product: product.rows[0] });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

async function updateProduct (req, res) {
    try {
        const { id } = req.params;
        const { name, description, price, categoryId } = req.body;

        if ('stock' in req.body) {
            return res.status(400).json({ success: false, message: 'Stock is not modified here; use PATCH /stock'});
        }

        if (!name || typeof price == 'undefined' || typeof categoryId == 'undefined' || name.trim() === '') {
            return res.status(400).json({ success: false, message: 'All fields are required'});
        } 

        if (typeof name != 'string' || typeof price != 'number' || typeof categoryId != 'number' || typeof description != 'undefined' && description != null && typeof description != 'string' || price <= 0){
            return res.status(400).json({ success: false, message: 'Invalid data' });
        }

        const categoryCheck = await pool.query('SELECT id FROM categories WHERE id = $1 LIMIT 1', [categoryId]);

         if (categoryCheck.rows.length == 0) {
            return res.status(404).json({ success: false, message: 'Non-existent category' });
        }

        const updateData = await pool.query('UPDATE products SET nombre = $1, descripcion = $2, precio = $3, category_id = $4 WHERE id = $5 RETURNING *', [name, description, price, categoryId, id]);

        if (!updateData.rows[0]) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }

        return res.status(200).json({ success: true, message: 'Updated information', product: updateData.rows[0] });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

async function deleteProduct (req, res) {
    try {
        const { id } = req.params;
        const deleteData = await pool.query('DELETE FROM products WHERE id = $1 RETURNING *', [id]);

        if (!deleteData.rows[0]){
            return res.status(404).json({ success: false, message: 'Product not found' });
        }

        return res.status(200).json({ success: true, message: 'Product removed', product: deleteData.rows[0] });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

async function updateProductStock (req, res) {
    try {
        const { id } = req.params;
        const { stock } = req.body;

        if (typeof stock == 'undefined') {
            return res.status(400).json({ success: false, message: 'Stock field is required'});
        }

        if (typeof stock != 'number' || stock < 0){
            return res.status(400).json({ success: false, message: 'Invalid data' });
        }

        const updateStock = await pool.query('UPDATE products SET stock = $1 WHERE id = $2 RETURNING *', [stock, id]);

        if (!updateStock.rows[0]){
            return res.status(404).json({ success: false, message: 'Product not found' });
        }

        return res.status(200).json({ success: true, message: 'Stock updated', product: updateStock.rows[0] });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

export { createProduct, getAllProducts, getProduct, updateProduct, deleteProduct, updateProductStock };