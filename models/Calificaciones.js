const {Schema, model} = require('mongoose');

/**
 * Modelo de datos para el sistema de calificaciones estudiantiles
 * Define la estructura y validaciones de las calificaciones en MongoDB
 */
const CalificacionesSchema = Schema({

    NumerodelRegistro:{
        type: Number,
        required: true,
        unique: true // Identificador único del estudiante
    },

    Nombre:{
        type: String,
        required: true,
        unique: false
    },

    Edad:{
        type: Number,
        required: true,
        unique: false
    },

    Calificacion:{
        type: Number,
        required: true,
        unique: false
    },

    Estado:{
        type: String,
        required: true,
        enum:[
            'APROVADO',
            'REPROVADO',
            'EN REFUERZO'
        ] // Estados académicos permitidos
    },

    Asignatura:{
        type: String, 
        required: true,
        unique: false
    },

    FechaCalificacion:{
        type: String, 
        required: true,
        unique: false
    },
    
    Profesor:{
        type: String, 
        required: true,
        unique: false
    },

    NombreAcudiente:{
        type: String, 
        required: true
    },

    NumeroContacto:{
        type: String, 
        required: true 
    },

    Email:{ 
        type: String, 
        required: true 
    },

    PromedioGeneral:{ 
        type: Number, 
        required: true,
        unique: false
    },

    Comentarios:{
        type: String, 
        required: true,
        unique: false
    },

    // Campos de auditoría
    Fecha_Creacion:{
        type: Date,
        required: true
    },

    Fecha_Actualizacion:{
        type: Date,
        required: true
    }

});

module.exports = model('Calificaciones', CalificacionesSchema);