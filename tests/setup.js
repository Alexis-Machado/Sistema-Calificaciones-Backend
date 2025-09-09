// Configuración global para las pruebas
jest.setTimeout(10000);

// Mock global de console.log para pruebas más limpias
global.console = {
    ...console,
    log: jest.fn(),
    error: jest.fn(),
    warn: jest.fn(),
};