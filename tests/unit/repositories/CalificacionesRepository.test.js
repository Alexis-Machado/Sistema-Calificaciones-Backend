/**
 * Pruebas unitarias para CalificacionesRepository
 * Valida las operaciones CRUD con la base de datos
 */
const CalificacionesRepository = require('../../../repositories/CalificacionesRepository');
const Calificaciones = require('../../../models/Calificaciones');

// Mock del modelo Mongoose
jest.mock('../../../models/Calificaciones');

describe('CalificacionesRepository', () => {
    let repository;
    let mockCalificacionInstance;

    beforeEach(() => {
        repository = new CalificacionesRepository();
        mockCalificacionInstance = {
            save: jest.fn()
        };
        jest.clearAllMocks();
    });

    describe('create', () => {
        test('debería crear calificación exitosamente', async () => {
            const calificacionData = {
                NumerodelRegistro: 12345,
                Nombre: 'Juan Pérez',
                Calificacion: 4.5
            };
            
            const savedCalificacion = {
                ...calificacionData,
                _id: '507f1f77bcf86cd799439011',
                Fecha_Creacion: expect.any(Date),
                Fecha_Actualizacion: expect.any(Date)
            };

            Calificaciones.mockImplementation(() => mockCalificacionInstance);
            mockCalificacionInstance.save.mockResolvedValue(savedCalificacion);

            const result = await repository.create(calificacionData);

            expect(Calificaciones).toHaveBeenCalledWith({
                ...calificacionData,
                Fecha_Creacion: expect.any(Date),
                Fecha_Actualizacion: expect.any(Date)
            });
            expect(mockCalificacionInstance.save).toHaveBeenCalled();
            expect(result).toEqual(savedCalificacion);
        });

        test('debería manejar errores de creación', async () => {
            const calificacionData = { Nombre: 'Juan' };
            const error = new Error('Validation failed');
            
            Calificaciones.mockImplementation(() => mockCalificacionInstance);
            mockCalificacionInstance.save.mockRejectedValue(error);

            await expect(repository.create(calificacionData))
                .rejects.toThrow('Error creating calificacion: Validation failed');
        });
    });

    describe('findAll', () => {
        test('debería retornar todas las calificaciones', async () => {
            const mockCalificaciones = [
                { _id: '1', Nombre: 'Juan', Calificacion: 4.5 },
                { _id: '2', Nombre: 'María', Calificacion: 3.8 }
            ];
            
            Calificaciones.find.mockResolvedValue(mockCalificaciones);

            const result = await repository.findAll();

            expect(Calificaciones.find).toHaveBeenCalled();
            expect(result).toEqual(mockCalificaciones);
        });

        test('debería manejar errores de consulta', async () => {
            const error = new Error('Database connection failed');
            Calificaciones.find.mockRejectedValue(error);

            await expect(repository.findAll())
                .rejects.toThrow('Error fetching calificaciones: Database connection failed');
        });
    });

    describe('findById', () => {
        test('debería encontrar calificación por ID', async () => {
            const mockCalificacion = { _id: '507f1f77bcf86cd799439011', Nombre: 'Juan' };
            Calificaciones.findById.mockResolvedValue(mockCalificacion);

            const result = await repository.findById('507f1f77bcf86cd799439011');

            expect(Calificaciones.findById).toHaveBeenCalledWith('507f1f77bcf86cd799439011');
            expect(result).toEqual(mockCalificacion);
        });

        test('debería retornar null si no encuentra', async () => {
            Calificaciones.findById.mockResolvedValue(null);

            const result = await repository.findById('nonexistent');

            expect(result).toBeNull();
        });

        test('debería manejar errores de búsqueda', async () => {
            const error = new Error('Invalid ObjectId');
            Calificaciones.findById.mockRejectedValue(error);

            await expect(repository.findById('invalid-id'))
                .rejects.toThrow('Error finding calificacion by id: Invalid ObjectId');
        });
    });

    describe('findByNumeroRegistro', () => {
        test('debería encontrar calificación por número de registro', async () => {
            const mockCalificacion = { _id: '507f1f77bcf86cd799439011', NumerodelRegistro: 12345 };
            Calificaciones.findOne.mockResolvedValue(mockCalificacion);

            const result = await repository.findByNumeroRegistro(12345);

            expect(Calificaciones.findOne).toHaveBeenCalledWith({ NumerodelRegistro: 12345 });
            expect(result).toEqual(mockCalificacion);
        });

        test('debería manejar errores de búsqueda por número', async () => {
            const error = new Error('Query failed');
            Calificaciones.findOne.mockRejectedValue(error);

            await expect(repository.findByNumeroRegistro(12345))
                .rejects.toThrow('Error finding calificacion by numero registro: Query failed');
        });
    });

    describe('update', () => {
        test('debería actualizar calificación exitosamente', async () => {
            const updateData = { Nombre: 'Juan Actualizado', Calificacion: 4.8 };
            const updatedCalificacion = {
                _id: '507f1f77bcf86cd799439011',
                ...updateData,
                Fecha_Actualizacion: expect.any(Date)
            };
            
            Calificaciones.findByIdAndUpdate.mockResolvedValue(updatedCalificacion);

            const result = await repository.update('507f1f77bcf86cd799439011', updateData);

            expect(Calificaciones.findByIdAndUpdate).toHaveBeenCalledWith(
                '507f1f77bcf86cd799439011',
                { ...updateData, Fecha_Actualizacion: expect.any(Date) },
                { new: true }
            );
            expect(result).toEqual(updatedCalificacion);
        });

        test('debería manejar errores de actualización', async () => {
            const error = new Error('Update failed');
            Calificaciones.findByIdAndUpdate.mockRejectedValue(error);

            await expect(repository.update('507f1f77bcf86cd799439011', {}))
                .rejects.toThrow('Error updating calificacion: Update failed');
        });
    });

    describe('delete', () => {
        test('debería eliminar calificación exitosamente', async () => {
            const deletedCalificacion = { _id: '507f1f77bcf86cd799439011', Nombre: 'Juan' };
            Calificaciones.findByIdAndDelete.mockResolvedValue(deletedCalificacion);

            const result = await repository.delete('507f1f77bcf86cd799439011');

            expect(Calificaciones.findByIdAndDelete).toHaveBeenCalledWith('507f1f77bcf86cd799439011');
            expect(result).toEqual(deletedCalificacion);
        });

        test('debería retornar null si no encuentra para eliminar', async () => {
            Calificaciones.findByIdAndDelete.mockResolvedValue(null);

            const result = await repository.delete('nonexistent');

            expect(result).toBeNull();
        });

        test('debería manejar errores de eliminación', async () => {
            const error = new Error('Delete failed');
            Calificaciones.findByIdAndDelete.mockRejectedValue(error);

            await expect(repository.delete('507f1f77bcf86cd799439011'))
                .rejects.toThrow('Error deleting calificacion: Delete failed');
        });
    });
});