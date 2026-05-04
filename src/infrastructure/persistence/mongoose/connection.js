// src/infrastructure/persistence/mongoose/connection.js
const mongoose = require('mongoose');

const connection = async () => {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/bd-portafolio');
        console.log('✅ Conectado a la base de datos bd-portafolio');
    } catch (error) {
        console.error('❌ Error de conexión a MongoDB:', error.message);
        throw new Error('No se pudo conectar a la base de datos');
    }
};

module.exports = connection;
