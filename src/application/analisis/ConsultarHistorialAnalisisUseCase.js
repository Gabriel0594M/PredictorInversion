// src/application/analisis/ConsultarHistorialAnalisisUseCase.js
class ConsultarHistorialAnalisisUseCase {
    constructor(analisisRepository) {
        this.analisisRepository = analisisRepository;
    }

    async execute({ cedula, periodo, page, limit }) {
        if (!cedula || cedula.trim() === '') {
            throw new Error('La cédula es obligatoria');
        }

        if (periodo && !/^\d{4}-\d{2}$/.test(periodo)) {
            throw new Error('El período debe tener formato YYYY-MM');
        }

        const parsedPage = Number.isFinite(Number(page)) ? Number(page) : 1;
        const parsedLimit = Number.isFinite(Number(limit)) ? Number(limit) : 10;

        if (!Number.isInteger(parsedPage) || parsedPage < 1) {
            throw new Error('El parámetro page debe ser un entero mayor o igual a 1');
        }

        if (!Number.isInteger(parsedLimit) || parsedLimit < 1 || parsedLimit > 100) {
            throw new Error('El parámetro limit debe ser un entero entre 1 y 100');
        }

        const historial = await this.analisisRepository.buscarHistorialPorCedula(
            cedula,
            periodo,
            { page: parsedPage, limit: parsedLimit }
        );
        if (!historial || !historial.items || historial.items.length === 0) {
            throw new Error(`No se encontró historial para la cédula: ${cedula}`);
        }

        return {
            total: historial.total,
            page: historial.page,
            limit: historial.limit,
            total_pages: Math.ceil(historial.total / historial.limit),
            items: historial.items
        };
    }
}

module.exports = ConsultarHistorialAnalisisUseCase;
