// src/application/formula/GetAllFormulasUseCase.js
class GetAllFormulasUseCase {
    constructor(formulaRepository) {
        this.formulaRepository = formulaRepository;
    }

    async execute() {
        return await this.formulaRepository.getAll();
    }
}

module.exports = GetAllFormulasUseCase;
