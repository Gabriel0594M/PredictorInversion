// src/infrastructure/persistence/mongoose/models/BancoModel.js
const mongoose = require('mongoose');

const bancoSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true,
        minlength: 6
    },
    name_banco: {
        type: String,
        required: true
    },
    direction_banco: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true,
    collection: 'banco'
});

module.exports = mongoose.model('Banco', bancoSchema);
