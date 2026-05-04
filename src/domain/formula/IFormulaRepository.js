// src/domain/formula/IFormulaRepository.js
// Puerto (interfaz)

class IFormulaRepository {
    async getAll()                      { throw new Error('Not implemented'); }
    async getByCodigo(codigo)           { throw new Error('Not implemented'); }
    async getActivas()                  { throw new Error('Not implemented'); }
    async create(formulaData)           { throw new Error('Not implemented'); }
    async update(codigo, formulaData)   { throw new Error('Not implemented'); }
    async delete(codigo)                { throw new Error('Not implemented'); }
}

module.exports = IFormulaRepository;
