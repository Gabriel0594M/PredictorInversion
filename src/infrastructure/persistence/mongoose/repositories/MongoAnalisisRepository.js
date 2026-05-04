// src/infrastructure/persistence/mongoose/repositories/MongoAnalisisRepository.js
const IAnalisisRepository        = require('../../../../domain/analisis/IAnalisisRepository');
const FormulaModel               = require('../models/FormulaModel');
const TransaccionalModel         = require('../models/TransaccionalModel');
const AnalisisInversionModel     = require('../models/AnalisisInversionModel');
const AnalisisCooperativaModel   = require('../models/AnalisisCooperativaModel');

class MongoAnalisisRepository extends IAnalisisRepository {

    async getActiveFormulas() {
        return await FormulaModel.find({
            FORMULA: { $exists: true, $ne: null, $ne: '' }
        })
        .select('CODIGO_FORMULA NOMBRE_FORMULA FORMULA PESO')
        .lean();
    }

    async getCooperativasConFechaCorte() {
        return await TransaccionalModel.aggregate([
            {
                $group: {
                    _id:          '$RUC',
                    maxFecha:     { $max: '$FECHA_CORTE' },
                    razon_social: { $first: '$RAZON_SOCIAL' },
                    segmento:     { $first: '$SEGMENTO' }
                }
            },
            { $sort: { razon_social: 1 } }
        ]);
    }

    async getSaldosPorRucYFecha(ruc, fechaCorte) {
        const saldosDoc = await TransaccionalModel.find({
            RUC:        ruc,
            FECHA_CORTE: fechaCorte
        })
        .select('CUENTA SALDO')
        .lean();

        if (saldosDoc.length === 0) return {};

        const mapaSaldos = {};
        for (const s of saldosDoc) {
            if (!s.CUENTA) continue;
            let saldoValor = 0;
            if (typeof s.SALDO === 'number') {
                saldoValor = s.SALDO;
            } else if (typeof s.SALDO === 'string') {
                const saldoLimpio = s.SALDO.replace(/\./g, '').replace(',', '.');
                saldoValor = parseFloat(saldoLimpio) || 0;
            }
            if (saldoValor !== 0) {
                mapaSaldos[String(s.CUENTA)] = saldoValor;
            }
        }
        return mapaSaldos;
    }

    async guardarAnalisis(analisisData) {
        const analisis = new AnalisisInversionModel({
            cedula:               analisisData.cedula,
            nombre:               analisisData.nombre,
            monto_inversion:      parseFloat(analisisData.monto_inversion),
            fecha_consulta:       analisisData.fecha_consulta || new Date(),
            ranking_cooperativas: analisisData.ranking_cooperativas || [],
            total_cooperativas:   analisisData.total_cooperativas || 0,
            usuario:              null
        });
        return await analisis.save();
    }

    async guardarAnalisisSeparado(usuario, resultados) {
        const docs = resultados.map((r, index) => ({
            cedula_usuario:   usuario.cedula,
            nombre_usuario:   usuario.nombre,
            monto_inversion:  usuario.monto_inversion,
            fecha_consulta:   usuario.fecha_consulta || new Date(),
            ruc:              r.ruc,
            razon_social:     r.razon_social,
            segmento:         r.segmento || 'General',
            posicion_ranking: index + 1,
            score_total:      r.score_total,
            fecha_corte:      r.fecha_corte,
            indicadores:      r.indicadores
        }));
        return await AnalisisCooperativaModel.insertMany(docs);
    }

    async buscarAnalisisPorCedula(cedula) {
        return await AnalisisInversionModel.findOne({ cedula: cedula.trim() })
            .sort({ fecha_consulta: -1 })
            .lean();
    }

    async buscarHistorialPorCedula(cedula, periodo, { page = 1, limit = 10 } = {}) {
        const query = { cedula: cedula.trim() };

        if (periodo && /^\d{4}-\d{2}$/.test(periodo)) {
            const [anio, mes] = periodo.split('-').map(Number);
            const inicio = new Date(anio, mes - 1, 1);
            const fin = new Date(anio, mes, 1);
            query.fecha_consulta = { $gte: inicio, $lt: fin };
        }

        const skip = (page - 1) * limit;
        const [total, items] = await Promise.all([
            AnalisisInversionModel.countDocuments(query),
            AnalisisInversionModel.find(query)
                .sort({ fecha_consulta: -1 })
                .skip(skip)
                .limit(limit)
                .lean()
        ]);

        return { total, page, limit, items };
    }
}

module.exports = MongoAnalisisRepository;
