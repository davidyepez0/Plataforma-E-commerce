import pg from 'pg';
const { Pool } = pg;

const pool = new Pool({
    connectionString: process.env.CATALOG_DATABASE_URL
});

export default pool;