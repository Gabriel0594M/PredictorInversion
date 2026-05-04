// src/application/formula/CreateFormulaUseCase.js
const Formula = require('../../domain/formula/Formula');

class CreateFormulaUseCase {
    constructor(formulaRepository) {
        this.formulaRepository = formulaRepository;
    }

    async execute(data) {
        const formula = new Formula(data);
        formula.validate();
        return await this.formulaRepository.create(formula);
    }
}

module.exports = CreateFormulaUseCase;
