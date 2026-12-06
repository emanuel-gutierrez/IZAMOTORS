const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Servir archivos de softcom2026 (login.html, javascript, styless)
app.use(express.static(path.join(__dirname, '..')));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'login.html'));
});

const dbHost = process.env.DB_HOST || 'localhost';
const useSSL = dbHost !== 'localhost' && dbHost !== '127.0.0.1';

const pool = mysql.createPool({
    host: dbHost,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'TU_CONTRASEÑA_ROOT',
    database: process.env.DB_NAME || 'izamotors_db',
    port: Number(process.env.DB_PORT || 3306),
    waitForConnections: true,
    connectionLimit: 10,
    ...(useSSL ? { ssl: { rejectUnauthorized: false } } : {})
});

// Probar conexión
app.get('/api/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');
        res.json({ ok: true, db: process.env.DB_NAME || 'izamotors_db' });
    } catch (err) {
        res.status(500).json({ ok: false, error: err.message });
    }
});

// Consultar disponibilidad de artículos entre sedes/tiendas
app.get('/api/disponibilidad', async (req, res) => {
    try {
        const filtro = (req.query.q || '').trim();
        const [rows] = await pool.query(
            'CALL sp_ConsultarDisponibilidadEntreTiendas(?)',
            [filtro]
        );
        res.json(rows[0] || []);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Listar artículos con stock por sede
app.get('/api/articulos', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT
                a.id_articulo,
                a.codigo_articulo AS codigo,
                a.codigo_barras,
                a.descripcion,
                a.unidad_medida AS und,
                a.modelo_aplicacion AS modelo,
                a.precio_venta_1 AS p1,
                a.precio_venta_2 AS p2,
                alm.codigo_almacen,
                s.stock_actual,
                s.ubicacion_pasillo AS ubic
            FROM articulos a
            LEFT JOIN stock_sede s ON a.id_articulo = s.id_articulo
            LEFT JOIN almacenes_sedes alm ON s.id_almacen = alm.id_almacen
            WHERE a.activo = 1
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Listar y guardar clientes
app.get('/api/clientes', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM clientes ORDER BY id_cliente DESC');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/clientes', async (req, res) => {
    try {
        const { numero_documento, tipo_persona, razon_social, direccion, zona_venta } = req.body;
        await pool.query(
            `INSERT INTO clientes (numero_documento, tipo_persona, razon_social, direccion, zona_venta)
             VALUES (?, ?, ?, ?, ?)`,
            [numero_documento, tipo_persona || 'JURIDICA', razon_social, direccion || '', zona_venta || 'LIMA CENTRO - LA VICTORIA']
        );
        res.status(201).json({ ok: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const PORT = process.env.PORT || 3000;
if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Servidor IZAMOTORS corriendo en http://localhost:${PORT}`);
    });
}

module.exports = app;