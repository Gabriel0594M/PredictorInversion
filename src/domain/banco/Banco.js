// src/domain/banco/Banco.js
// Entidad de dominio — sin dependencias de framework

class Banco {
    constructor({ id, name_banco, direction_banco, createdAt }) {
        this.id = id;
        this.name_banco = name_banco;
        this.direction_banco = direction_banco;
        this.createdAt = createdAt || new Date();
    }

    validate() {
        if (!this.id || this.id.length <= 5) {
            throw new Error('El ID debe tener más de 5 caracteres');
        }
        if (!this.name_banco) {
            throw new Error('El nombre del banco es obligatorio');
        }
        if (!this.direction_banco) {
            throw new Error('La dirección del banco es obligatoria');
        }
    }
}

module.exports = Banco;
