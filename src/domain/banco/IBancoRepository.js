// src/domain/banco/IBancoRepository.js
// Puerto (interfaz)

class IBancoRepository {
    async getAll()              { throw new Error('Not implemented'); }
    async getById(id)           { throw new Error('Not implemented'); }
    async create(bancoData)     { throw new Error('Not implemented'); }
    async update(id, bancoData) { throw new Error('Not implemented'); }
    async delete(id)            { throw new Error('Not implemented'); }
}

module.exports = IBancoRepository;
