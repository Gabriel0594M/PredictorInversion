// src/infrastructure/http/express/app.js
// Configuración de Express — sin lógica de negocio ni de arranque del servidor

const express         = require('express');
const cors            = require('cors');
const path            = require('path');

const userRoutes          = require('./routes/userRoutes');
const bancoRoutes         = require('./routes/bancoRoutes');
const transaccionalRoutes = require('./routes/transaccionalRoutes');
const formulaRoutes       = require('./routes/formulaRoutes');
const analisisRoutes      = require('./routes/analisisRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas API
app.use('/api/users',        userRoutes);
app.use('/api/bancos',       bancoRoutes);
app.use('/api/transaccional', transaccionalRoutes);
app.use('/api/formulas',     formulaRoutes);
app.use('/api/analisis',     analisisRoutes);

// Archivos estáticos
app.get('/analisis.html', (req, res) => {
    res.sendFile(path.join(__dirname, '..', '..', '..', '..', 'public', 'analisis.html'));
});

module.exports = app;
