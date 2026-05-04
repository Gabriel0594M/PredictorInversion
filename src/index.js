// src/index.js
// Punto de entrada — solo responsable de arrancar el servidor

const connection = require('./infrastructure/persistence/mongoose/connection');
const app        = require('./infrastructure/http/express/app');

const PORT = 3977;

connection()
    .then(() => {
        console.log('✅ Base de datos lista');
        app.listen(PORT, () => {
            console.log(`🚀 Servidor corriendo en el puerto: ${PORT}`);
        });
    })
    .catch(err => {
        console.error('❌ Error fatal al conectar la base de datos:', err.message);
        process.exit(1);
    });
