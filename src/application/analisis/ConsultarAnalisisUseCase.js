// src/application/analisis/ConsultarAnalisisUseCase.js
class ConsultarAnalisisUseCase {
    constructor(analisisRepository) {
        this.analisisRepository = analisisRepository;
    }

    async execute(cedula) {
        if (!cedula || cedula.trim() === '') {
            throw new Error('La cédula es obligatoria');
        }
        const analisis = await this.analisisRepository.buscarAnalisisPorCedula(cedula);
        if (!analisis) throw new Error(`No se encontró análisis para la cédula: ${cedula}`);
        return analisis;
    }
}

module.exports = ConsultarAnalisisUseCase;
