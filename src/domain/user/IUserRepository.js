// src/domain/user/IUserRepository.js
// Puerto (interfaz) — define el contrato que debe cumplir cualquier implementación

class IUserRepository {
    async getAll()              { throw new Error('Not implemented'); }
    async getById(id)           { throw new Error('Not implemented'); }
    async create(userData)      { throw new Error('Not implemented'); }
    async update(id, userData)  { throw new Error('Not implemented'); }
    async delete(id)            { throw new Error('Not implemented'); }
}

module.exports = IUserRepository;
