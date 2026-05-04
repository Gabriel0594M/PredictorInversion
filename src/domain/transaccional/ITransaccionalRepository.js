// src/domain/transaccional/ITransaccionalRepository.js
// Puerto (interfaz)

class ITransaccionalRepository {
    async getAll(page, limit, filters)          { throw new Error('Not implemented'); }
    async getById(id)                           { throw new Error('Not implemented'); }
    async create(data)                          { throw new Error('Not implemented'); }
    async update(id, data)                      { throw new Error('Not implemented'); }
    async delete(id)                            { throw new Error('Not implemented'); }
}

module.exports = ITransaccionalRepository;
