// src/application/transaccional/UpdateTransaccionalUseCase.js
const mongoose = require('mongoose');

class UpdateTransaccionalUseCase {
    constructor(transaccionalRepository) {
        this.transaccionalRepository = transaccionalRepository;
    }

    async execute(id, data) {
        const exists = await this.transaccionalRepository.getById(id);
        if (!exists) throw new Error('Registro transaccional no encontrado');

        const updateData = {};
        if (data.fecha_corte)       updateData.fecha_corte       = new Date(data.fecha_corte);
        if (data.segmento)          updateData.segmento          = data.segmento.trim().toLowerCase();
        if (data.ruc) {
            const rucLimpio = data.ruc.trim().replace(/"/g, '');
            if (!/^(\d{10}|\d{13})$/.test(rucLimpio)) {
                throw new Error('El RUC debe tener 10 o 13 dígitos numéricos');
            }
            updateData.ruc = rucLimpio;
        }
        if (data.razon_social)      updateData.razon_social      = data.razon_social.trim().toUpperCase();
        if (data.cuenta)            updateData.cuenta            = data.cuenta.trim();
        if (data.descripcion_cuenta) updateData.descripcion_cuenta = data.descripcion_cuenta.trim().toUpperCase();
        if (data.saldo !== undefined && data.saldo !== null) {
            const saldoValor = typeof data.saldo === 'string'
                ? data.saldo.replace(',', '.')
                : data.saldo.toString();
            updateData.saldo = mongoose.Types.Decimal128.fromString(saldoValor);
        }

        return await this.transaccionalRepository.update(id, updateData);
    }
}

module.exports = UpdateTransaccionalUseCase;
