// src/infrastructure/persistence/mongoose/repositories/MongoFormulaRepository.js
const IFormulaRepository = require('../../../../domain/formula/IFormulaRepository');
const FormulaModel       = require('../models/FormulaModel');

class MongoFormulaRepository extends IFormulaRepository {

    async getAll() {
        return await FormulaModel.find({}).select('-__v').lean();
    }

    async getByCodigo(codigo) {
        return await FormulaModel.findOne({
            CODIGO_FORMULA: codigo.toUpperCase()
        }).select('-__v').lean();
    }

    async getActivas() {
        return await FormulaModel.find({
            FORMULA: { $exists: true, $ne: null, $ne: '' }
        })
        .select('CODIGO_FORMULA NOMBRE_FORMULA FORMULA PESO')
        .lean();
    }

    async create(formulaData) {
        return await FormulaModel.create(formulaData);
    }

    async update(codigo, formulaData) {
        return await FormulaModel.findOneAndUpdate(
            { CODIGO_FORMULA: codigo.toUpperCase() },
            formulaData,
            { new: true, runValidators: true, lean: true }
        );
    }

    async delete(codigo) {
        return await FormulaModel.findOneAndDelete({
            CODIGO_FORMULA: codigo.toUpperCase()
        });
    }
}

module.exports = MongoFormulaRepository;
