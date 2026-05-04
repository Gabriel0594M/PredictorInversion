// src/application/transaccional/GetAllTransaccionalUseCase.js
class GetAllTransaccionalUseCase {
    constructor(transaccionalRepository) {
        this.transaccionalRepository = transaccionalRepository;
    }

    async execute(page = 1, limit = 50, filters = {}) {
        return await this.transaccionalRepository.getAll(page, limit, filters);
    }
}

module.exports = GetAllTransaccionalUseCase;
