/**
 * Punto de entrada principal del servidor
 * Implementa arquitectura MVC Hexagonal con Express.js
 */
const { getConnection } = require('./db/Conexion-mongo');
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Middlewares - Configuración de Express
app.use(cors()); // Habilita CORS para requests cross-origin
app.use(express.json()); // Parser para JSON en requests

// Conexión a la base de datos MongoDB
getConnection();

// Rutas - Registro de endpoints de la API
app.use('/calificaciones', require('./routes/calificaciones'));

// Manejo de errores global - Middleware de última instancia
app.use((err, req, res, next) => {
    console.error('Error global:', err.message);
    res.status(500).json({ error: 'Error interno del servidor' });
});

// Ruta por defecto - Endpoint de información de la API
app.get('/', (req, res) => {
    res.json({ message: 'API Sistema de Calificaciones' });
});

// Inicialización del servidor
app.listen(port, () => {
    console.log(`Servidor Ejecutándose en el Puerto ${port}`);
});

// Exportación para testing
module.exports = app;