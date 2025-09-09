# Sistema de Calificaciones - Backend API

API REST para la gestión de calificaciones estudiantiles con Node.js, Express y MongoDB.

## Características

- Arquitectura Hexagonal - MVC
- API REST completa con operaciones CRUD
- Base de datos MongoDB con Mongoose
- Inyección de dependencias
- Testing completo con Jest
- Documentación API con Postman

## Tecnologías

- Node.js, Express.js, MongoDB, Mongoose
- Jest, Supertest, CORS, dotenv

## Instalación

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Configurar variables de entorno (.env):
   ```
   MONGO_URL=mongodb+srv://usuario:password@cluster.mongodb.net/calificaciones
   PORT=3000
   ```

3. Iniciar servidor:
   ```bash
   npm run dev    # Desarrollo
   npm start      # Producción
   ```

## Modelo de Datos

```javascript
{
  NumerodelRegistro: Number,    // ID único del estudiante
  Nombre: String,               // Nombre completo
  Edad: Number,                 // Edad del estudiante
  Calificacion: Number,         // Nota obtenida
  Estado: String,               // APROVADO | REPROVADO | EN REFUERZO
  Asignatura: String,           // Materia evaluada
  FechaCalificacion: String,    // Fecha de la evaluación
  Profesor: String,             // Docente responsable
  NombreAcudiente: String,      // Representante legal
  NumeroContacto: String,       // Teléfono de contacto
  Email: String,                // Correo electrónico
  PromedioGeneral: Number,      // Promedio acumulado
  Comentarios: String,          // Observaciones adicionales
  Fecha_Creacion: Date,         // Timestamp de creación
  Fecha_Actualizacion: Date     // Timestamp de modificación
}
```

## API Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/calificaciones` | Crear calificación |
| GET | `/calificaciones` | Obtener todas |
| GET | `/calificaciones/:id` | Obtener por ID |
| PUT | `/calificaciones/:id` | Actualizar |
| DELETE | `/calificaciones/:id` | Eliminar |

## Testing

```bash
npm test                 # Todas las pruebas 
npm run test:coverage    # Con cobertura 
npm run test:unit        # Solo unitarias
npm run test:integration # Solo integración
```

## Scripts

- `npm start` - Producción
- `npm run dev` - Desarrollo con nodemon
- `npm test` - Ejecutar pruebas

## Documentación

Colección Postman: `API Sistema Calificaciones.postman_collection.json`

## Autor

Jhon Alexis Machado 
        