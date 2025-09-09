const mongo = require('mongoose');
require('dotenv').config(); 

/**
 * Establece conexión con la base de datos MongoDB Atlas
 * @returns {Promise<void>} Conexión a la base de datos
 */
const getConnection = async() => {
    try{
        await mongo.connect(process.env.MONGO_URL); 
        console.log('Conexion Exitosa...');
    } catch (error){
        console.log('Error de Conexión a la base de datos:', error.message);
    }
}

module.exports = {
    getConnection,
}