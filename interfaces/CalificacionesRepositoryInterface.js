/**
 * Interfaz que define los métodos que debe implementar el repositorio de calificaciones
 * Garantiza el contrato para las operaciones CRUD
 */
class CalificacionesRepositoryInterface {
    /**
     * Crear nueva calificación
     */
    async create(calificacionData) {
        throw new Error('Method create must be implemented');
    }

    /**
     * Obtener todas las calificaciones
     */
    async findAll() {
        throw new Error('Method findAll must be implemented');
    }

    /**
     * Buscar calificación por ID
     */
    async findById(id) {
        throw new Error('Method findById must be implemented');
    }

    /**
     * Buscar calificación por número de registro
     */
    async findByNumeroRegistro(numeroRegistro) {
        throw new Error('Method findByNumeroRegistro must be implemented');
    }

    /**
     * Actualizar calificación existente
     */
    async update(id, calificacionData) {
        throw new Error('Method update must be implemented');
    }

    /**
     * Eliminar calificación
     */
    async delete(id) {
        throw new Error('Method delete must be implemented');
    }
}

module.exports = CalificacionesRepositoryInterface;