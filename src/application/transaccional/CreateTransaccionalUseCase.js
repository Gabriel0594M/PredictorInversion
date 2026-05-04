// src/application/transaccional/CreateTransaccionalUseCase.js
const mongoose = require('mongoose');
const Transaccional = require('../../domain/transaccional/Transaccional');

class CreateTransaccionalUseCase {
    constructor(transaccionalRepository) {
        this.transaccionalRepository = transaccionalRepository;
    }

    async execute(data) {
        const transaccional = new Transaccional(data);
        transaccional.validate();

        // Convertir saldo a Decimal128 para persistencia
        let saldoProcesado = '0';
        if (data.saldo !== undefined && data.saldo !== null && data.saldo !== '') {
            saldoProcesado = typeof data.saldo === 'string'
                ? data.saldo.replace(',', '.')
                : data.saldo.toString();
        }

        const dataPersistencia = {
            ...transaccional,
            saldo: mongoose.Types.Decimal128.fromString(saldoProcesado)
        };

        return await this.transaccionalRepository.create(dataPersistencia);
    }
}

module.exports = CreateTransaccionalUseCase;
