// src/infrastructure/http/express/controllers/AnalisisController.js
const GenerarAnalisisUseCase   = require('../../../../application/analisis/GenerarAnalisisUseCase');
const ConsultarAnalisisUseCase = require('../../../../application/analisis/ConsultarAnalisisUseCase');
const ConsultarHistorialAnalisisUseCase = require('../../../../application/analisis/ConsultarHistorialAnalisisUseCase');
const MongoAnalisisRepository  = require('../../../persistence/mongoose/repositories/MongoAnalisisRepository');

const repo = new MongoAnalisisRepository();

const generarAnalisis = async (req, res) => {
    try {
        const resultado = await new GenerarAnalisisUseCase(repo).execute(req.body);
        res.json({
            success: true,
            mensaje: `Análisis completado. ${resultado.ranking.length} cooperativas procesadas`,
            ...resultado
        });
    } catch (error) {
        if (error.message.includes('obligatorios') || error.message.includes('monto')) {
            return res.status(400).json({ success: false, message: error.message });
        }
        res.status(500).json({
            success: false,
            message: 'Error interno del servidor al procesar el análisis',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

const consultarAnalisis = async (req, res) => {
    try {
        const analisis = await new ConsultarAnalisisUseCase(repo).execute(req.params.cedula);
        res.json({
            success: true,
            message: 'Análisis encontrado exitosamente',
            data: {
                usuario: {
                    cedula:         analisis.cedula,
                    nombre:         analisis.nombre,
                    monto_inversion: analisis.monto_inversion
                },
                metadata: {
                    _id:               analisis._id,
                    fecha_consulta:    analisis.fecha_consulta,
                    total_cooperativas: analisis.total_cooperativas
                },
                ranking: analisis.ranking_cooperativas
            }
        });
    } catch (error) {
        const status = error.message.includes('No se encontró') ? 404 : 400;
        res.status(status).json({
            success: false,
            message: error.message,
            sugerencia: status === 404 ? 'Realiza un nuevo análisis con POST /api/analisis' : undefined
        });
    }
};

const consultarHistorialAnalisis = async (req, res) => {
    try {
        const { cedula, periodo, page, limit } = req.query;
        const historial = await new ConsultarHistorialAnalisisUseCase(repo).execute({ cedula, periodo, page, limit });

        res.json({
            success: true,
            message: `Historial encontrado: ${historial.total} análisis`,
            pagination: {
                total: historial.total,
                page: historial.page,
                limit: historial.limit,
                total_pages: historial.total_pages
            },
            data: historial.items.map((analisis) => ({
                usuario: {
                    cedula: analisis.cedula,
                    nombre: analisis.nombre,
                    monto_inversion: analisis.monto_inversion
                },
                metadata: {
                    _id: analisis._id,
                    fecha_consulta: analisis.fecha_consulta,
                    total_cooperativas: analisis.total_cooperativas
                },
                ranking: analisis.ranking_cooperativas
            }))
        });
    } catch (error) {
        const status = error.message.includes('No se encontró') ? 404 : 400;
        res.status(status).json({
            success: false,
            message: error.message,
            sugerencia: status === 404 ? 'Realiza un nuevo análisis con POST /api/analisis' : undefined
        });
    }
};

module.exports = { generarAnalisis, consultarAnalisis, consultarHistorialAnalisis };
