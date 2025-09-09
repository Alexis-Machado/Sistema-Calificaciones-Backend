const CalificacionesRepositoryInterface = require('../interfaces/CalificacionesRepositoryInterface');
const Calificaciones = require('../models/Calificaciones');

/**
 * Implementación del repositorio de calificaciones
 * Maneja las operaciones CRUD con MongoDB usando Mongoose
 */
class CalificacionesRepository extends CalificacionesRepositoryInterface {
    /**
     * Crear nueva calificación con timestamps automáticos
     */
    async create(calificacionData) {
        try {
            const calificacion = new Calificaciones({
                ...calificacionData,
                Fecha_Creacion: new Date(),
                Fecha_Actualizacion: new Date()
            });
            return await calificacion.save();
        } catch (error) {
            throw new Error(`Error creating calificacion: ${error.message}`);
        }
    }

    /**
     * Obtener todas las calificaciones
     */
    async findAll() {
        try {
            return await Calificaciones.find();
        } catch (error) {
            throw new Error(`Error fetching calificaciones: ${error.message}`);
        }
    }

    /**
     * Buscar calificación por ID de MongoDB
     */
    async findById(id) {
        try {
            return await Calificaciones.findById(id);
        } catch (error) {
            throw new Error(`Error finding calificacion by id: ${error.message}`);
        }
    }

    /**
     * Buscar calificación por número de registro único
     */
    async findByNumeroRegistro(numeroRegistro) {
        try {
            return await Calificaciones.findOne({ NumerodelRegistro: numeroRegistro });
        } catch (error) {
            throw new Error(`Error finding calificacion by numero registro: ${error.message}`);
        }
    }

    /**
     * Actualizar calificación con timestamp automático
     */
    async update(id, calificacionData) {
        try {
            return await Calificaciones.findByIdAndUpdate(
                id, 
                { ...calificacionData, Fecha_Actualizacion: new Date() }, 
                { new: true } // Retorna el documento actualizado
            );
        } catch (error) {
            throw new Error(`Error updating calificacion: ${error.message}`);
        }
    }

    /**
     * Eliminar calificación por ID
     */
    async delete(id) {
        try {
            return await Calificaciones.findByIdAndDelete(id);
        } catch (error) {
            throw new Error(`Error deleting calificacion: ${error.message}`);
        }
    }
}

module.exports = CalificacionesRepository;