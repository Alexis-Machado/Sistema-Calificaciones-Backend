/**
 * Servicio de lógica de negocio para calificaciones estudiantiles
 * Maneja validaciones, reglas de negocio y operaciones CRUD
 */
class CalificacionesService {
    constructor(calificacionesRepository) {
        this.calificacionesRepository = calificacionesRepository;
    }

    /**
     * Crear nueva calificación con validaciones de negocio
     */
    async createCalificacion(calificacionData) {
        // Validaciones de negocio
        this.validateCalificacionData(calificacionData);
        
        // Verificar si ya existe el número de registro
        const existingCalificacion = await this.calificacionesRepository.findByNumeroRegistro(
            calificacionData.NumerodelRegistro
        );
        
        if (existingCalificacion) {
            throw new Error('Ya existe un Sistema de Calificación asociado a ese Número de Registro');
        }

        // Validar rango de calificación
        if (calificacionData.Calificacion > 5.0) {
            throw new Error('La Calificación está fuera del rango válido, debe ser <= 5.0');
        }

        // Determinar estado automáticamente si no se proporciona
        if (!calificacionData.Estado) {
            calificacionData.Estado = this.determineEstado(calificacionData.Calificacion);
        }

        return await this.calificacionesRepository.create(calificacionData);
    }

    /**
     * Obtener todas las calificaciones
     */
    async getAllCalificaciones() {
        return await this.calificacionesRepository.findAll();
    }

    /**
     * Obtener calificación por ID con validación de existencia
     */
    async getCalificacionById(id) {
        const calificacion = await this.calificacionesRepository.findById(id);
        if (!calificacion) {
            throw new Error('El Sistema de Calificación del Estudiante no fue encontrado');
        }
        return calificacion;
    }

    /**
     * Actualizar calificación con validaciones
     */
    async updateCalificacion(id, calificacionData) {
        // Validaciones de negocio
        this.validateCalificacionData(calificacionData);
        
        // Validar rango de calificación
        if (calificacionData.Calificacion > 5.0) {
            throw new Error('La Calificación está fuera del rango válido, debe ser <= 5.0');
        }

        const updatedCalificacion = await this.calificacionesRepository.update(id, calificacionData);
        if (!updatedCalificacion) {
            throw new Error('El Sistema de Calificación del Estudiante no fue encontrado');
        }
        return updatedCalificacion;
    }

    /**
     * Eliminar calificación por ID
     */
    async deleteCalificacion(id) {
        const calificacion = await this.calificacionesRepository.delete(id);
        if (!calificacion) {
            throw new Error('El Sistema de Calificación del Estudiante no fue encontrado');
        }
        return calificacion;
    }

    /**
     * Validar campos requeridos de la calificación
     */
    validateCalificacionData(data) {
        const requiredFields = [
            'NumerodelRegistro', 'Nombre', 'Edad', 'Calificacion',
            'Asignatura', 'FechaCalificacion', 'Profesor', 'NombreAcudiente',
            'NumeroContacto', 'Email', 'PromedioGeneral', 'Comentarios'
        ];

        const missingFields = requiredFields.filter(field => !data[field]);
        
        if (missingFields.length > 0) {
            throw new Error(`Campos requeridos faltantes: ${missingFields.join(', ')}`);
        }
    }

    /**
     * Determinar estado académico basado en la calificación
     * Regla: >= 3.0 APROVADO, >= 2.0 EN REFUERZO, < 2.0 REPROVADO
     */
    determineEstado(calificacion) {
        if (calificacion >= 3.0) {
            return 'APROVADO';
        } else if (calificacion >= 2.0) {
            return 'EN REFUERZO';
        } else {
            return 'REPROVADO';
        }
    }
}

module.exports = CalificacionesService;