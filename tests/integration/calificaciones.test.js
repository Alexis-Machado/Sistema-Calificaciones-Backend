const request = require('supertest');
const express = require('express');
const cors = require('cors');

/**
 * Pruebas de integración para la API de calificaciones
 * Verifica el funcionamiento end-to-end de los endpoints REST
 */

// Mock del modelo Calificaciones para aislar las pruebas
jest.mock('../../models/Calificaciones', () => {
    const mockSave = jest.fn().mockResolvedValue({
        _id: '507f1f77bcf86cd799439011',
        NumerodelRegistro: 'REG002',
        Nombre: 'Test Student',
        Edad: 22,
        Calificacion: 4.0,
        Estado: 'APROVADO',
        Asignatura: 'Test Subject',
        FechaCalificacion: '2024-01-15',
        Profesor: 'Test Teacher',
        NombreAcudiente: 'Test Parent',
        NumeroContacto: '3001234567',
        Email: 'test@email.com',
        PromedioGeneral: 4.0,
        Comentarios: 'Test comment'
    });

    const MockCalificaciones = jest.fn().mockImplementation((data) => ({
        ...data,
        _id: '507f1f77bcf86cd799439011',
        save: mockSave
    }));

    // Mock para obtener todas las calificaciones
    MockCalificaciones.find = jest.fn().mockResolvedValue([
        {
            _id: '507f1f77bcf86cd799439011',
            NumerodelRegistro: 'REG001',
            Nombre: 'Juan Pérez',
            Edad: 20,
            Calificacion: 4.5,
            Estado: 'APROVADO'
        }
    ]);

    // Mock para verificar duplicados
    MockCalificaciones.findOne = jest.fn().mockResolvedValue(null);

    // NUEVOS MOCKS PARA OPERACIONES POR ID
    MockCalificaciones.findById = jest.fn().mockImplementation((id) => {
        if (id === '507f1f77bcf86cd799439011' || id === 'valid-id') {
            return Promise.resolve({
                _id: id,
                NumerodelRegistro: 'REG001',
                Nombre: 'Test Student for Get',
                Edad: 22,
                Calificacion: 4.2,
                Estado: 'APROVADO',
                Asignatura: 'Test Subject',
                FechaCalificacion: '2024-01-15',
                Profesor: 'Test Teacher',
                NombreAcudiente: 'Test Parent',
                NumeroContacto: '3001234567',
                Email: 'testget@email.com',
                PromedioGeneral: 4.2,
                Comentarios: 'Test comment for get'
            });
        }
        return Promise.resolve(null);
    });

    MockCalificaciones.findByIdAndUpdate = jest.fn().mockImplementation((id, updateData, options) => {
        if (id === '507f1f77bcf86cd799439011' || id === 'valid-id') {
            return Promise.resolve({
                _id: id,
                ...updateData,
                Estado: updateData.Calificacion >= 3.0 ? 'APROVADO' : 
                       updateData.Calificacion >= 2.0 ? 'EN REFUERZO' : 'REPROVADO',
                Fecha_Actualizacion: new Date()
            });
        }
        return Promise.resolve(null);
    });

    MockCalificaciones.findByIdAndDelete = jest.fn().mockImplementation((id) => {
        if (id === '507f1f77bcf86cd799439011' || id === 'valid-id') {
            return Promise.resolve({
                _id: id,
                NumerodelRegistro: 'REG001',
                Nombre: 'Test Student for Delete',
                Edad: 24,
                Calificacion: 2.8,
                Estado: 'EN REFUERZO'
            });
        }
        return Promise.resolve(null);
    });

    return MockCalificaciones;
});

// Configuración de la aplicación Express para testing
const app = express();
app.use(cors());
app.use(express.json());
app.use('/calificaciones', require('../../routes/calificaciones'));

describe('Calificaciones API', () => {
    /**
     * Test: Obtener lista de calificaciones
     * Verifica que el endpoint GET retorne un array con datos válidos
     */
    test('GET /calificaciones debería retornar lista de calificaciones', async () => {
        const response = await request(app)
            .get('/calificaciones')
            .expect(200);

        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBeGreaterThan(0);
        expect(response.body[0]).toHaveProperty('NumerodelRegistro');
        expect(response.body[0]).toHaveProperty('Estado');
    }, 10000);

    /**
     * Test: Crear nueva calificación
     * Verifica que el endpoint POST cree correctamente una calificación
     */
    test('POST /calificaciones debería crear una nueva calificación', async () => {
        const nuevaCalificacion = {
            NumerodelRegistro: `REG${Date.now()}`, // Número único para evitar duplicados
            Nombre: 'Test Student',
            Edad: Math.floor(Math.random() * 10) + 18, // Edad aleatoria entre 18-27
            Calificacion: 4.0,
            Asignatura: 'Test Subject',
            FechaCalificacion: '2024-01-15',
            Profesor: 'Test Teacher',
            NombreAcudiente: 'Test Parent',
            NumeroContacto: '3001234567',
            Email: `test${Date.now()}@email.com`, // Email único
            PromedioGeneral: 4.0,
            Comentarios: 'Test comment'
        };

        const response = await request(app)
            .post('/calificaciones')
            .send(nuevaCalificacion)
            .expect(201);

        expect(response.body.Nombre).toBe('Test Student');
        expect(response.body.Estado).toBe('APROVADO');
    }, 10000);

    /**
     * Test: Obtener calificación por ID
     */
    test('GET /calificaciones/:id debería retornar calificación específica', async () => {
        // Usar un ID que el mock reconozca
        const response = await request(app)
            .get('/calificaciones/507f1f77bcf86cd799439011')
            .expect(200);

        expect(response.body._id).toBe('507f1f77bcf86cd799439011');
        expect(response.body.Nombre).toBe('Test Student for Get');
    }, 10000);

    /**
     * Test: Actualizar calificación existente
     */
    test('PUT /calificaciones/:id debería actualizar calificación', async () => {
        const updateData = {
            NumerodelRegistro: 'REG001',
            Nombre: 'Updated Test Student',
            Edad: 23,
            Calificacion: 4.5,
            Asignatura: 'Test Subject',
            FechaCalificacion: '2024-01-15',
            Profesor: 'Test Teacher',
            NombreAcudiente: 'Test Parent',
            NumeroContacto: '3001234567',
            Email: 'testupdate@email.com',
            PromedioGeneral: 4.5,
            Comentarios: 'Updated comment'
        };

        const response = await request(app)
            .put('/calificaciones/507f1f77bcf86cd799439011')
            .send(updateData)
            .expect(200);

        expect(response.body.Nombre).toBe('Updated Test Student');
        expect(response.body.Calificacion).toBe(4.5);
        expect(response.body.Estado).toBe('APROVADO');
    }, 10000);

    /**
     * Test: Eliminar calificación
     */
    test('DELETE /calificaciones/:id debería eliminar calificación', async () => {
        const response = await request(app)
            .delete('/calificaciones/507f1f77bcf86cd799439011')
            .expect(200);

        expect(response.body.message).toContain('Test Student for Delete');
        expect(response.body.message).toContain('fue Eliminada Exitosamente');
    }, 10000);

    /**
     * Test: Casos de error - ID no válido
     */
    test('GET /calificaciones/:id debería retornar 404 para ID inexistente', async () => {
        const response = await request(app)
            .get('/calificaciones/nonexistent-id')
            .expect(404);

        expect(response.body.error).toContain('no fue encontrado');
    }, 10000);

    /**
     * Test: Validación de datos - calificación fuera de rango
     */
    test('POST /calificaciones debería rechazar calificación > 5.0', async () => {
        const calificacionInvalida = {
            NumerodelRegistro: `REG${Date.now()}`,
            Nombre: 'Test Invalid Grade',
            Edad: 20,
            Calificacion: 6.0, // Fuera de rango
            Asignatura: 'Test Subject',
            FechaCalificacion: '2024-01-15',
            Profesor: 'Test Teacher',
            NombreAcudiente: 'Test Parent',
            NumeroContacto: '3001234567',
            Email: `testinvalid${Date.now()}@email.com`,
            PromedioGeneral: 4.0,
            Comentarios: 'Invalid grade test'
        };

        const response = await request(app)
            .post('/calificaciones')
            .send(calificacionInvalida)
            .expect(400);

        expect(response.body.error).toContain('fuera del rango válido');
    }, 10000);
});