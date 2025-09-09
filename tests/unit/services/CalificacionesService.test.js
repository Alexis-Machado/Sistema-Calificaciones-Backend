/**
 * Pruebas unitarias para CalificacionesService
 * Valida la lógica de negocio y manejo de errores del servicio
 */
const CalificacionesService = require('../../../services/CalificacionesService');

// Mock del repositorio - "Simula" las operaciones de base de datos
const mockRepository = {
    create: jest.fn(),
    findAll: jest.fn(),
    findById: jest.fn(),
    findByNumeroRegistro: jest.fn(),
    update: jest.fn(),
    delete: jest.fn()
};

describe('CalificacionesService', () => {
    let service;

    // Configuración inicial para cada test
    beforeEach(() => {
        service = new CalificacionesService(mockRepository);
        jest.clearAllMocks();
    });

    describe('createCalificacion', () => {
        // Datos de prueba válidos
        const validCalificacionData = {
            NumerodelRegistro: 12345,
            Nombre: 'Juan Pérez',
            Edad: 20,
            Calificacion: 4.5,
            Asignatura: 'Matemáticas',
            FechaCalificacion: '2024-01-15',
            Profesor: 'Dr. García',
            NombreAcudiente: 'María Pérez',
            NumeroContacto: '3001234567',
            Email: 'juan@email.com',
            PromedioGeneral: 4.2,
            Comentarios: 'Excelente estudiante'
        };

        // Test del flujo exitoso de creación
        test('debería crear una calificación válida', async () => {
            mockRepository.findByNumeroRegistro.mockResolvedValue(null);
            mockRepository.create.mockResolvedValue({ ...validCalificacionData, _id: '507f1f77bcf86cd799439011' });

            const result = await service.createCalificacion(validCalificacionData);

            // Verificaciones de llamadas y resultado
            expect(mockRepository.findByNumeroRegistro).toHaveBeenCalledWith(12345);
            expect(mockRepository.create).toHaveBeenCalledWith({
                ...validCalificacionData,
                Estado: 'APROVADO'
            });
            expect(result).toBeDefined();
        });

        // Test de validación de duplicados
        test('debería lanzar error si el número de registro ya existe', async () => {
            mockRepository.findByNumeroRegistro.mockResolvedValue({ _id: 'existing' });

            await expect(service.createCalificacion(validCalificacionData))
                .rejects.toThrow('Ya existe un Sistema de Calificación asociado a ese Número de Registro');
        });

        // Test de validación de rango de calificación
        test('debería lanzar error si la calificación es mayor a 5.0', async () => {
            const invalidCalificacionData = {
                ...validCalificacionData,
                Calificacion: 5.5
            };

            mockRepository.findByNumeroRegistro.mockResolvedValue(null);

            await expect(service.createCalificacion(invalidCalificacionData))
                .rejects.toThrow('La Calificación está fuera del rango válido, debe ser <= 5.0');
        });

        // Test de validación de campos requeridos
        test('debería lanzar error si faltan campos requeridos', async () => {
            const incompleteData = {
                NumerodelRegistro: 12345,
                Nombre: 'Juan Pérez'
                // Faltan campos requeridos
            };

            await expect(service.createCalificacion(incompleteData))
                .rejects.toThrow('Campos requeridos faltantes:');
        });
    });

    // Tests para la lógica de determinación de estado
    describe('determineEstado', () => {
        // Test para estado APROVADO (>= 3.0)
        test('debería retornar APROVADO para calificación >= 3.0', () => {
            expect(service.determineEstado(4.5)).toBe('APROVADO');
            expect(service.determineEstado(3.0)).toBe('APROVADO');
        });

        // Test para estado EN REFUERZO (2.0 - 2.9)
        test('debería retornar EN REFUERZO para calificación entre 2.0 y 2.9', () => {
            expect(service.determineEstado(2.5)).toBe('EN REFUERZO');
            expect(service.determineEstado(2.0)).toBe('EN REFUERZO');
        });

        // Test para estado REPROVADO (< 2.0)
        test('debería retornar REPROVADO para calificación < 2.0', () => {
            expect(service.determineEstado(1.5)).toBe('REPROVADO');
            expect(service.determineEstado(0.5)).toBe('REPROVADO');
        });
    });

    // NUEVOS TESTS PARA MÉTODOS FALTANTES
    describe('getAllCalificaciones', () => {
        test('debería retornar todas las calificaciones', async () => {
            const mockCalificaciones = [
                { _id: '1', Nombre: 'Juan', Calificacion: 4.5 },
                { _id: '2', Nombre: 'María', Calificacion: 3.8 }
            ];
            mockRepository.findAll.mockResolvedValue(mockCalificaciones);

            const result = await service.getAllCalificaciones();

            expect(mockRepository.findAll).toHaveBeenCalled();
            expect(result).toEqual(mockCalificaciones);
            expect(result).toHaveLength(2);
        });

        test('debería manejar errores del repositorio', async () => {
            mockRepository.findAll.mockRejectedValue(new Error('Database error'));

            await expect(service.getAllCalificaciones())
                .rejects.toThrow('Database error');
        });
    });

    describe('getCalificacionById', () => {
        test('debería retornar calificación existente', async () => {
            const mockCalificacion = { _id: '507f1f77bcf86cd799439011', Nombre: 'Juan' };
            mockRepository.findById.mockResolvedValue(mockCalificacion);

            const result = await service.getCalificacionById('507f1f77bcf86cd799439011');

            expect(mockRepository.findById).toHaveBeenCalledWith('507f1f77bcf86cd799439011');
            expect(result).toEqual(mockCalificacion);
        });

        test('debería lanzar error si no encuentra la calificación', async () => {
            mockRepository.findById.mockResolvedValue(null);

            await expect(service.getCalificacionById('nonexistent'))
                .rejects.toThrow('El Sistema de Calificación del Estudiante no fue encontrado');
        });
    });

    describe('updateCalificacion', () => {
        const validUpdateData = {
            NumerodelRegistro: 12345,
            Nombre: 'Juan Actualizado',
            Edad: 21,
            Calificacion: 4.8,
            Asignatura: 'Matemáticas',
            FechaCalificacion: '2024-01-15',
            Profesor: 'Dr. García',
            NombreAcudiente: 'María Pérez',
            NumeroContacto: '3001234567',
            Email: 'juan@email.com',
            PromedioGeneral: 4.5,
            Comentarios: 'Mejoró mucho'
        };

        test('debería actualizar calificación válida', async () => {
            const updatedCalificacion = { ...validUpdateData, _id: '507f1f77bcf86cd799439011' };
            mockRepository.update.mockResolvedValue(updatedCalificacion);

            const result = await service.updateCalificacion('507f1f77bcf86cd799439011', validUpdateData);

            expect(mockRepository.update).toHaveBeenCalledWith('507f1f77bcf86cd799439011', validUpdateData);
            expect(result).toEqual(updatedCalificacion);
        });

        test('debería lanzar error si calificación > 5.0', async () => {
            const invalidData = { ...validUpdateData, Calificacion: 5.5 };

            await expect(service.updateCalificacion('507f1f77bcf86cd799439011', invalidData))
                .rejects.toThrow('La Calificación está fuera del rango válido, debe ser <= 5.0');
        });

        test('debería lanzar error si no encuentra la calificación', async () => {
            mockRepository.update.mockResolvedValue(null);

            await expect(service.updateCalificacion('nonexistent', validUpdateData))
                .rejects.toThrow('El Sistema de Calificación del Estudiante no fue encontrado');
        });
    });

    describe('deleteCalificacion', () => {
        test('debería eliminar calificación existente', async () => {
            const deletedCalificacion = { _id: '507f1f77bcf86cd799439011', Nombre: 'Juan' };
            mockRepository.delete.mockResolvedValue(deletedCalificacion);

            const result = await service.deleteCalificacion('507f1f77bcf86cd799439011');

            expect(mockRepository.delete).toHaveBeenCalledWith('507f1f77bcf86cd799439011');
            expect(result).toEqual(deletedCalificacion);
        });

        test('debería lanzar error si no encuentra la calificación', async () => {
            mockRepository.delete.mockResolvedValue(null);

            await expect(service.deleteCalificacion('nonexistent'))
                .rejects.toThrow('El Sistema de Calificación del Estudiante no fue encontrado');
        });
    });

    describe('validateCalificacionData', () => {
        test('debería pasar validación con datos completos', () => {
            const validData = {
                NumerodelRegistro: 12345,
                Nombre: 'Juan',
                Edad: 20,
                Calificacion: 4.5,
                Asignatura: 'Matemáticas',
                FechaCalificacion: '2024-01-15',
                Profesor: 'Dr. García',
                NombreAcudiente: 'María',
                NumeroContacto: '3001234567',
                Email: 'juan@email.com',
                PromedioGeneral: 4.2,
                Comentarios: 'Buen estudiante'
            };

            expect(() => service.validateCalificacionData(validData)).not.toThrow();
        });

        test('debería lanzar error con múltiples campos faltantes', () => {
            const incompleteData = {
                NumerodelRegistro: 12345,
                Nombre: 'Juan'
                // Faltan muchos campos
            };

            expect(() => service.validateCalificacionData(incompleteData))
                .toThrow('Campos requeridos faltantes: Edad, Calificacion, Asignatura, FechaCalificacion, Profesor, NombreAcudiente, NumeroContacto, Email, PromedioGeneral, Comentarios');
        });
    });
});