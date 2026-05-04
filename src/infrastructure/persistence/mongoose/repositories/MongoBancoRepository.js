// src/infrastructure/persistence/mongoose/repositories/MongoBancoRepository.js
const IBancoRepository = require('../../../../domain/banco/IBancoRepository');
const BancoModel       = require('../models/BancoModel');

class MongoBancoRepository extends IBancoRepository {

    async getAll() {
        return await BancoModel.find();
    }

    async getById(id) {
        return await BancoModel.findOne({ id });
    }

    async create(bancoData) {
        const banco = new BancoModel(bancoData);
        return await banco.save();
    }

    async update(id, bancoData) {
        return await BancoModel.findOneAndUpdate(
            { id },
            { $set: bancoData },
            { new: true, lean: true }
        );
    }

    async delete(id) {
        return await BancoModel.findOneAndDelete({ id });
    }
}

module.exports = MongoBancoRepository;
