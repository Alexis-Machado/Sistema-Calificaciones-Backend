/**
 * Controlador para gestionar las operaciones CRUD de Calificaciones
 */
class CalificacionesController {
    constructor(calificacionesService) {
        this.calificacionesService = calificacionesService;
    }

    /**
     * Crear nueva calificación
     */
    async create(req, res) {
        try {
            console.log('Objeto Recibido.', req.body);
            const calificacion = await this.calificacionesService.createCalificacion(req.body);
            res.status(201).json(calificacion);
        } catch (error) {
            console.error('Error en Create:', error.message);
            res.status(400).json({ error: error.message });
        }
    }

    /**
     * Obtener todas las calificaciones
     */
    async getAll(req, res) {
        try {
            const calificaciones = await this.calificacionesService.getAllCalificaciones();
            res.json(calificaciones);
        } catch (error) {
            console.error('Error en GetAll:', error.message);
            res.status(500).json({ error: 'Ocurrió un Error.' });
        }
    }

    /**
     * Obtener calificación por ID
     */
    async getById(req, res) {
        try {
            const calificacion = await this.calificacionesService.getCalificacionById(req.params.id);
            res.json(calificacion);
        } catch (error) {
            console.error('Error en GetById:', error.message);
            res.status(404).json({ error: error.message });
        }
    }

    /**
     * Actualizar calificación existente
     */
    async update(req, res) {
        try {
            const calificacion = await this.calificacionesService.updateCalificacion(req.params.id, req.body);
            res.json(calificacion);
        } catch (error) {
            console.error('Error en Update:', error.message);
            res.status(400).json({ error: error.message });
        }
    }

    /**
     * Eliminar calificación
     */
    async delete(req, res) {
        try {
            const calificacion = await this.calificacionesService.deleteCalificacion(req.params.id);
            res.json({ 
                message: `El Sistema de la Calificación del Estudiante "${calificacion.Nombre}" fue Eliminada Exitosamente.` 
            });
        } catch (error) {
            console.error('Error en Delete:', error.message);
            res.status(404).json({ error: error.message });
        }
    }
}

module.exports = CalificacionesController;