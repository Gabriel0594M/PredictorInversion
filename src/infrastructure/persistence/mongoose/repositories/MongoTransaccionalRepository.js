// src/infrastructure/persistence/mongoose/repositories/MongoTransaccionalRepository.js
const ITransaccionalRepository = require('../../../../domain/transaccional/ITransaccionalRepository');
const TransaccionalModel       = require('../models/TransaccionalModel');
const mongoose                 = require('mongoose');

class MongoTransaccionalRepository extends ITransaccionalRepository {

    async getAll(page = 1, limit = 50, filters = {}) {
        const skip  = (page - 1) * limit;
        const query = {};

        if (filters.ruc)      query.ruc      = filters.ruc;
        if (filters.segmento) query.segmento = filters.segmento.toLowerCase();
        if (filters.fechaDesde || filters.fechaHasta) {
            query.fecha_corte = {};
            if (filters.fechaDesde) query.fecha_corte.$gte = new Date(filters.fechaDesde);
            if (filters.fechaHasta) query.fecha_corte.$lte = new Date(filters.fechaHasta);
        }
        if (filters.saldoMin !== undefined || filters.saldoMax !== undefined) {
            query.saldo = {};
            if (filters.saldoMin !== undefined) {
                query.saldo.$gte = mongoose.Types.Decimal128.fromString(filters.saldoMin.toString());
            }
            if (filters.saldoMax !== undefined) {
                query.saldo.$lte = mongoose.Types.Decimal128.fromString(filters.saldoMax.toString());
            }
        }

        const [data, total] = await Promise.all([
            TransaccionalModel.find(query)
                .sort({ fecha_corte: -1, createdAt: -1 })
                .skip(skip)
                .limit(parseInt(limit))
                .lean(),
            TransaccionalModel.countDocuments(query)
        ]);

        const registros = data.map(reg => ({
            ...reg,
            _id:   reg._id.toString(),
            saldo: reg.saldo ? parseFloat(reg.saldo.toString()) : 0
        }));

        return {
            data: registros,
            pagination: {
                currentPage:  parseInt(page),
                totalPages:   Math.ceil(total / limit),
                totalRecords: total,
                hasNext:      skip + data.length < total,
                hasPrev:      page > 1
            }
        };
    }

    async getById(id) {
        if (!mongoose.Types.ObjectId.isValid(id)) return null;
        const registro = await TransaccionalModel.findById(id).lean();
        if (!registro) return null;
        return {
            ...registro,
            _id:   registro._id.toString(),
            saldo: registro.saldo ? parseFloat(registro.saldo.toString()) : 0
        };
    }

    async create(data) {
        const nuevoRegistro = new TransaccionalModel(data);
        const registrado    = await nuevoRegistro.save();
        return {
            ...registrado.toObject(),
            _id:   registrado._id.toString(),
            saldo: parseFloat(registrado.saldo.toString())
        };
    }

    async update(id, updateData) {
        if (!mongoose.Types.ObjectId.isValid(id)) throw new Error('ID de registro no válido');
        const actualizado = await TransaccionalModel.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true, context: 'query' }
        ).lean();
        if (!actualizado) return null;
        return {
            ...actualizado,
            _id:   actualizado._id.toString(),
            saldo: actualizado.saldo ? parseFloat(actualizado.saldo.toString()) : 0
        };
    }

    async delete(id) {
        if (!mongoose.Types.ObjectId.isValid(id)) throw new Error('ID de registro no válido');
        const resultado = await TransaccionalModel.findByIdAndDelete(id);
        return !!resultado;
    }
}

module.exports = MongoTransaccionalRepository;
