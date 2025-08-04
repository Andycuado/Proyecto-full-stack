const mysql = require('mtsql2/promise');
const dotenv = require('dotenv')
dotenv.config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    databese: process.env.DB_NAME || 'futbol_equipos',
});