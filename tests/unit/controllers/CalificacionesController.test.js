/**
 * Pruebas unitarias para CalificacionesController
 * Valida el manejo de requests/responses HTTP y manejo de errores
 */
const CalificacionesController = require('../../../controllers/CalificacionesController');

// Mock del servicio
const mockService = {
    createCalificacion: jest.fn(),
    getAllCalificaciones: jest.fn(),
    getCalificacionById: jest.fn(),
    updateCalificacion: jest.fn(),
    deleteCalificacion: jest.fn()
};

// Mock de req y res
const mockRequest = (body = {}, params = {}) => ({
    body,
    params
});

const mockResponse = () => {
    const res = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
};

describe('CalificacionesController', () => {
    let controller;
    let req;
    let res;

    beforeEach(() => {
        controller = new CalificacionesController(mockService);
        req = mockRequest();
        res = mockResponse();
        jest.clearAllMocks();
        // Silenciar console.log y console.error en tests
        jest.spyOn(console, 'log').mockImplementation(() => {});
        jest.spyOn(console, 'error').mockImplementation(() => {});
    });

    afterEach(() => {
        console.log.mockRestore();
        console.error.mockRestore();
    });

    describe('create', () => {
        test('debería crear calificación exitosamente', async () => {
            const calificacionData = { Nombre: 'Juan', Calificacion: 4.5 };
            const createdCalificacion = { _id: '123', ...calificacionData };
            
            req.body = calificacionData;
            mockService.createCalificacion.mockResolvedValue(createdCalificacion);

            await controller.create(req, res);

            expect(mockService.createCalificacion).toHaveBeenCalledWith(calificacionData);
            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith(createdCalificacion);
        });

        test('debería manejar errores de validación', async () => {
            const error = new Error('Campos requeridos faltantes');
            req.body = { Nombre: 'Juan' };
            mockService.createCalificacion.mockRejectedValue(error);

            await controller.create(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ error: error.message });
        });
    });

    describe('getAll', () => {
        test('debería retornar todas las calificaciones', async () => {
            const calificaciones = [{ _id: '1', Nombre: 'Juan' }, { _id: '2', Nombre: 'María' }];
            mockService.getAllCalificaciones.mockResolvedValue(calificaciones);

            await controller.getAll(req, res);

            expect(mockService.getAllCalificaciones).toHaveBeenCalled();
            expect(res.json).toHaveBeenCalledWith(calificaciones);
        });

        test('debería manejar errores del servidor', async () => {
            const error = new Error('Database connection failed');
            mockService.getAllCalificaciones.mockRejectedValue(error);

            await controller.getAll(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({ error: 'Ocurrió un Error.' });
        });
    });

    describe('getById', () => {
        test('debería retornar calificación por ID', async () => {
            const calificacion = { _id: '507f1f77bcf86cd799439011', Nombre: 'Juan' };
            req.params = { id: '507f1f77bcf86cd799439011' };
            mockService.getCalificacionById.mockResolvedValue(calificacion);

            await controller.getById(req, res);

            expect(mockService.getCalificacionById).toHaveBeenCalledWith('507f1f77bcf86cd799439011');
            expect(res.json).toHaveBeenCalledWith(calificacion);
        });

        test('debería manejar calificación no encontrada', async () => {
            const error = new Error('El Sistema de Calificación del Estudiante no fue encontrado');
            req.params = { id: 'nonexistent' };
            mockService.getCalificacionById.mockRejectedValue(error);

            await controller.getById(req, res);

            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({ error: error.message });
        });
    });

    describe('update', () => {
        test('debería actualizar calificación exitosamente', async () => {
            const updateData = { Nombre: 'Juan Actualizado', Calificacion: 4.8 };
            const updatedCalificacion = { _id: '507f1f77bcf86cd799439011', ...updateData };
            
            req.params = { id: '507f1f77bcf86cd799439011' };
            req.body = updateData;
            mockService.updateCalificacion.mockResolvedValue(updatedCalificacion);

            await controller.update(req, res);

            expect(mockService.updateCalificacion).toHaveBeenCalledWith('507f1f77bcf86cd799439011', updateData);
            expect(res.json).toHaveBeenCalledWith(updatedCalificacion);
        });

        test('debería manejar errores de actualización', async () => {
            const error = new Error('La Calificación está fuera del rango válido');
            req.params = { id: '507f1f77bcf86cd799439011' };
            req.body = { Calificacion: 6.0 };
            mockService.updateCalificacion.mockRejectedValue(error);

            await controller.update(req, res);

            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({ error: error.message });
        });
    });

    describe('delete', () => {
        test('debería eliminar calificación exitosamente', async () => {
            const deletedCalificacion = { _id: '507f1f77bcf86cd799439011', Nombre: 'Juan Pérez' };
            req.params = { id: '507f1f77bcf86cd799439011' };
            mockService.deleteCalificacion.mockResolvedValue(deletedCalificacion);

            await controller.delete(req, res);

            expect(mockService.deleteCalificacion).toHaveBeenCalledWith('507f1f77bcf86cd799439011');
            expect(res.json).toHaveBeenCalledWith({
                message: 'El Sistema de la Calificación del Estudiante "Juan Pérez" fue Eliminada Exitosamente.'
            });
        });

        test('debería manejar calificación no encontrada para eliminar', async () => {
            const error = new Error('El Sistema de Calificación del Estudiante no fue encontrado');
            req.params = { id: 'nonexistent' };
            mockService.deleteCalificacion.mockRejectedValue(error);

            await controller.delete(req, res);

            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({ error: error.message });
        });
    });
});