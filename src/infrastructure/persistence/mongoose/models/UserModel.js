// src/infrastructure/persistence/mongoose/models/UserModel.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true,
        minlength: 6
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: [true, 'El correo electrónico es obligatorio'],
        lowercase: true,
        trim: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Por favor ingresa un correo electrónico válido.']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true,
    collection: 'users'
});

module.exports = mongoose.model('User', userSchema);
