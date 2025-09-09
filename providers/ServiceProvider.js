const CalificacionesRepository = require('../repositories/CalificacionesRepository');
const CalificacionesService = require('../services/CalificacionesService');
const CalificacionesController = require('../controllers/CalificacionesController');

/**
 * Contenedor de inyección de dependencias para el sistema de calificaciones
 * Gestiona la creación e inyección de servicios siguiendo el patrón Service Locator
 */
class ServiceProvider {
    constructor() {
        this.services = new Map();
        this.registerServices();
    }

    /**
     * Registra todos los servicios con sus dependencias
     * Sigue el orden: Repository -> Service -> Controller
     */
    registerServices() {
        // Registrar Repository
        this.services.set('CalificacionesRepository', new CalificacionesRepository());
        
        // Registrar Service con dependencia del Repository
        this.services.set('CalificacionesService', 
            new CalificacionesService(this.services.get('CalificacionesRepository'))
        );
        
        // Registrar Controller con dependencia del Service
        this.services.set('CalificacionesController', 
            new CalificacionesController(this.services.get('CalificacionesService'))
        );
    }

    /**
     * Obtiene una instancia del servicio solicitado
     * @param {string} serviceName - Nombre del servicio a obtener
     * @returns {Object} Instancia del servicio
     */
    get(serviceName) {
        if (!this.services.has(serviceName)) {
            throw new Error(`Service ${serviceName} not found`);
        }
        return this.services.get(serviceName);
    }
}

module.exports = ServiceProvider;