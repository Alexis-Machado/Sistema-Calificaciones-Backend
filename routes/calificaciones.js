const { Router } = require('express');
const ServiceProvider = require('../providers/ServiceProvider');

/**
 * Rutas REST para el módulo de calificaciones
 * Define los endpoints CRUD para gestionar calificaciones estudiantiles
 */
const router = Router();
const serviceProvider = new ServiceProvider();
const calificacionesController = serviceProvider.get('CalificacionesController');

// Rutas CRUD para calificaciones
router.post('/', (req, res) => calificacionesController.create(req, res));        // Crear calificación
router.get('/', (req, res) => calificacionesController.getAll(req, res));        // Obtener todas
router.get('/:id', (req, res) => calificacionesController.getById(req, res));    // Obtener por ID
router.put('/:id', (req, res) => calificacionesController.update(req, res));     // Actualizar
router.delete('/:id', (req, res) => calificacionesController.delete(req, res));  // Eliminar

module.exports = router;