// src/infrastructure/persistence/mongoose/models/TransaccionalModel.js
const mongoose = require('mongoose');

const transaccionalSchema = new mongoose.Schema({
    fecha_corte: {
        type: Date,
        required: [true, 'La fecha de corte es obligatoria'],
        default: Date.now
    },
    segmento: {
        type: String,
        required: [true, 'El segmento es obligatorio'],
        lowercase: true,
        trim: true
    },
    ruc: {
        type: String,
        required: [true, 'El RUC es obligatorio'],
        trim: true,
        validate: {
            validator: (v) => /^\d{10}|\d{13}$/.test(v),
            message: props => `${props.value} no es un RUC válido (debe tener 10 o 13 dígitos)`
        }
    },
    razon_social: {
        type: String,
        uppercase: true,
        trim: true,
        required: [true, 'La razón social es obligatoria']
    },
    cuenta: {
        type: String,
        required: [true, 'El número de cuenta es obligatorio'],
        trim: true
    },
    descripcion_cuenta: {
        type: String,
        required: [true, 'La descripción es obligatoria'],
        uppercase: true,
        trim: true
    },
    saldo: {
        type: mongoose.Types.Decimal128,
        required: true,
        validate: {
            validator: (v) => !v || parseFloat(v.toString()) >= 0,
            message: 'El saldo no puede ser negativo'
        },
        default: () => mongoose.Types.Decimal128.fromString('0')
    }
}, {
    timestamps: true,
    collection: 'transaccional'
});

module.exports = mongoose.model('Transaccional', transaccionalSchema);
