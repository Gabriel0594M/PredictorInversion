// src/application/transaccional/GetTransaccionalByIdUseCase.js
class GetTransaccionalByIdUseCase {
    constructor(transaccionalRepository) {
        this.transaccionalRepository = transaccionalRepository;
    }

    async execute(id) {
        const registro = await this.transaccionalRepository.getById(id);
        if (!registro) throw new Error('Registro transaccional no encontrado');
        return registro;
    }
}

module.exports = GetTransaccionalByIdUseCase;
