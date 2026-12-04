const express = require('express');
const { Pool } = require('pg');

const { Pool } = pg;
const app = express();
const PORT = process.env.PORT || 3000;

// Conexión a PostgreSQL usando la variable inyectada por Docker Compose
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Ruta principal
app.get('/', async (req, res) => {
  try {
    // Consulta sencilla para verificar que hay conexión real con el contenedor 'db'
    const result = await pool.query('SELECT NOW() AS hora_servidor');
    
    res.json({
      estado: 'OK',
      mensaje: 'API funcionando detrás de Nginx y conectada a PostgreSQL',
      db_time: result.rows[0].hora_servidor
    });
  } catch (error) {
    console.error('Error conectando a la base de datos:', error);
    res.status(500).json({
      estado: 'ERROR',
      detalle: 'No se pudo conectar con PostgreSQL'
    });
  }
});

// Arrancar el servidor escuchando en todas las interfaces
app.listen(PORT, '0.0.0.0', () => {
  console.log(`API escuchando en el puerto ${PORT}`);
});