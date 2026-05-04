// src/domain/user/User.js
// Entidad de dominio — sin dependencias de framework

class User {
    constructor({ id, name, email, createdAt }) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.createdAt = createdAt || new Date();
    }

    validate() {
        if (!this.id || this.id.length <= 5) {
            throw new Error('El ID debe tener más de 5 caracteres');
        }
        if (!this.name) {
            throw new Error('El nombre es obligatorio');
        }
        if (!this.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {
            throw new Error('El email no es válido');
        }
    }
}

module.exports = User;
